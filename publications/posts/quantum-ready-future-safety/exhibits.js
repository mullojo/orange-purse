(() => {
  const anchors = { 6: 'post-quantum-standards', 15: 'upgrade-phases', 36: 'public-message' };
  const panels = { 18: 'future-phases', 37: 'writing' };

  window.publicationExhibits = {
    ids: ['quantum-ready-conversation'],
    turnLabels: ['Five reasons for optimism'],
    getBlocks(turn, _chapter, _render, fromSource) {
      return fromSource(turn.rendered, (fragment, index) => {
        if (!fragment || [30, 31, 32, 33].includes(index)) return [];
        if (index === 29) {
          const cards = [29, 31, 33].map(i => turn.rendered[i]).join('');
          return [{ html: DOMPurify.sanitize('<div class="future-projects">' + cards + '</div>') }];
        }
        const id = anchors[index];
        const html = id ? fragment.replace(/^<([a-z0-9]+)>/, '<$1 id="' + id + '">') : fragment;
        return [{ html: DOMPurify.sanitize(html, { FORBID_TAGS: ['button', 'input', 'label'] }), panel: panels[index] }];
      });
    }
  };
})();
