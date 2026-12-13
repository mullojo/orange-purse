"""Create a static publication from a browser capture and an editorial manifest."""
import argparse
from collections import Counter
from datetime import date
from html import escape
import json
from pathlib import Path
import re
from urllib.parse import unquote, urlsplit
from xml.etree import ElementTree

from lxml import etree, html


PUBLICATIONS = Path(__file__).resolve().parents[1]
ROOT = PUBLICATIONS.parent
SLUG = re.compile(r'[a-z0-9]+(?:-[a-z0-9]+)*\Z')
IMAGE_SIZE = re.compile(r'\d+(?:\.\d+)?\Z')
TABLE_ID = re.compile(r'[A-Z]{1,5}[-–]?\d{1,5}[a-z]?')
TABLE_VALUE = re.compile(
    r'[≈~<>≤≥±−+\-]?\s*\d[\d,.]*(?:[–−-]\d[\d,.]*)?\s*'
    r'(?:%|×|[KMGTP]i?B|B|sats?|BTC|ms|s|seconds?|years?)?'
    r'|1 in \d[\d,.]*(?: million| billion)?|\d+-of-\d+'
)
SVG_NS = '{http://www.w3.org/2000/svg}'
SVG_TAGS = set('svg g defs line polyline polygon rect circle ellipse path text tspan title desc '
               'marker linearGradient radialGradient stop clipPath mask pattern'.split())
INLINE_SVG_TAGS = {tag.lower(): tag for tag in SVG_TAGS}
HTML_TAGS = set('a abbr annotation b blockquote br caption cite code dd del details div dl dt em '
                'figcaption figure h1 h2 h3 h4 h5 h6 hr i img kbd label li math mfrac mi mn mo '
                'mover mpadded mphantom mroot mrow mspace msqrt mstyle msub msubsup msup mtable '
                'mtd mtr munder munderover ol p pre s samp section semantics small span strong '
                'sub summary sup table tbody td th thead tr ul var wbr'.split())
HTML_ATTRIBUTES = set('aria-hidden aria-label role colspan rowspan scope display encoding'.split())
SVG_ATTRIBUTES = set('viewbox d x y x1 x2 y1 y2 cx cy r rx ry width height fill fill-opacity stroke '
                     'stroke-width stroke-dasharray stroke-opacity stroke-linecap stroke-linejoin '
                     'transform points font-size font-weight text-anchor dominant-baseline opacity'.split())


def add_class(node, name):
    node.set('class', ' '.join(filter(None, (node.get('class'), name))))


def format_table_cells(fragment):
    for cell in fragment.xpath('.//table//th | .//table//td'):
        value = ' '.join(cell.text_content().split())
        if TABLE_ID.fullmatch(value) or cell.tag == 'th' and value == 'ID':
            add_class(cell, 'imported-table-id')
        elif TABLE_VALUE.fullmatch(value):
            add_class(cell, 'imported-table-value')


def parse_fragment(source):
    return html.fragment_fromstring(source, create_parent='div')


def save_svg(source, filename, files):
    header, content = source.split(',', 1)
    if ';base64' in header or not header.startswith('data:image/svg+xml'):
        raise ValueError('Expected URL-encoded SVG')
    svg = ElementTree.fromstring(unquote(content))
    if svg.tag != SVG_NS + 'svg':
        raise ValueError('Expected a standalone SVG')
    for element in svg.iter():
        if not element.tag.startswith(SVG_NS) or element.tag[len(SVG_NS):] not in SVG_TAGS:
            raise ValueError(f'Unexpected element in SVG: {element.tag}')
        for key, value in element.attrib.items():
            if (key.lower().startswith('on') or key.rsplit('}', 1)[-1] in {'href', 'src'}
                or re.search(r'@import|expression\(|url\(\s*(?!#)', value, re.I)):
                raise ValueError(f'External or active SVG attribute: {key}')
    files[filename] = unquote(content).strip() + '\n'
    labels = [''.join(node.itertext()).strip() for node in svg.iter(SVG_NS + 'text')]
    viewbox = svg.get('viewBox', '').split()
    width, height = viewbox[2:] if len(viewbox) == 4 else ('', '')
    return ' · '.join(label for label in labels if label), width, height


