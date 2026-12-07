(() => {
  const { scenarios, milestones } = window.walletResearchExhibits;
  const integers = new Intl.NumberFormat('en-US');
  const format = value => integers.format(value);
  const chartSeries = [
    { name: 'Individual UTXOs', color: '#a63d19', values: [30, 35, 42, 39, 46, 48, 51] },
    { name: 'Whole-key groups', color: '#1f6988', values: [30, 27, 28, 24, 25, 22, 23] },
    { name: 'Exposed-first', color: '#8054a3', values: [30, 21, 15, 10, 9, 7, 6] },
    { name: 'Full lifecycle management', color: '#217251', values: [30, 12, 5, 2, 4, 1, 1] }
  ];
  const days = [0, 15, 30, 45, 60, 75, 90];

  const walletPrompt = {
    props: { content: String, panelId: String },
    setup(props) {
      const expanded = Vue.ref(false);
      const paragraphs = Vue.computed(() => props.content.trim().split(/\r?\n(?:[ \t]*\r?\n)+/));
      return { expanded, paragraphs };
    },
    template: `
      <div class="prompt wallet-prompt">
        <div class="wallet-prompt-header">
          <p class="speaker">You</p>
          <button type="button" :aria-expanded="expanded" :aria-controls="panelId" @click="expanded = !expanded">
            {{ expanded ? 'Collapse prompt' : 'See full prompt' }}
          </button>
        </div>
        <div :id="panelId" class="prompt-text" :class="{ 'prompt-preview': !expanded }"
          role="region" aria-label="Original prompt" :tabindex="expanded ? null : 0">
          <p v-for="(paragraph, index) in paragraphs" :key="index">{{ paragraph }}</p>
        </div>
      </div>`
  };

  const siblingFees = {
    setup() {
      const value = Vue.ref(200000);
      const inputs = Vue.ref(1);
      const rate = Vue.ref(5);
      const fee = Vue.computed(() => inputs.value * 68 * rate.value);
      const percent = Vue.computed(() => fee.value / value.value * 100);
      return { value, inputs, rate, fee, percent, format };
    },
    template: `
      <figure id="sibling-fees" class="exhibit wallet-exhibit">
        <h3>Estimated marginal cost of adding P2WPKH sibling inputs</h3>
        <div class="sliders wallet-sliders">
          <label><span>Additional UTXO value (sats) <output>{{ format(value) }}</output></span>
            <input v-model.number="value" type="range" min="1000" max="1000000" step="1000"></label>
          <label><span>Additional inputs <output>{{ inputs }}</output></span>
            <input v-model.number="inputs" type="range" min="1" max="20"></label>
          <label><span>Current fee rate <output>{{ rate }} sat/vB</output></span>
            <input v-model.number="rate" type="range" min="1" max="100"></label>
        </div>
        <dl class="resilience-stats" aria-live="polite">
          <div><dt>Incremental fee</dt><dd>{{ format(fee) }} sats</dd></div>
          <div><dt>Incremental fee / sibling value</dt><dd>{{ percent.toFixed(2) }}%</dd></div>
        </dl>
        <p>{{ percent < .5 ? 'Relatively inexpensive opportunity to prevent residual exposure.' : 'Weigh the exposure reduction against the added fee and any loss of privacy.' }}</p>
        <figcaption>Illustrative thresholds only. Assumes unchanged outputs and approximately 68 vB per additional input. Privacy and confirmation constraints still apply.</figcaption>
      </figure>`
  };

  const exposureMonitor = {
    setup() {
      const inputs = Vue.ref(4);
      const rate = Vue.ref(2);
      const snapshot = Vue.ref(null);
      const fee = Vue.computed(() => (inputs.value * 68 + 42) * rate.value);
      const categories = Vue.computed(() => [
        ['No known exposure', snapshot.value === null ? 8500000 : 9700000 - snapshot.value, '#0d9488'],
        ['Exposed public keys', snapshot.value === null ? 1200000 : 0, '#d97612'],
        ['Unknown exposure', 300000, '#626d82']
      ]);
      const total = Vue.computed(() => categories.value.reduce((sum, [, amount]) => sum + amount, 0));
      const btc = sats => (sats / 100000000).toFixed(8);
      const segments = Vue.computed(() => {
        let offset = 0;
        return categories.value.map(([name, amount, color]) => {
          const percent = amount / total.value * 100;
          const segment = { name, amount, color, percent, offset };
          offset += percent;
          return segment;
        });
      });
      return { inputs, rate, snapshot, fee, total, btc, segments, format };
    },
    template: `
      <figure id="exposure-monitor" class="exhibit wallet-exhibit">
        <div class="wallet-wallet-head"><span>Illustrative wallet balance</span><strong>{{ btc(total) }} BTC</strong></div>
        <div class="wallet-monitor">
          <svg viewBox="0 0 140 140" aria-hidden="true">
            <circle v-for="segment in segments" :key="segment.name" v-show="segment.percent"
              cx="70" cy="70" r="56" pathLength="100" fill="none" stroke-width="14" transform="rotate(-90 70 70)"
              :stroke="segment.color" :stroke-dasharray="segment.percent + ' 100'" :stroke-dashoffset="-segment.offset"/>
          </svg>
          <dl class="wallet-legend">
            <div v-for="segment in segments" :key="segment.name">
              <dt><span :style="{background: segment.color}" aria-hidden="true"></span>{{ segment.name }}</dt>
              <dd>{{ btc(segment.amount) }} BTC · {{ segment.percent.toFixed(1) }}% of balance</dd>
            </div>
          </dl>
        </div>
        <h3>Remediation simulator</h3>
        <div class="sliders wallet-sliders">
          <label><span>Number of exposed inputs <output>{{ inputs }}</output></span>
            <input v-model.number="inputs" type="range" min="1" max="25"></label>
          <label><span>Fee rate <output>{{ rate }} sat/vB</output></span>
            <input v-model.number="rate" type="range" min="1" max="100"></label>
        </div>
        <p>Estimated remediation fee <strong>{{ format(fee) }} sats</strong></p>
        <div class="wallet-controls">
          <button type="button" @click="snapshot = fee">Simulate moving exposed funds</button>
          <button v-if="snapshot !== null" type="button" @click="snapshot = null">Reset example</button>
        </div>
        <p v-if="snapshot !== null" role="status">Simulation moved the exposed balance to a fresh key, less {{ format(snapshot) }} sats in fees. The unknown balance stayed in place.</p>
        <figcaption>Hypothetical balances and fees. Concealment is not a guarantee of post-quantum security. Unknown funds remain unknown.</figcaption>
      </figure>`
  };

  const exposureModel = {
    setup() {
      const visible = Vue.ref(chartSeries.map(({ name }) => name));
      const x = i => 62 + i * 91;
      const y = value => 244 - value * 3.5;
      const points = values => values.map((value, i) => x(i) + ',' + y(value)).join(' ');
      return { days, chartSeries, visible, x, y, points };
    },
    template: `
      <figure id="exposure-model" class="exhibit wallet-exhibit">
        <h3>Illustrative exposed balance over time</h3>
        <p class="exhibit-subtitle">Hypothetical 90-day simulation — not measured test results</p>
        <svg class="wallet-chart" viewBox="0 0 640 296" role="img" aria-label="Line chart of hypothetical exposed balance for four wallet policies. Exact figures are in the data table below.">
          <g v-for="tick in [0, 15, 30, 45, 60]" :key="tick">
            <path :d="'M62 ' + y(tick) + 'H608'" stroke="currentColor" opacity=".18"/>
            <text x="51" :y="y(tick) + 4" text-anchor="end">{{ tick }}%</text>
          </g>
          <text v-for="(day, i) in days" :x="x(i)" y="267" text-anchor="middle" :key="day">{{ day }}</text>
          <text x="334" y="289" text-anchor="middle">Day</text>
          <g v-for="serie in chartSeries" v-show="visible.includes(serie.name)" :key="serie.name">
            <polyline :points="points(serie.values)" fill="none" :stroke="serie.color" stroke-width="3.5" stroke-linejoin="round"/>
            <circle v-for="(value, i) in serie.values" :key="i" :cx="x(i)" :cy="y(value)" r="4" :fill="serie.color"/>
          </g>
        </svg>
        <fieldset class="wallet-series">
          <legend>Show wallet policies</legend>
          <label v-for="serie in chartSeries" :key="serie.name">
            <input v-model="visible" type="checkbox" :value="serie.name">
            <span class="wallet-swatch" :style="{background: serie.color}" aria-hidden="true"></span>{{ serie.name }}
          </label>
        </fieldset>
        <details class="wallet-data"><summary>Show exact values</summary>
          <div class="table-scroll"><table>
            <thead><tr><th scope="col">Day</th><th v-for="serie in chartSeries" :key="serie.name" scope="col">{{ serie.name }}</th></tr></thead>
            <tbody><tr v-for="(day, i) in days" :key="day"><th scope="row">{{ day }}</th><td v-for="serie in chartSeries" :key="serie.name">{{ serie.values[i] }}%</td></tr></tbody>
          </table></div>
        </details>
      </figure>`
  };

  const testCatalog = {
    setup() {
      const query = Vue.ref('');
      const status = Vue.ref('');
      const filtered = Vue.computed(() => {
        const search = query.value.trim().toLowerCase();
        return scenarios.filter(scenario => scenario.join(' ').toLowerCase().includes(search));
      });
      async function copy() {
        const json = JSON.stringify(scenarios.map(([title, scenario, expected]) => ({ title, scenario, expected })), null, 2);
        try {
          await navigator.clipboard.writeText(json);
          status.value = 'Copied the test scenarios.';
        } catch {
          const url = URL.createObjectURL(new Blob([json], { type: 'application/json' }));
          const link = document.createElement('a');
          link.href = url;
          link.download = 'wallet-test-scenarios.json';
          link.click();
          setTimeout(() => URL.revokeObjectURL(url), 30000);
          status.value = 'Downloaded the test scenarios.';
        }
      }
      return { query, status, filtered, copy };
    },
    template: `
      <section id="test-catalog" class="exhibit wallet-exhibit">
        <h3>Proposed conformance test catalog</h3>
        <p class="exhibit-subtitle">16 foundational wallet scenarios</p>
        <label class="wallet-search">
          <span>Search test scenarios</span>
          <input v-model="query" type="search" placeholder="Try “late deposit”">
        </label>
        <p v-if="!filtered.length" role="status">No matching scenarios.</p>
        <ul class="wallet-test-cards" role="list">
          <li v-for="[title, example, expected] in filtered" :key="title">
            <h4>{{ title }}</h4>
            <p class="wallet-test-example">{{ example }}</p>
            <p class="wallet-test-expected"><strong>Expected</strong>{{ expected.replace(/^Expected: /, '') }}</p>
          </li>
        </ul>
        <div class="wallet-controls"><button type="button" @click="copy">Copy test scenario catalog as JSON</button></div>
        <p v-if="status" role="status">{{ status }}</p>
      </section>`
  };

  const engineeringPlan = {
    setup() {
      const checked = Vue.ref([]);
      const total = milestones.reduce((sum, [, , tasks]) => sum + tasks.length, 0);
      const percent = Vue.computed(() => Math.round(checked.value.length / total * 100));
      return { milestones, checked, total, percent };
    },
    template: `
      <section id="engineering-plan" class="exhibit wallet-exhibit">
        <h3>Phase 1 collaboration roadmap</h3>
        <div class="wallet-progress">
          <div class="wallet-progress-header">
            <output aria-live="polite">{{ checked.length }} of {{ total }} tasks checked</output>
            <span aria-hidden="true">{{ percent }}%</span>
          </div>
          <progress :value="checked.length" :max="total" aria-label="Roadmap checklist progress"></progress>
        </div>
        <div class="wallet-milestones">
          <fieldset v-for="[weeks, title, tasks] in milestones" :key="weeks">
            <legend>{{ weeks }}</legend>
            <h4>{{ title }}</h4>
            <label v-for="task in tasks" :key="task">
              <input v-model="checked" type="checkbox" :value="task">
              <span>{{ task }}</span>
            </label>
          </fieldset>
        </div>
        <p class="exhibit-subtitle">Proposed milestones. The scope and schedule depend on contributors, funding and independent review.</p>
      </section>`
  };

  const components = {
    'wallet-prompt': walletPrompt,
    'sibling-fees': siblingFees, 'exposure-monitor': exposureMonitor, 'exposure-model': exposureModel,
    'test-catalog': testCatalog, 'engineering-plan': engineeringPlan
  };
  const widgets = { 60: 'sibling-fees', 148: 'exposure-monitor', 192: 'exposure-model', 219: 'test-catalog', 262: 'engineering-plan' };
  const anchors = { 47: 'coin-selection', 82: 'key-retirement', 115: 'late-deposits', 143: 'exposure-indicators' };
  const panels = {
    35: 'wallet-baseline', 66: 'wallet-step-panel', 119: 'wallet-step-panel', 125: 'wallet-fee-examples',
    202: 'wallet-package-list', 228: 'wallet-census', 248: 'numbered-steps', 268: 'writing'
  };
  window.publicationExhibits = {
    components,
    ids: ['wallet-research-conversation'],
    turnLabels: ['The wallet engineering report'],
    getBlocks(turn, _chapter, _render, fromSource) {
      return fromSource(turn.rendered, (fragment, index) => {
        if (widgets[index]) return { widget: widgets[index] };
        if (!fragment) return [];
        const id = anchors[index];
        const html = id ? fragment.replace(/^<(h2)>/, '<$1 id="' + id + '">') : fragment;
        return { html: DOMPurify.sanitize(html), panel: panels[index] };
      });
    }
  };
})();
