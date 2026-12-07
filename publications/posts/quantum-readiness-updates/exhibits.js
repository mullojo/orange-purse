(() => {
  const tracker = {
    setup() {
      const tasks = window.readinessTasks;
      const checked = Vue.ref([]);
      const notice = Vue.ref('');
      async function copy() {
        const text = tasks.map(([label, action], i) =>
          '- [' + (checked.value.includes(i) ? 'x' : ' ') + '] ' + label + ' — ' + action).join('\n');
        try {
          await navigator.clipboard.writeText(text);
          notice.value = 'Checklist copied.';
        } catch {
          const url = URL.createObjectURL(new Blob([text + '\n'], { type: 'text/plain;charset=utf-8' }));
          const link = document.createElement('a');
          link.href = url;
          link.download = 'quantum-funding-checklist.txt';
          link.click();
          setTimeout(() => URL.revokeObjectURL(url), 30000);
          notice.value = 'Checklist download started.';
        }
      }
      return { tasks, checked, notice, copy };
    },
    template: `
      <section class="exhibit readiness-tracker" id="funding-tracker">
        <h3>Quantum funding campaign</h3>
        <div class="readiness-progress">
          <output aria-live="polite">{{ checked.length }} of {{ tasks.length }} checked</output>
          <progress :value="checked.length" :max="tasks.length" aria-label="Funding checklist progress"></progress>
        </div>
        <fieldset><legend class="eyebrow">Action tracker</legend><div class="readiness-tasks">
          <label v-for="([label, action], i) in tasks" :key="label">
            <input type="checkbox" v-model="checked" :value="i">
            <span><strong>{{ label }}</strong><small>{{ action }}</small></span>
          </label>
        </div></fieldset>
        <button type="button" @click="copy">Copy action tracker</button>
        <p v-if="notice" role="status">{{ notice }}</p>
      </section>`
  };

  // The source layout used visual bars with amounts already printed in each row.
  function barPanel(html, id, maximum) {
    const template = document.createElement('template');
    template.innerHTML = html;
    const panel = template.content.firstElementChild;
    panel.id = id;
    for (const row of panel.children) {
      if (row.tagName !== 'DIV') continue;
      const value = Number(row.lastElementChild.textContent.replace(/[^0-9]/g, ''));
      const bar = document.createElement('span');
      bar.className = 'readiness-bar';
      bar.setAttribute('aria-hidden', 'true');
      const fill = document.createElement('span');
      fill.style.width = (value / maximum * 100) + '%';
      bar.append(fill);
      row.className = 'readiness-bar-row';
      row.append(bar);
    }
    return template.innerHTML;
  }

  const panels = [
    { 14: 'readiness-bars', 33: 'readiness-members', 38: 'readiness-cards', 53: 'readiness-standards', 71: 'readiness-timeline' },
    { 4: 'readiness-cards', 35: 'readiness-bars', 41: 'readiness-bars', 46: 'readiness-note' },
    {}
  ];
  window.publicationExhibits = {
    components: { 'funding-tracker': tracker },
    ids: ['readiness-conversation', 'funding-conversation', 'playground-conversation'],
    turnLabels: ['Industry and Bitcoin readiness', 'Funding developments', 'The live Playground'],
    getBlocks(turn, chapter, _render, fromSource) {
      return fromSource(turn.rendered, (fragment, index) => {
        if (chapter === 1 && index === 39) return { widget: 'funding-tracker' };
        if (!fragment) return [];
        let html = DOMPurify.sanitize(fragment);
        if (chapter === 0 && index === 14) html = barPanel(html, 'adoption-snapshot', 100);
        if (chapter === 1 && index === 35) html = barPanel(html, 'funding-budget', 250000);
        if (chapter === 1 && index === 41) html = barPanel(html, 'funding-alignment', 100);
        return { html, panel: panels[chapter][index] };
      });
    }
  };
})();