def format_block(block, turn, index, source, files, stats):
    section = parse_fragment(block['html'])
    for node in section.xpath('.//*[contains(concat(" ", normalize-space(@class), " "), " katex-html ")]'):
        node.drop_tree()
    for node in section.xpath('.//*[contains(concat(" ", normalize-space(@class), " "), " katex-display ")]'):
        add_class(node, 'imported-math')
        for equation in node.iter('math'):
            equation.set('display', 'block')
    for node in section.xpath('.//pre'):
        code = node.find('code')
        lang = block['text'].lstrip().split('\n', 1)[0].strip().lower()
        if code is not None and re.fullmatch(r'[a-z][a-z0-9+-]{0,17}', lang):
            add_class(code, f'language-{"plain" if lang == "text" else lang}')

    image_counter = 0
    for node in list(section.iterdescendants()):
        if node.getparent() is None:
            continue
        tag, old = node.tag, dict(node.attrib)
        if not isinstance(tag, str) or tag in {'script', 'style', 'iframe', 'object', 'embed', 'foreignobject', 'use'}:
            node.drop_tree()
            continue
        if tag == 'button':
            label = old.get('aria-label', '')
            text = node.text_content().strip().strip('\u2060')
            if label == 'Copy code' or not (label or text):
                node.drop_tree()
                continue
            node.tag = 'a' if old.get('role') == 'link' else 'span'
            node.attrib.clear()
            if node.tag == 'a':
                node.set('href', f'{source}#{turn["id"]}')
            stats['source controls'] += 1
            continue
        if tag == 'input' or old.get('role') == 'slider':
            node.drop_tree()
            stats['source controls'] += 1
            continue
        if tag not in HTML_TAGS and tag not in INLINE_SVG_TAGS:
            node.drop_tag()
            continue
        node.attrib.clear()
        for key, value in old.items():
            if key in HTML_ATTRIBUTES or key in SVG_ATTRIBUTES and (tag == 'svg' or any(p.tag == 'svg' for p in node.iterancestors())):
                node.set('viewBox' if key == 'viewbox' else key, value)
        classes = re.findall(r'\b(?:language-[\w+-]+|imported-math)\b', old.get('class', ''))
        if classes:
            node.set('class', ' '.join(classes))
        if tag == 'div' and old.get('data-layout') in {'panel', 'icon-row', 'grid', 'rule'}:
            hint = old['data-layout']
            add_class(node, f'imported-{hint}')
            if hint == 'rule':
                node.tag = 'hr'
            if hint == 'grid':
                for child in node:
                    if child.tag == 'div':
                        add_class(child, 'imported-card')
        if 'imported-card' in old.get('class', '').split():
            add_class(node, 'imported-card')
        if tag == 'a' and urlsplit(old.get('href', '')).scheme in {'http', 'https'}:
            node.set('href', old['href'])
        if old.get('role') == 'button':
            node.tag = 'a'
            node.attrib.clear()
            node.set('href', f'{source}#{turn["id"]}')
            add_class(node, 'citation-pill')
        if tag == 'img':
            src = old.get('src', '')
            if not re.match(r"data:image/svg\+xml(?:;charset=[a-z0-9-]+)?,", src, re.I):
                stats['external images or source icons'] += 1
                if urlsplit(src).scheme in {'https', 'http'} and old.get('alt'):
                    node.tag = 'a'
                    node.set('href', src)
                    node.text = old['alt']
                else:
                    node.drop_tree()
                continue
            image_counter += 1
            filename = f'diagram-{turn["number"]}-{index + 1}-{image_counter}.svg'
            label, width, height = save_svg(src, filename, files)
            node.set('src', filename)
            node.set('alt', old.get('alt') or label)
            node.set('loading', 'lazy')
            add_class(node, 'imported-diagram')
            if IMAGE_SIZE.fullmatch(width) and IMAGE_SIZE.fullmatch(height):
                node.set('width', width)
                node.set('height', height)
                node.set('style', f'--diagram-width:{width}px')
            stats['diagrams'] += 1
        if tag == 'svg':
            add_class(node, 'imported-icon')

    for node in reversed(list(section.iterdescendants('div', 'span'))):
        if len(node) == 0 and not node.text_content().strip() and node.getparent() is not None:
            node.drop_tree()
    for node in section.xpath('.//div[count(div) >= 2 and not(p|h1|table|pre)]'):
        children = list(node)
        if len(children) > 6 or any(child.tag != 'div' for child in children) or 'imported-grid' in node.get('class', '').split():
            continue
        if all(child.xpath('./h3|./h4|./strong|./img') for child in children):
            add_class(node, 'imported-grid')
            for child in children:
                add_class(child, 'imported-card')
    for node in section:
        if node.tag == 'div' and (node.xpath('.//img|.//h3|.//h4') or section.xpath('.//div[@class="imported-grid"]')):
            if not node.xpath('.//table|.//pre') and not any(c in node.get('class', '').split() for c in ('imported-panel', 'imported-grid')):
                add_class(node, 'imported-panel')
        if node.tag == 'table' or node.xpath('.//table'):
            stats['tables'] += len(list(node.iter('table')))
    if not len(section) and not section.text_content().strip() and block['html'].startswith(('<div', '<hr')):
        return '<hr class="imported-divider">'
    stats['equations'] += len(list(section.iter('math')))
    format_table_cells(section)
    for node in section.iterdescendants():
        node.tag = INLINE_SVG_TAGS.get(node.tag, node.tag)
    return (escape(section.text or '', quote=False)
            + ''.join(etree.tostring(node, encoding='unicode', method='html') for node in section))


