// Pass to a read-only browser DOM evaluator on the active Chat or Article tab.
function auditLayout() {
  const selected = document.querySelector('[role="tab"][aria-selected="true"]');
  const panel = document.getElementById(selected?.getAttribute('aria-controls') || 'chat-panel');
  if (!panel?.getClientRects().length) return { error: 'Open a loaded Chat or Article tab first' };

  const width = document.documentElement.clientWidth;
  const issues = {};
  const compact = /^(?:[A-Z]{1,5}[-–]?\d{1,5}[a-z]?|[≈~<>≤≥±−+\-]?\s*\d[\d,.]*(?:[–−-]\d[\d,.]*)?\s*(?:%|×|[KMGTP]i?B|B|sats?|BTC|ms|s|seconds?|years?)?|1 in \d[\d,.]*(?: million| billion)?|\d+-of-\d+)$/;
  const clean = value => value.replace(/\s+/g, ' ').trim();

  function flag(kind, element, text) {
    const issue = issues[kind] ||= { count: 0, locations: [] };
    issue.count++;
    const anchor = element.closest('.turn, .article-body > section')?.id;
    const table = element.closest('.table-scroll')?.getAttribute('aria-label');
    let location = issue.locations.find(entry => entry.anchor === anchor && entry.table === table);
    if (!location) {
      location = { anchor, table, count: 0, examples: [] };
      issue.locations.push(location);
    }
    location.count++;
    if (text && location.examples.length < 3) {
      const example = text.slice(0, 96);
      if (!location.examples.includes(example)) location.examples.push(example);
    }
  }

  function textLines(element) {
    const range = document.createRange();
    const lines = [];
    function measure(node) {
      if (node.nodeType !== 3) {
        for (const child of node.childNodes) measure(child);
        return;
      }
      if (!node.textContent.trim()) return;
      range.selectNodeContents(node);
      for (const rect of range.getClientRects()) {
        const middle = (rect.top + rect.bottom) / 2;
        if (rect.width && !lines.some(line => Math.abs(line - middle) < 5)) lines.push(middle);
      }
    }
    measure(element);
    return lines.length;
  }

  for (const cell of panel.querySelectorAll('.prose :is(td,th)')) {
    const text = clean(cell.textContent);
    if (compact.test(text) && textLines(cell) > 1) flag('Wrapped IDs or values', cell, text);
  }
  for (const element of panel.querySelectorAll('.prose :is(img,svg,table,math,h1,h2,h3,h4,.imported-card,.exhibit,.risk-lab)')) {
    const label = () => clean(element.getAttribute('alt') || element.textContent);
    if (element.matches('img') && element.complete && !element.naturalWidth) {
      flag('Failed images', element, element.getAttribute('src'));
    }
    const bounds = element.getBoundingClientRect();
    if (!bounds.width || !bounds.height) continue;
    if (!element.closest('.table-scroll,.imported-math,pre') && (bounds.right > width + 2 || bounds.left < -2)) {
      flag('Content outside the page', element, label());
    }
    if (element.matches('.imported-card') && element.scrollWidth > element.clientWidth + 2) {
      flag('Card content overflow', element, label());
    }
  }

  return {
    width,
    pageWidth: document.documentElement.scrollWidth,
    tab: panel.id,
    exchanges: panel.querySelectorAll('.turn').length,
    tables: panel.querySelectorAll('table').length,
    scrollingTables: [...panel.querySelectorAll('.table-scroll')].filter(element => element.scrollWidth > element.clientWidth + 2).length,
    issues
  };
}
