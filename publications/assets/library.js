(() => {
  const template = document.querySelector('#publication-tile');
  const grid = document.querySelector('#publication-grid');
  const base = grid.dataset.base || '';
  const posts = [...window.publicationCatalog].sort((a, b) => b.date.localeCompare(a.date));
  const dateFormat = new Intl.DateTimeFormat('en-US', {
    dateStyle: 'long', timeZone: 'UTC'
  });

  function renderPosts(visiblePosts) {
    grid.replaceChildren(...visiblePosts.map(post => {
      const tile = template.content.cloneNode(true);
      tile.querySelector('a').href = base + 'posts/' + encodeURIComponent(post.slug) + '/index.html';
      tile.querySelector('h2, h3').textContent = post.title;
      tile.querySelector('p').textContent = post.description;
      const date = tile.querySelector('time');
      date.dateTime = post.date;
      date.textContent = dateFormat.format(new Date(post.date));
      if (post.image) {
        const image = document.createElement('img');
        image.src = base + post.image;
        image.alt = '';
        image.decoding = 'async';
        image.className = 'tile-image';
        tile.querySelector('.cover-art').replaceWith(image);
      }
      const topics = tile.querySelector('.tile-topics');
      if (topics) {
        for (const topic of post.topics || []) {
          const item = document.createElement('li');
          item.textContent = topic;
          topics.append(item);
        }
        topics.hidden = !topics.children.length;
      }
      return tile;
    }));
  }

  if (!grid.hasAttribute('data-carousel')) {
    renderPosts(posts);
    return;
  }

  const filters = document.querySelector('.publication-topics');
  const controls = document.querySelector('.publication-controls');
  const status = document.querySelector('#publication-status');
  const arrows = [...controls.querySelectorAll('[data-direction]')];
  const desktop = window.matchMedia('(min-width: 900px)');
  const tablet = window.matchMedia('(min-width: 620px)');
  const topics = [...new Set(posts.flatMap(post => post.topics || []))]
    .sort((a, b) => a.localeCompare(b));
  let matching = posts;
  let pageSize = 0;
  let page = 0;

  function renderPage() {
    const start = page * pageSize;
    const visible = matching.slice(start, start + pageSize);
    const range = visible.length === 1 ? String(start + 1) : `${start + 1}–${start + visible.length}`;
    renderPosts(visible);
    status.textContent = matching.length === 1 ? '1 publication' : matching.length
      ? `${range} of ${matching.length} publications` : 'No publications match this topic.';
    arrows.forEach(arrow => { arrow.disabled = matching.length <= pageSize; });
  }

  function matchLayout() {
    const columns = desktop.matches ? 3 : tablet.matches ? 2 : 1;
    if (columns === pageSize) return;
    page = Math.floor(page * pageSize / columns);
    pageSize = columns;
    renderPage();
  }

  for (const topic of ['', ...topics]) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = topic || 'All topics';
    button.setAttribute('aria-controls', grid.id);
    button.setAttribute('aria-pressed', String(!topic));
    button.addEventListener('click', () => {
      for (const filter of filters.children) {
        filter.setAttribute('aria-pressed', String(filter === button));
      }
      matching = topic ? posts.filter(post => post.topics?.includes(topic)) : posts;
      page = 0;
      renderPage();
    });
    filters.append(button);
  }

  for (const arrow of arrows) {
    arrow.addEventListener('click', () => {
      const pages = Math.ceil(matching.length / pageSize);
      page = (page + Number(arrow.dataset.direction) + pages) % pages;
      renderPage();
    });
  }

  filters.hidden = !topics.length;
  controls.hidden = false;
  desktop.addEventListener('change', matchLayout);
  tablet.addEventListener('change', matchLayout);
  matchLayout();
})();