def plain_block(block):
    if not any(marker in block['html'] for marker in ('katex', '<table')):
        return block['text'].strip()
    section = parse_fragment(block['html'])
    tables = list(section.iter('table'))
    if tables and not ''.join(section.xpath('.//text()[not(ancestor::table)]')).strip():
        return '\n\n'.join('\n'.join(
            ' | '.join(' '.join(cell.text_content().split()) for cell in row.xpath('./th|./td'))
            for row in table.xpath('.//tr')
        ) for table in tables)
    if 'katex' not in block['html']:
        return block['text'].strip()
    for node in section.xpath('.//span[contains(concat(" ", normalize-space(@class), " "), " katex ")]'):
        formula = ''.join(node.xpath('.//annotation//text()'))
        if formula:
            node.text = ' \\(' + formula + '\\) '
            for child in list(node):
                node.remove(child)
    return section.text_content().strip()


def plain_transcript(blocks):
    text = '\n\n'.join('\n'.join(line.rstrip() for line in block.splitlines()) for block in blocks if block)
    return re.sub(r'\n{3,}', '\n\n', text).strip() + '\n'


def make_page(manifest, source, version):
    publication_date = date.fromisoformat(manifest['date'])
    items = []
    for item in manifest['summary']:
        items.append(f'        <li><span class="summary-icon" aria-hidden="true"><i data-lucide="{escape(item["icon"])}"></i></span>'
                     f'<div><h3><a href="#article-{escape(item["section"])}">{escape(item["title"])}</a></h3>'
                     f'<p>{escape(item["text"])}</p></div></li>')
    main, accent = manifest['heading']
    extras = ''.join(f'  <script defer src="{escape(file)}?v=1"></script>\n' for file in manifest.get('scripts', []))
    replacements = {
        'TITLE': escape(manifest['title']), 'HEADING': f'{escape(main)} <span>{escape(accent)}</span>',
        'DESCRIPTION': escape(manifest['description']), 'COVER_ALT': escape(manifest['coverAlt']),
        'SLUG': manifest['slug'], 'DATE': publication_date.isoformat(),
        'DISPLAY_DATE': f'{publication_date:%B} {publication_date.day}, {publication_date.year}',
        'SOURCE': escape(source), 'SUMMARY_LEAD': escape(manifest['summaryLead']),
        'SUMMARY_ITEMS': '\n'.join(items), 'EXTRAS': extras, 'CATALOG_VERSION': str(version),
    }
    template = (PUBLICATIONS / 'tools/post-template.html').read_text()
    return re.sub(r'@@([A-Z_]+)@@', lambda match: replacements[match[1]], template)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('capture', type=Path)
    parser.add_argument('manifest', type=Path)
    args = parser.parse_args()
    capture = json.loads(args.capture.read_text())
    manifest = json.loads(args.manifest.read_text())
    slug, source = manifest['slug'], capture['url']
    if not SLUG.fullmatch(slug) or not re.fullmatch(r'https://chatgpt\.com/share/[0-9a-f-]{36}', source):
        parser.error('Use a kebab-case slug and an original ChatGPT share URL')
    if any(not re.fullmatch(r'[a-z0-9-]+\.js', file) for file in manifest.get('scripts', [])):
        parser.error('Extra scripts must be local JavaScript filenames')
    directory = PUBLICATIONS / 'posts' / slug
    if (directory / 'index.html').exists():
        parser.error(f'Publication already exists at {directory}')
    for file in [PUBLICATIONS / f'assets/covers/{slug}.webp', ROOT / f'assets/share/{slug}.jpg']:
        if not file.is_file():
            parser.error(f'Missing cover asset: {file}')
    messages = capture['messages']
    if not messages or len(messages) % 2 or len({m['id'] for m in messages}) != len(messages):
        parser.error('Capture must contain complete, uniquely identified prompt and answer pairs')
    files, stats, turns = {}, Counter(), []
    plain = [f'# {manifest["title"]}', f'Published: {manifest["date"]} · Purse Lab', f'Original chat: {source}']
    for number, (user, answer) in enumerate(zip(messages[::2], messages[1::2]), 1):
        if user['role'] != 'user' or answer['role'] != 'assistant' or not user.get('prompt') or not answer.get('blocks'):
            parser.error(f'Incomplete exchange {number}. Load both messages before capturing.')
        answer['number'] = number
        blocks = [format_block(block, answer, i, source, files, stats) for i, block in enumerate(answer['blocks'])]
        turn = {'prompt': user['prompt'], 'rendered': blocks}
        attachment = user.get('promptAttachment')
        status = answer.get('status')
        if attachment:
            turn['promptAttachment'] = attachment
        if status:
            turn['status'] = status
        turns.append(turn)
        plain.extend([f'## Exchange {number} · You', user['prompt'], attachment, f'## Exchange {number} · ChatGPT', status])
        plain.extend(plain_block(block) for block in answer['blocks'])

    article = manifest['article']
    section_ids = {section['id'] for section in article}
    if len(section_ids) != len(article) or any(not SLUG.fullmatch(section) for section in section_ids):
        parser.error('Article section IDs must be unique kebab-case identifiers')
    if any(item['section'] not in section_ids for item in manifest['summary']):
        parser.error('Each TL;DR link must point to an existing article section')
    for section in article:
        for part in section['parts']:
            if isinstance(part, str):
                continue
            turn, block = part
            if not (0 <= turn < len(turns) and 0 <= block < len(turns[turn]['rendered'])):
                parser.error(f'Broken article exhibit reference in {section["id"]}: {part}')
    catalog_file = PUBLICATIONS / 'catalog.js'
    catalog = catalog_file.read_text()
    if re.search(rf'\bslug:\s*"{re.escape(slug)}"', catalog):
        parser.error(f'Catalog already contains {slug}')
    pages = [ROOT / 'index.html', PUBLICATIONS / 'index.html', *PUBLICATIONS.glob('posts/*/index.html')]
    version_pattern = re.compile(r'(catalog\.js\?v=)(\d+)')
    page_text = {page: page.read_text() for page in pages}
    version = 1 + max(int(m[2]) for content in page_text.values() for m in version_pattern.finditer(content))
    data = {'showEmptySocial': True, 'sharedSource': source, 'turns': turns}
    files['index.html'] = make_page(manifest, source, version)
    files['transcript.js'] = 'window.publication = ' + json.dumps(data, ensure_ascii=False, indent=2) + ';\n'
    files['transcript.txt'] = plain_transcript(plain)
    files['article.js'] = 'window.publicationArticle = ' + json.dumps(article, ensure_ascii=False, indent=2) + ';\n'
    collisions = [name for name in files if (directory / name).exists()]
    if collisions:
        parser.error(f'Existing files would be overwritten: {", ".join(collisions)}')

    directory.mkdir(parents=True, exist_ok=True)
    for name, content in files.items():
        (directory / name).write_text(content, encoding='utf-8')
    entry = {key: manifest[key] for key in ('slug', 'title', 'date', 'description', 'topics')}
    entry['image'] = f'assets/covers/{slug}.webp'
    literal = '  ' + json.dumps(entry, ensure_ascii=False, indent=2).replace('\n', '\n  ')
    literal = re.sub(r'^    "([a-z]+)":', r'    \1:', literal, flags=re.M)
    catalog_file.write_text(catalog.replace('window.publicationCatalog = [\n', 'window.publicationCatalog = [\n' + literal + ',\n', 1))
    for page, content in page_text.items():
        updated = version_pattern.sub(lambda match: match[1] + str(version), content)
        if updated != content:
            page.write_text(updated)
    print(f'Created {slug} with {len(turns)} exchanges and {sum(len(t["rendered"]) for t in turns)} blocks')
    for name, count in stats.items():
        print(f'{name}: {count}')
    print('Run node publications/build-discovery.cjs to update the public indexes.')


if __name__ == '__main__':
    main()
