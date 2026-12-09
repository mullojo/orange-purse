const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const checkOnly = process.argv.includes('--check');
const stale = [];

function read(file) {
  return fs.readFileSync(path.join(root, file), 'utf8');
}

function output(file, contents) {
  const destination = path.join(root, file);
  if (fs.existsSync(destination) && read(file) === contents) return;
  if (checkOnly) {
    stale.push(file);
  } else {
    fs.writeFileSync(destination, contents);
  }
}

function readData(file, key) {
  const sandbox = { window: {} };
  vm.runInNewContext(read(file), sandbox, { filename: file, timeout: 1000 });
  return sandbox.window[key];
}

function escapeMarkup(value) {
  return value.replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[character]);
}

function canonical(file) {
  return read(file).match(/<link rel="canonical" href="([^"]+)">/)?.[1];
}

const projectUrl = canonical('index.html');
const libraryUrl = canonical('publications/index.html');
const posts = [...readData('publications/catalog.js', 'publicationCatalog')]
  .sort((first, second) => second.date.localeCompare(first.date));
const urls = [projectUrl, libraryUrl, canonical('playground/index.html')].filter(Boolean);
const indexItems = [];
const textIndex = [
  '# Orange Purse',
  '',
  '> Open-source research on Bitcoin, quantum resilience, post-quantum cryptography, and self-custody.',
  '',
  `- [Project website](${projectUrl})`,
  `- [Publications](${libraryUrl})`,
  '',
  '## Publications in plain text'
];

for (const post of posts) {
  const directory = `publications/posts/${post.slug}`;
  const page = `${directory}/index.html`;
  const url = canonical(page);
  if (!url) throw new Error(`Missing canonical URL in ${page}`);
  urls.push(url);

  const relativePost = `posts/${encodeURIComponent(post.slug)}/`;
  const textUrl = new URL('article.txt', url).href;
  const title = escapeMarkup(post.title);
  indexItems.push(`        <li><a href="${relativePost}index.html">${title}</a> · <a href="${relativePost}article.txt">Plain text for ${title}</a></li>`);
  textIndex.push(`- [${post.title}](${textUrl}): ${post.description}`);

  const sections = readData(`${directory}/article.js`, 'publicationArticle');
  const paragraphs = [`# ${post.title}`, `Published: ${post.date} · Purse Lab`, post.description, `Publication: ${url}`];
  for (const section of sections) {
    paragraphs.push(`## ${section.title}`);
    for (const part of section.parts) {
      if (typeof part === 'string') paragraphs.push(part);
    }
    if (section.parts.some(Array.isArray)) {
      paragraphs.push(`Figures and exhibits: ${url}#article-${encodeURIComponent(section.id)}`);
    }
  }
  output(`${directory}/article.txt`, paragraphs.join('\n\n') + '\n');

  const html = read(page)
    .replace(/^  <link rel="alternate" type="text\/plain" title="Plain-text article" href="article\.txt">\r?\n/m, '')
    .replace(/(<link rel="canonical" href="[^"]+">)/, '$1\n  <link rel="alternate" type="text/plain" title="Plain-text article" href="article.txt">')
    .replace(/<noscript><p class="shell">.*?<\/p><\/noscript>/s,
      '<noscript><p class="shell"><a href="article.txt">Read the plain-text article</a> or <a href="transcript.js">open the original transcript file</a>.</p></noscript>');
  output(page, html);
}

const library = 'publications/index.html';
const directoryFallback = [
  '    <!-- discovery:list:start -->',
  '    <noscript>',
  '      <ul>',
  ...indexItems,
  '      </ul>',
  '    </noscript>',
  '    <!-- discovery:list:end -->'
].join('\n');
output(library, read(library)
  .replace(/^    <!-- discovery:list:start -->\r?\n[\s\S]*?^    <!-- discovery:list:end -->\r?\n/m, '')
  .replace('    <div id="publication-grid"', `${directoryFallback}\n    <div id="publication-grid"`));
output('llms.txt', textIndex.join('\n') + '\n');
output('sitemap.xml', [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...urls.map(url => `  <url><loc>${escapeMarkup(url)}</loc></url>`),
  '</urlset>',
  ''
].join('\n'));

if (stale.length) {
  console.error('Regenerate discovery files with node publications/build-discovery.cjs:');
  for (const file of stale) console.error(`  ${file}`);
  process.exitCode = 1;
}
