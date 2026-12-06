(() => {
  const whole = new Intl.NumberFormat('en-US');
  const dashboard = {
    setup() {
      const balance = Vue.ref(1000000);
      const exposed = Vue.ref(2);
      const unknown = Vue.ref(1);
      const concealed = Vue.computed(() => 100 - exposed.value - unknown.value);
      const buckets = Vue.computed(() => {
        const total = Math.max(0, Math.min(Number.MAX_SAFE_INTEGER, Math.trunc(Number(balance.value) || 0)));
        const exposedSats = Math.round(total * (exposed.value / 100));
        const unknownSats = Math.min(total - exposedSats, Math.round(total * (unknown.value / 100)));
        return [
          ['No known public-key exposure', concealed.value, total - exposedSats - unknownSats, 'concealed'],
          ['Exposed or retired keys', exposed.value, exposedSats, 'exposed'],
          ['Unknown', unknown.value, unknownSats, 'unknown']
        ];
      });
      return { balance, exposed, unknown, concealed, buckets, whole };
    },
    template: `
      <figure id="exposure-dashboard" class="exhibit baseline-dashboard">
        <h3>Interactive exposure dashboard prototype</h3>
        <p class="exhibit-subtitle">Simulated data — not your actual wallet balance</p>
        <label class="baseline-balance" for="dashboard-balance">Total wallet balance (sats)
          <input id="dashboard-balance" type="number" min="0" max="9007199254740991" step="1" v-model.number="balance">
        </label>
        <div class="sliders baseline-exposure-controls">
          <label for="known-exposure">
            <span>Known exposed balance <output for="known-exposure">{{ exposed }}%</output></span>
            <input id="known-exposure" type="range" min="0" :max="100 - unknown" step="1" v-model.number="exposed" :aria-valuetext="exposed + '%'">
          </label>
          <label for="unknown-exposure">
            <span>Unknown exposure <output for="unknown-exposure">{{ unknown }}%</output></span>
            <input id="unknown-exposure" type="range" min="0" :max="100 - exposed" step="1" v-model.number="unknown" :aria-valuetext="unknown + '%'">
          </label>
        </div>
        <div class="segmented-bar" aria-hidden="true">
          <span v-for="[, percent, , kind] in buckets" :key="kind" :class="'baseline-' + kind" :style="{ width: percent + '%' }"></span>
        </div>
        <dl class="baseline-buckets">
          <div v-for="[label, percent, sats, kind] in buckets" :key="kind">
            <dt><i :class="'baseline-' + kind" aria-hidden="true"></i>{{ label }}</dt>
            <dd><strong>{{ percent }}%</strong><span>{{ whole.format(sats) }} sats</span></dd>
          </div>
        </dl>
        <div class="savings" aria-live="polite">
          <span>Observed concealment ratio</span><strong>{{ concealed }}%</strong>
        </div>
      </figure>`
  };

  const panels = {
    6: 'baseline-progress',
    21: 'baseline-coin',
    45: 'pair baseline-commitments',
    54: 'baseline-roadmap',
    76: 'numbered-steps baseline-milestones'
  };

  function formatBlock(fragment, index) {
    const template = document.createElement('template');
    template.innerHTML = DOMPurify.sanitize(fragment, { FORBID_TAGS: ['button', 'input', 'label'] });
    const root = template.content.firstElementChild;
    if (index === 6) {
      root.id = 'implementation-progress';
      for (const row of [...root.children].slice(2, 5)) {
        const [label, track] = row.children;
        const value = label.lastElementChild.textContent.trim();
        label.className = 'bar-label';
        track.className = 'bar-track';
        track.firstElementChild.className = 'bar';
        track.firstElementChild.style.width = value;
        track.setAttribute('aria-hidden', 'true');
      }
    }
    if (index === 18) root.id = 'coin-selection';
    if (index === 45) {
      for (const [row, width] of [...root.children].map((node, i) => [node, i ? '100%' : '62.5%'])) {
        const track = row.firstElementChild.querySelector(':scope > div');
        const bar = track?.firstElementChild;
        if (!bar) continue;
        track.className = 'bar-track';
        track.setAttribute('aria-hidden', 'true');
        bar.className = 'bar';
        bar.style.width = width;
      }
    }
    if (index === 75) root.id = 'development-milestones';
    return template.innerHTML;
  }

  window.publicationExhibits = {
    components: { 'exposure-dashboard': dashboard },
    ids: ['baseline-conversation'],
    turnLabels: ['Phase 1 baseline report'],
    interactiveId: 'exposure-dashboard',
    getBlocks(turn, _chapter, _render, fromSource) {
      return fromSource(turn.rendered, (fragment, index) => index === 62
        ? { widget: 'exposure-dashboard' }
        : { html: formatBlock(fragment, index), panel: panels[index] });
    }
  };
})();
