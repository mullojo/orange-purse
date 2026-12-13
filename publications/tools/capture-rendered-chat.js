// Pass this function to a read-only browser DOM evaluator.
// Revisit virtualized messages and merge snapshots by message ID before importing.
function captureRenderedChat() {
  const messages = document.querySelectorAll(
    '[data-conversation-transcript] > li[data-message-role], [data-testid^="conversation-turn-"][data-turn]'
  );
  const voidTags = new Set(['br', 'hr', 'img', 'input', 'source', 'wbr']);
  const skipTags = new Set(['script', 'style', 'iframe', 'object', 'embed', 'use']);
  const keepAttribute = /^(class|aria-(label|hidden|value(min|max|now|text))|role|href|src|alt|type|min|max|step|value|checked|selected|colspan|rowspan|scope|display|encoding|viewBox|d|[xy][12]?|c[xy]|r[xy]?|width|height|fill(-opacity)?|stroke(-[a-z-]+)?|transform|font-(size|weight)|text-anchor|dominant-baseline|opacity|points)$/i;
  const escape = (value) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

  function layoutHint(node, block) {
    if (node.localName !== 'div' || node.closest('.katex')) return '';
    const style = getComputedStyle(node);
    const children = [...node.children];
    if (style.display === 'grid' && children.length >= 2 && children.length <= 6 &&
        children.every(child => child.localName === 'div') && style.gridTemplateColumns.trim().split(' ').length > 1) return 'grid';
    if (node === block && style.borderTopWidth !== '0px' && !node.querySelector('table,pre,[role="slider"]')) return 'panel';
    if (style.display === 'flex' && style.flexDirection === 'row' && children.length === 2 &&
        (children[0].matches('svg') || children[0].querySelector('svg')) && children[1].innerText?.trim()) return 'icon-row';
    if (node !== block && style.height === '1px' && style.backgroundColor !== 'rgba(0, 0, 0, 0)' &&
        !node.textContent.trim()) return 'rule';
    return '';
  }

  function serialize(node, block) {
    if (node.nodeType === 3) return escape(node.textContent);
    if (node.nodeType !== 1 || skipTags.has(node.localName)) return '';
    const tag = node.localName;
    const attributes = [...node.attributes].flatMap(({ name, value }) => {
      if (!keepAttribute.test(name)) return [];
      if (name === 'class') {
        value = value.split(/\s+/).filter(token => /^(?:language-|katex|mathnormal|mord)/.test(token)).join(' ');
        if (!value) return [];
      }
      return [` ${name}="${escape(value)}"`];
    }).join('');
    const hint = layoutHint(node, block);
    const layout = hint ? ` data-layout="${hint}"` : '';
    const children = [...node.childNodes].map(child => serialize(child, block)).join('');
    return `<${tag}${attributes}${layout}>${voidTags.has(tag) ? '' : children + '</' + tag + '>'}`;
  }

  return {
    title: document.title,
    url: location.href.split('#')[0],
    messages: [...messages].map((message, index) => {
      const role = message.getAttribute('data-message-role') || message.getAttribute('data-turn');
      const root = message.querySelector('[aria-label="DIL content"], .markdown');
      const bubble = message.querySelector('[data-user-message-copy], [data-user-message-bubble], [data-message-author-role="user"]');
      return {
        id: message.id || message.getAttribute('data-testid') || String(index),
        role,
        prompt: role === 'user' ? bubble?.innerText : undefined,
        promptAttachment: bubble?.querySelector('img')?.alt || undefined,
        status: message.querySelector('[data-cot-label]')?.innerText,
        blocks: role === 'assistant' && root
          ? [...root.children].map(node => ({ html: serialize(node, node), text: node.innerText || node.textContent }))
          : undefined
      };
    })
  };
}
