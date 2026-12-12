(() => {
  const app = document.querySelector('#app');
  if (!window.Vue || !window.markdownit || !window.DOMPurify || !window.publication) {
    document.querySelector('#conversation').innerHTML =
      '<p>The publication could not load its reading libraries. <a href="transcript.js">Open the original transcript.</a></p>';
    document.querySelector('#conversation').removeAttribute('v-cloak');
    return;
  }

  const markdown = window.markdownit({ html: false, linkify: true });
  const defaultText = markdown.renderer.rules.text ||
    ((tokens, index) => markdown.utils.escapeHtml(tokens[index].content));

  // These references are serialized ChatGPT markers. Direct URLs remain links;
  // citation IDs have no destinations in the transcript export.
  const marker = /(url|cite)([^]+)/g;
  markdown.renderer.rules.text = (tokens, index, options, env, renderer) => {
    const value = tokens[index].content;
    let cursor = 0;
    let result = '';
    for (const match of value.matchAll(marker)) {
      const [source, kind, payload] = match;
      result += markdown.utils.escapeHtml(value.slice(cursor, match.index));
      const fields = payload.split('');
      if (kind === 'url' && /^https?:\/\//i.test(fields[1] || '')) {
        const label = fields[0].replace(/^\\@/, '@');
        const escaped = markdown.utils.escapeHtml(label);
        const caption = /^`[^`]+`$/.test(label) ? '<code>' + escaped.slice(1, -1) + '</code>' : escaped;
        result += '<a href="' + markdown.utils.escapeHtml(fields[1]) + '">' + caption + '</a>';
      } else if (kind === 'cite') {
        const references = fields.join(', ');
        const title = 'Original citation IDs: ' + markdown.utils.escapeHtml(references);
        result += '<span class="citation" title="' + title + '" aria-label="' + title + '">Sources · ' + fields.length + '</span>';
      } else {
        result += markdown.utils.escapeHtml(source);
      }
      cursor = match.index + source.length;
    }
    return cursor ? result + markdown.utils.escapeHtml(value.slice(cursor)) :
      defaultText(tokens, index, options, env, renderer);
  };

  // Keep entire source markers together before Markdown parses links or code spans.
  function render(source) {
    const markers = [];
    const input = source.replace(marker, (match) => {
      markers.push(match);
      return 'PURSECITATION' + (markers.length - 1) + 'ENDTOKEN';
    }).replace(/^:::writing\{[^\n]*\}\n([\s\S]*?)^:::[ \t]*$/gm, (_, body) =>
      body.trimEnd().split('\n').map(line => '> ' + line).join('\n')
    ).replace(/\\\(1\.16 \\times 10\^\{77\}\\\)/g, '1.16 × 10⁷⁷');

    const html = markdown.render(input).replace(/PURSECITATION(\d+)ENDTOKEN/g, (_, index) =>
      markdown.renderer.rules.text([{ content: markers[Number(index)] }], 0));
    return window.DOMPurify.sanitize(html);
  }

  const data = window.publication;
  const exhibits = window.publicationExhibits;
  const citations = window.publicationCitations || {};

  function inlineCitations(source, turn, block) {
    const triggers = /<span\b[^>]*\brole="button"[^>]*>/g;
    let cursor = 0;
    let html = '';
    let ordinal = 0;
    for (const trigger of source.matchAll(triggers)) {
      const key = [turn, block, ordinal++].join('.');
      if (!citations[key]) continue;
      const spans = /<\/?span\b[^>]*>/g;
      spans.lastIndex = trigger.index + trigger[0].length;
      let depth = 1;
      let token;
      while (depth && (token = spans.exec(source))) {
        depth += token[0].startsWith('</') ? -1 : 1;
      }
      if (!token) continue;
      html += source.slice(cursor, trigger.index) + '<span data-publication-citation="' + key + '"></span>';
      cursor = spans.lastIndex;
    }
    return html + source.slice(cursor);
  }

  function sourceLink(item, text) {
    const link = document.createElement('a');
    const search = !item.url;
    const destination = item.url || 'https://www.google.com/search?q=' +
      encodeURIComponent(item.query || '"' + item.title + '" ' + item.site);
    link.href = destination;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = text || item.title;
    const prefix = search ? 'Search for ' : item.related ? 'Related source: ' : '';
    link.title = prefix + item.title;
    if (text) link.setAttribute('aria-label', link.title);
    return link;
  }

  function decorateCitations() {
    for (const marker of app.querySelectorAll('[data-publication-citation]')) {
      const key = marker.dataset.publicationCitation;
      const group = citations[key];
      if (!group?.sources.length) continue;
      const [first, ...more] = group.sources;
      marker.className = 'citation-group';
      const primary = sourceLink(first, group.label + (first.search ? ' · Search' : ''));
      primary.className = 'citation-pill';
      marker.append(primary);
      if (!more.length && !group.original) continue;

      const toggle = document.createElement('button');
      const list = document.createElement('span');
      list.className = 'citation-sources';
      list.id = 'sources-' + key;
      list.hidden = true;
      toggle.type = 'button';
      toggle.className = 'citation-toggle';
      toggle.textContent = more.length ? '+' + more.length : 'Sources';
      toggle.setAttribute('aria-label', 'More sources for ' + group.label);
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-controls', list.id);
      toggle.addEventListener('click', () => {
        list.hidden = !list.hidden;
        toggle.setAttribute('aria-expanded', String(!list.hidden));
      });
      marker.addEventListener('keydown', event => {
        if (event.key === 'Escape' && !list.hidden) {
          list.hidden = true;
          toggle.setAttribute('aria-expanded', 'false');
          toggle.focus();
        }
      });
      for (const source of group.sources) {
        const suffix = source.search ? ' · Search title' : source.related ? ' · Related source' : '';
        const link = sourceLink(source, source.site + ' — ' + source.title + suffix);
        list.append(link);
      }
      if (group.original && data.sharedSource) {
        list.append(sourceLink({ title: 'Open the original chat for the citation context', url: data.sharedSource }));
      }
      marker.append(toggle, list);
    }
    for (const marker of app.querySelectorAll('.citation')) {
      if (data.sharedSource) {
        const link = sourceLink({ title: 'Show citation context in the original chat', url: data.sharedSource }, marker.textContent);
        link.className = 'citation-pill';
        marker.replaceWith(link);
      }
    }
  }

  function fromSource(fragments, convert) {
    return fragments.flatMap((fragment, sourceIndex) =>
      [convert(fragment, sourceIndex)].flat().map(block => ({ ...block, sourceIndex })));
  }

  const turns = data.turns.map((turn, index) => ({
    id: exhibits?.ids?.[index] || 'turn-' + (index + 1),
    number: String(index + 1).padStart(2, '0'),
    label: exhibits?.turnLabels?.[index] || 'Exchange ' + (index + 1),
    prompt: turn.prompt,
    promptAttachment: turn.promptAttachment,
    status: turn.status,
    blocks: exhibits ? exhibits.getBlocks({
      ...turn,
      rendered: turn.rendered?.map((html, block) => inlineCitations(html, index, block))
    }, index, render, fromSource) :
      (turn.rendered || []).length ? fromSource(turn.rendered, (html, block) => ({
        html: DOMPurify.sanitize(inlineCitations(html, index, block))
      })) :
        [{ html: render(turn.response) }]
  }));

  const articleSections = (window.publicationArticle || []).map(section => ({
    ...section,
    id: 'article-' + section.id,
    blocks: section.parts.flatMap(part => {
      if (typeof part === 'string') return [{ html: render(part) }];
      const [exchange, sourceIndex] = part;
      return (turns[exchange]?.blocks || []).filter(block => block.sourceIndex === sourceIndex);
    })
  }));

  const article = {
    props: { sections: Array },
    template: `
      <div class="shell article-layout">
        <aside class="article-sidebar">
          <nav aria-label="In this article">
            <p class="eyebrow">In this article</p>
            <ol><li v-for="section in sections" :key="section.id"><a :href="'#' + section.id">{{ section.title }}</a></li></ol>
          </nav>
        </aside>
        <article class="article-body prose" aria-label="Written article">
          <section v-for="section in sections" :id="section.id" :key="section.id" :aria-labelledby="section.id + '-title'">
            <h2 :id="section.id + '-title'">{{ section.title }}</h2>
            <template v-for="(block, index) in section.blocks" :key="index">
              <div v-if="block.html" :class="['article-block', block.sourceIndex !== undefined && 'article-source', block.panel && ['source-panel', block.panel]]" v-html="block.html"></div>
              <component v-else :is="block.widget" v-bind="block.props"></component>
            </template>
          </section>
          <footer class="end"><a href="#title">Back to top</a></footer>
        </article>
      </div>`
  };

  const slug = location.pathname.match(/\/posts\/([^/]+)(?:\/index\.html|\/)$/)?.[1];
  const publications = [...(window.publicationCatalog || [])]
    .sort((a, b) => b.date.localeCompare(a.date));
  const position = publications.findIndex(post => post.slug === slug);
  const count = publications.length;
  const neighbors = position < 0 || count < 2 ? [] : [
    { direction: 'newer', label: 'Next', post: publications[(position + count - 1) % count] },
    { direction: 'older', label: 'Last', post: publications[(position + 1) % count] }
  ];

  const publicationNeighbors = {
    props: { view: String, compact: Boolean },
    setup(props) {
      const href = post => '../' + encodeURIComponent(post.slug) + '/index.html' +
        (props.view === 'chat' ? '' : '#' + props.view);
      return { href, neighbors };
    },
    template: `
      <nav v-if="neighbors.length" class="publication-neighbors" :class="{ compact }"
        :aria-label="compact ? 'Browse publications' : 'Adjacent publications'">
        <a v-for="item in neighbors" :key="item.direction" :class="item.direction" :href="href(item.post)"
          :rel="item.direction === 'newer' ? 'next' : 'prev'" :aria-label="item.label + ' publication: ' + item.post.title">
          <span class="neighbor-label"><span v-if="item.direction === 'newer'" aria-hidden="true">←</span>
            {{ item.label }}<span v-if="item.direction === 'older'" aria-hidden="true">→</span></span>
          <span v-if="!compact" class="neighbor-title">{{ item.post.title }}</span>
        </a>
      </nav>`
  };

  function decorateCode(code) {
    const pre = code.parentElement;
    const original = code.textContent;
    let grammar = [...code.classList].find(name => name.startsWith('language-'))?.slice(9);
    const wrapper = pre.parentElement;
    const sourceLabel = pre.previousElementSibling;
    // Shared chats put a language-only row directly above the code.
    if (wrapper.parentElement.matches('.transcript-block, .article-source') && sourceLabel?.matches('div') &&
        sourceLabel.children.length === 1 && sourceLabel.firstElementChild.matches('span') &&
        /^[a-z][\w+-]*$/i.test(sourceLabel.textContent.trim())) {
      grammar ||= sourceLabel.textContent.trim();
      sourceLabel.remove();
    }
    const derivationPath = /^m(?:\/\d+'?)+$/.test(original.trim());
    const labels = { js: 'JavaScript', javascript: 'JavaScript', ts: 'TypeScript', typescript: 'TypeScript', json: 'JSON', bash: 'Bash', text: 'Plain text', plaintext: 'Plain text' };
    const language = derivationPath ? 'Derivation path' : labels[grammar] || grammar || 'Code';
    if (!derivationPath && grammar && !['text', 'plaintext'].includes(grammar) && window.hljs?.getLanguage(grammar)) {
      // Start with text only so copied source spans cannot affect highlighting.
      code.textContent = original;
      code.classList.add('language-' + grammar);
      window.hljs.highlightElement(code);
    }

    const frame = document.createElement('div');
    frame.className = 'code-frame';
    const header = document.createElement('div');
    header.className = 'code-header';
    header.innerHTML = '<span class="code-language"><i data-lucide="code-xml" aria-hidden="true"></i><span></span></span>' +
      '<div class="code-actions"><button type="button" aria-pressed="false"><i data-lucide="wrap-text" aria-hidden="true"></i>Wrap</button>' +
      '<button type="button"><i data-lucide="copy" aria-hidden="true"></i><span>Copy code</span></button></div>';
    header.querySelector('.code-language span').textContent = language;
    const [wrap, copy] = header.querySelectorAll('button');
    const feedback = copy.querySelector('span');
    let resetFeedback;
    wrap.addEventListener('click', () => {
      const wrapping = frame.classList.toggle('code-wrap');
      wrap.setAttribute('aria-pressed', String(wrapping));
      if (wrapping) pre.scrollLeft = 0;
    });
    copy.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(original);
        feedback.textContent = 'Copied';
      } catch {
        feedback.textContent = 'Select code to copy';
      }
      window.clearTimeout(resetFeedback);
      resetFeedback = window.setTimeout(() => { feedback.textContent = 'Copy code'; }, 1800);
    });
    pre.tabIndex = 0;
    pre.setAttribute('aria-label', language + ' example');
    pre.before(frame);
    frame.append(header, pre);
  }

  function decorate() {
    decorateCitations();
    for (const heading of app.querySelectorAll(':is(.transcript-block, .article-source) :is(h1,h2,h3,h4,h5,h6)')) {
      heading.setAttribute('aria-level', Math.min(Number(heading.tagName[1]) + 2, 6));
    }
    for (const table of app.querySelectorAll('.prose table')) {
      const region = document.createElement('div');
      region.className = 'table-scroll';
      region.tabIndex = 0;
      region.setAttribute('role', 'region');
      const headings = [...(table.rows[0]?.cells || [])]
        .filter(cell => cell.matches('th')).map(cell => cell.textContent.trim()).filter(Boolean);
      region.setAttribute('aria-label', headings.length ? 'Table: ' + headings.join(', ') : 'Transcript table');
      table.before(region);
      region.append(table);
    }
    for (const code of app.querySelectorAll('.prose pre > code')) decorateCode(code);
    window.lucide?.createIcons();
  }

  const reader = Vue.createApp({
    setup() {
      const active = Vue.ref(turns[0]?.id);
      const hasArticle = Boolean(data.showEmptyArticle || articleSections.length);
      const hasSocial = Boolean(data.showEmptySocial || window.publicationSocial?.cards?.length);
      const readingTabs = [{ id: 'chat', label: 'Chat' }];
      if (hasArticle) readingTabs.push({ id: 'article', label: 'Article' });
      if (hasSocial) readingTabs.push({ id: 'social', label: 'Social' });
      const sharedAnchors = new Set(['', 'title', 'conversation']);
      function viewFromLocation(fallback = 'chat') {
        const anchor = location.hash.slice(1);
        if (sharedAnchors.has(anchor)) return fallback;
        if (anchor === 'social' && hasSocial) return 'social';
        if (hasArticle && (anchor === 'article' || anchor.startsWith('article-'))) return 'article';
        return 'chat';
      }
      const view = Vue.ref(viewFromLocation());
      const observer = new IntersectionObserver(entries => {
        const visible = entries.find(entry => entry.isIntersecting);
        if (visible) active.value = visible.target.id;
      }, { rootMargin: '-20% 0px -65% 0px' });

      function refresh() {
        observer.disconnect();
        decorate();
        for (const section of app.querySelectorAll('.turn')) observer.observe(section);
      }
      function scrollToAnchor() {
        const anchor = location.hash.slice(1);
        const target = document.getElementById(anchor) || document.getElementById(anchor + '-tab');
        target?.scrollIntoView();
      }
      function setView(next) {
        if (view.value === next) return;
        history.pushState(null, '', '#' + next);
        view.value = next;
      }
      function navigateTabs(event) {
        const keys = ['ArrowLeft', 'ArrowRight', 'Home', 'End'];
        if (!keys.includes(event.key)) return;
        event.preventDefault();
        const current = readingTabs.findIndex(tab => tab.id === view.value);
        const direction = event.key === 'ArrowLeft' ? -1 : 1;
        const index = event.key === 'Home' ? 0 : event.key === 'End' ? readingTabs.length - 1 :
          (current + direction + readingTabs.length) % readingTabs.length;
        const next = readingTabs[index].id;
        setView(next);
        Vue.nextTick(() => document.getElementById(next + '-tab')?.focus());
      }
      async function followLocation() {
        const anchor = location.hash.slice(1);
        const fallback = anchor ? view.value : 'chat';
        const next = viewFromLocation(fallback);
        if (view.value === next) return;
        view.value = next;
        await Vue.nextTick();
        scrollToAnchor();
      }
      Vue.watch(view, refresh, { flush: 'post' });
      Vue.onMounted(() => {
        refresh();
        scrollToAnchor();
        window.addEventListener('hashchange', followLocation);
      });
      Vue.onUnmounted(() => {
        observer.disconnect();
        window.removeEventListener('hashchange', followLocation);
      });
      return { turns, active, interactiveId: exhibits?.interactiveId, articleSections, readingTabs, view, setView, navigateTabs };
    }
  });
  reader.component('publication-article', article);
  reader.component('publication-neighbors', publicationNeighbors);
  if (window.publicationSocialStudio) reader.component('publication-social', window.publicationSocialStudio);
  for (const [name, component] of Object.entries(exhibits?.components || {})) reader.component(name, component);
  reader.mount(app);
})();
