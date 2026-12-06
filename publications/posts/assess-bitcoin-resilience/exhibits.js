(() => {
  const { computed, ref, watch } = Vue;
  const percentage = number => number.toFixed(2).replace(/\.00$/, '') + '%';

  const Multisig = {
    setup() {
      const total = ref(3);
      const required = ref(2);
      const exposed = ref(0);
      watch(total, value => {
        required.value = Math.min(required.value, value);
        exposed.value = Math.min(exposed.value, value);
      }, { flush: 'sync' });
      const thresholdExposed = computed(() => exposed.value >= required.value);
      return { total, required, exposed, thresholdExposed };
    },
    template: `
      <figure id="multisig-model" class="exhibit" aria-label="Interactive quantum-exposure model">
        <div class="sliders resilience-controls">
          <label>Total keys
            <select v-model.number="total"><option v-for="key in 15" :key="key" :value="key">{{ key }}</option></select>
          </label>
          <label>Required signatures
            <select v-model.number="required"><option v-for="key in total" :key="key" :value="key">{{ key }}</option></select>
          </label>
          <label><span>Public keys exposed to attacker <output>{{ exposed }} of {{ total }}</output></span>
            <input v-model.number="exposed" type="range" min="0" :max="total">
          </label>
        </div>
        <div class="key-strip" aria-label="Key exposure">
          <span v-for="key in total" :key="key" :class="{ 'key-exposed': key <= exposed }"><span class="sr-only">{{ key <= exposed ? 'Exposed' : 'Concealed' }} · </span>Key {{ key }}</span>
        </div>
        <dl class="resilience-stats" aria-live="polite">
          <div><dt>Signature threshold</dt><dd>{{ required }}-of-{{ total }}</dd></div>
          <div><dt>Key-loss tolerance</dt><dd>{{ total - required }}</dd></div>
          <div><dt>Key recoveries required*</dt><dd>{{ required }}</dd></div>
          <div><dt>Additional keys to expose</dt><dd>{{ Math.max(0, required - exposed) }}</dd></div>
        </dl>
        <div class="resilience-result" aria-live="polite">
          <strong>{{ thresholdExposed ? 'Signing threshold exposed.' : 'Signing threshold not yet exposed.' }}</strong>
          <p>{{ thresholdExposed
            ? 'The exposed keys meet the signing threshold if their private keys can be recovered.'
            : 'Direct quantum key recovery against only the exposed keys would not meet the signature threshold.' }}</p>
        </div>
        <figcaption>*For the key-recovery attack path, assuming independent keys, no previously stolen private keys and no alternative spending path. This is not a complete cryptographic risk simulator.</figcaption>
      </figure>
    `
  };

  const Checklist = {
    props: ['title', 'items', 'copy'],
    setup(props) {
      const checked = ref([]);
      const copied = ref(false);
      async function copyList() {
        try {
          await navigator.clipboard.writeText(props.items.map(([label, detail], index) =>
            '- [' + (checked.value.includes(index) ? 'x' : ' ') + '] ' + label + (detail ? '\n  ' + detail : '')
          ).join('\n'));
          copied.value = true;
          setTimeout(() => { copied.value = false; }, 1500);
        } catch {
          copied.value = false;
        }
      }
      return { checked, copied, copyList };
    },
    template: `
      <figure class="exhibit roadmap resilience-checklist">
        <div class="exhibit-top"><h3>{{ title }}</h3><button v-if="checked.length" @click="checked = []" type="button">Reset</button></div>
        <div class="roadmap-progress"><progress :value="checked.length" :max="items.length" :aria-label="title"></progress><output aria-live="polite">{{ checked.length }}/{{ items.length }}</output></div>
        <label v-for="([label, detail], index) in items" :key="label">
          <input type="checkbox" v-model="checked" :value="index">
          <span><strong v-if="detail">{{ label }}</strong><template v-else>{{ label }}</template><small v-if="detail">{{ detail }}</small></span>
        </label>
        <button v-if="copy" type="button" @click="copyList">{{ copied ? 'Copied' : 'Copy development checklist' }}</button>
      </figure>
    `
  };

  const PuzzleModel = {
    setup() {
      const bits = ref(12);
      const slots = ref(5);
      const signing = computed(() => bits.value + Math.log2(slots.value));
      const attack = computed(() => bits.value * slots.value);
      const gap = computed(() => attack.value - signing.value);
      const exponent = value => Number(value.toFixed(1));
      return { bits, slots, signing, attack, gap, exponent };
    },
    template: `
      <figure class="exhibit">
        <h3>Interactive introspection-signature model</h3>
        <p class="exhibit-subtitle">Simplified theoretical model, not actual PQSB parameter estimation.</p>
        <div class="sliders resilience-controls">
          <label><span>Individual puzzle difficulty <output>{{ bits }} bits</output></span><input v-model.number="bits" type="range" min="4" max="32"></label>
          <label><span>Independent puzzle slots <output>{{ slots }}</output></span><input v-model.number="slots" type="range" min="1" max="10"></label>
        </div>
        <div class="entropy-bars" aria-live="polite">
          <div><div class="bar-label"><span>Legitimate signer</span><strong>2<sup>{{ exponent(signing) }}</sup></strong></div><div class="bar-track" aria-hidden="true"><div class="bar separate" :style="{width: signing / attack * 100 + '%'}"></div></div></div>
          <div><div class="bar-label"><span>Attacker</span><strong>2<sup>{{ exponent(attack) }}</sup></strong></div><div class="bar-track" aria-hidden="true"><div class="bar" style="width: 100%"></div></div></div>
          <p class="exhibit-subtitle">Bar lengths represent logarithmic work, not elapsed time.</p>
          <div class="savings"><span>Attacker-to-signer work ratio</span><strong>2<sup>{{ exponent(gap) }}</sup></strong></div>
        </div>
        <figcaption>The signer's knowledge of undisclosed secrets creates an enormous computational advantage.</figcaption>
      </figure>
    `
  };

  const MigrationModel = {
    props: ['scenario'],
    setup(props) {
      const config = props.scenario;
      const sliders = ref([...config.defaults]);
      const original = config.segments.reduce((sum, value) => sum + value, 0);
      const remaining = computed(() => config.segments.map((value, i) => value * (1 - sliders.value[i] / 100)));
      const remainingTotal = computed(() => remaining.value.reduce((sum, value) => sum + value, 0));
      const removed = computed(() => config.millions.reduce((sum, value, i) => sum + value * sliders.value[i] / 100, 0));
      const reduction = computed(() => ((original - remainingTotal.value) / original) * 100);
      function rows(values) {
        const exposure = values.reduce((sum, value) => sum + value, 0);
        return config.reset ? [...values, 100 - exposure] : [exposure, 100 - exposure];
      }
      return { config, sliders, original, remaining, remainingTotal, removed, reduction, percentage, rows };
    },
    template: `
      <figure class="exhibit" :id="config.id">
        <div class="exhibit-top"><h3>{{ config.title }}</h3><button v-if="config.reset" type="button" @click="sliders = [...config.defaults]">Reset scenario</button></div>
        <p class="exhibit-subtitle">{{ config.subtitle }}</p>
        <div class="sliders resilience-controls">
          <label v-for="(label, i) in config.labels" :key="label">
            <span>{{ label }} <output>{{ sliders[i] }}%</output></span>
            <input v-model.number="sliders[i]" type="range" min="0" max="100">
            <span v-if="!config.reset" class="migration-axis"><small>0%</small><small>50%</small><small>100%</small></span>
          </label>
        </div>
        <dl class="resilience-stats" aria-live="polite">
          <div><dt>{{ config.metrics[0] }}</dt><dd>{{ original.toFixed(1) }}%</dd></div>
          <div><dt>{{ config.metrics[1] }}</dt><dd>{{ remainingTotal.toFixed(2) }}%</dd></div>
          <div><dt>{{ config.metrics[2] }}</dt><dd>{{ config.reset ? removed.toFixed(2) + 'M' : reduction.toFixed(1) + '%' }}</dd></div>
          <div><dt>{{ config.metrics[3] }}</dt><dd>{{ config.reset ? reduction.toFixed(1) + '%' : removed.toFixed(2) + 'M' }}</dd></div>
        </dl>
        <div class="entropy-bars">
          <div v-for="(series, i) in [config.segments, remaining]" :key="i">
            <div class="bar-label"><strong>{{ config.barLabels[i] }}</strong></div>
            <div class="segmented-bar" role="img" :aria-label="config.barLabels[i] + ': ' + rows(series).map((v, j) => config.legend[j] + ' ' + percentage(v)).join(', ')">
              <span v-for="(value, j) in rows(series)" :key="j" :class="j === config.legend.length - 1 ? 'segment-clear' : 'segment-' + j" :style="{width: value + '%'}"></span>
            </div>
          </div>
        </div>
        <div class="segment-legend"><span v-for="(label, j) in config.legend" :key="label"><i :class="j === config.legend.length - 1 ? 'segment-clear' : 'segment-' + j"></i>{{ label }}</span></div>
        <figcaption>{{ config.caption }}</figcaption>
      </figure>
    `
  };

  const scenarios = [
    {
      id: 'migration-model', title: 'Interactive Bitcoin migration model', subtitle: 'Illustrative scenario, not a forecast',
      labels: ['Operational exposure eliminated', 'Structural exposure eliminated'],
      defaults: [75, 0], segments: [25.8, 9.6], millions: [5.19, 1.93],
      metrics: ['Original exposed supply', 'Remaining exposed supply', 'Exposure reduction', 'BTC moved out of exposure'],
      barLabels: ['Before migration', 'After migration'], legend: ['Exposed', 'No identified at-rest exposure'],
      caption: 'Assumes unchanged supply, no new exposure and successful migration to confidential, hash-protected outputs.'
    },
    {
      id: 'exposure-simulator', title: 'Bitcoin quantum exposure reduction simulator', subtitle: 'Illustrative migration scenarios using November 2026 data',
      labels: ['Exchange exposure remediated', 'Other operational exposure remediated', 'Structural exposure remediated'],
      defaults: [90, 80, 25], segments: [11.6, 14.2, 9.6], millions: [2.33, 2.86, 1.93], reset: true,
      metrics: ['Original exposure', 'Remaining exposure', 'BTC removed from exposure', 'Overall exposure reduction'],
      barLabels: ['Bitcoin today', 'Bitcoin after migration'], legend: ['Exchange reuse', 'Other reuse', 'Structural exposure', 'No measured at-rest exposure'],
      caption: 'Assumes successful migration, confidential new keys, constant supply and no newly created exposure. Not a prediction of adoption or theft probability.'
    }
  ];

  const Tradeoff = {
    setup() {
      const profile = ref('Legacy');
      const hardware = ref('MacBook M3');
      const records = {
        Legacy: [[100, 1, '1 sec', .35, 'Under 1 sec'], [116, 14, '14 sec', .35, 'Under 1 sec'], [124, 24, '24 sec', .65, 'Under 1 sec'], [132, 720, '12 min', 9, '9 sec'], [140, 61200, '17 hr', 840, '14 min']],
        SegWit: [[72, .36, 'Under 1 sec', .28, 'Under 1 sec'], [80, 73, '73 sec', .6, 'Under 1 sec'], [87, 4620, '77 min', 59, '59 sec'], [88, 18720, '5.2 hr', 240, '4 min'], [95, 1209600, '14 days', 15120, '4.2 hr']]
      };
      const series = computed(() => {
        const offset = hardware.value === 'MacBook M3' ? 1 : 3;
        return records[profile.value].map(row => [row[0], row[offset], row[offset + 1]]);
      });
      const width = seconds => Math.max(2, (Math.log10(seconds) + 1) / 7.1 * 100);
      return { profile, hardware, series, width };
    },
    template: `
      <figure class="exhibit chart">
        <h3>Security vs. computation trade-off</h3>
        <div class="chart-options" role="group" aria-label="Transaction profile"><button v-for="item in ['Legacy','SegWit']" :key="item" type="button" :aria-pressed="profile === item" @click="profile = item">{{ item }}</button></div>
        <fieldset class="chart-options"><legend>Hardware</legend><label v-for="item in ['MacBook M3','RTX 5090']" :key="item"><input v-model="hardware" :value="item" type="radio" name="tradeoff-hardware"> {{ item }}</label></fieldset>
        <div class="entropy-bars" aria-live="polite">
          <div v-for="[bits, seconds, label] in series" :key="bits">
            <div class="bar-label"><span>{{ bits }} classical bits</span><strong>{{ label }}</strong></div>
            <div class="bar-track" aria-hidden="true"><div class="bar" :style="{width: width(seconds) + '%'}"></div></div>
          </div>
        </div>
        <div class="chart-axis log-axis" aria-hidden="true"><span>0.1 sec</span><span>10 sec</span><span>17 min</span><span>~2 weeks</span></div>
        <figcaption>Logarithmic time axis. Sub-second entries are illustrative approximations; other values are from the repository's expected search times.</figcaption>
      </figure>
    `
  };

  const SourceChart = {
    props: ['title', 'rows', 'notes', 'subtitle'],
    setup() { return { expanded: ref(false) }; },
    template: `
      <figure class="exhibit chart">
        <div class="exhibit-top"><h3>{{ title }}</h3><button type="button" :aria-expanded="expanded" @click="expanded = !expanded">{{ expanded ? 'Collapse chart' : 'Expand chart' }}</button></div>
        <p v-if="subtitle" class="exhibit-subtitle">{{ subtitle }}</p>
        <div class="entropy-bars" :class="{'expanded-chart': expanded}">
          <div v-for="[label, value, detail] in rows" :key="label">
            <div class="bar-label"><span>{{ label }}</span><strong>{{ value }}</strong></div>
            <div class="bar-track" aria-hidden="true"><div class="bar" :style="{width: (parseFloat(value) / (value.includes('%') ? 100 : 10) * 100) + '%'}"></div></div>
            <p v-if="detail" class="exhibit-subtitle">{{ detail }}</p>
          </div>
        </div>
        <figcaption v-if="notes">{{ notes }}</figcaption>
      </figure>
    `
  };

  const staticCharts = {
    2: {
      56: {
        title: "Bitcoin's current on-chain exposure",
        subtitle: 'November 2026 snapshot · Glassnode / Binance Research',
        rows: [['No identified at-rest exposure', '64.6%'], ['Other address reuse', '14.2%'], ['Exchange-related reuse', '11.6%'], ['Structurally exposed outputs', '9.6%']],
        notes: '64.6% does not mean fully quantum-safe. Spending-time and off-chain exposure remain outside this measurement.'
      },
      58: {
        title: 'What causes at-rest exposure?',
        rows: [['Operational exposure — address reuse', '72.9%', '~5.19M BTC'], ['Structural exposure — output design', '27.1%', '~1.93M BTC']]
      }
    },
    3: {
      11: {
        title: 'Where the measured quantum exposure comes from',
        rows: [['Exchange-related reuse', '32.8% · 2.33M BTC'], ['Other key and address reuse', '40.1% · 2.86M BTC'], ['Structurally exposed outputs', '27.1% · 1.93M BTC']],
        notes: "Calculated from Glassnode's November 2026 data, reported December 4. Percentages here are shares of exposed BTC, not all issued BTC."
      },
      16: {
        title: 'Estimated at-rest exposure by custody category',
        rows: [['Exchange-held BTC', '67.5%'], ['All Bitcoin', '35.4%'], ['Non-exchange BTC', '28.8%']],
        notes: 'Approximation combining November exposure data with early December reserve data. Unattributed exchange holdings and structurally exposed exchange funds may change these estimates.'
      }
    }
  };
  const widgets = [
    { 29: 'source-chart', 56: 'multisig-model', 90: 'resilience-checklist' },
    { 106: 'puzzle-model', 137: 'security-tradeoff' },
    { 66: 'migration-model', 69: 'source-chart' },
    { 59: 'migration-model', 62: 'source-chart' },
    { 137: 'resilience-checklist' },
    {}
  ];
  const panels = [
    { 12: 'pair', 34: 'properties', 46: 'architecture', 61: 'architecture', 76: 'stack', 97: 'stack', 111: 'architecture' },
    { 4: 'stack', 18: 'architecture', 41: 'properties', 59: 'stack', 72: 'properties', 125: 'pair', 153: 'stack', 174: 'architecture', 181: 'architecture', 199: 'architecture' },
    { 8: 'stack', 15: 'stack', 23: 'stack', 46: 'stack', 85: 'stack' },
    { 8: 'properties', 23: 'pair', 35: 'architecture', 68: 'architecture', 79: 'stack' },
    { 10: 'architecture', 17: 'stack', 25: 'pair', 32: 'architecture', 42: 'architecture', 65: 'stack', 76: 'stack', 102: 'architecture', 115: 'pair', 124: 'architecture', 132: 'architecture', 147: 'numbered-principles' },
    { 14: 'architecture' }
  ];

  function readSource(html) {
    const template = document.createElement('template');
    template.innerHTML = html;
    return template.content;
  }

  function widgetProps(widget, chapter, html) {
    if (widget === 'migration-model') return { scenario: scenarios[chapter - 2] };
    if (widget === 'resilience-checklist') {
      const source = readSource(html);
      const items = Array.from(source.querySelectorAll('label'), label => {
        const spans = label.querySelectorAll('div > span');
        return spans.length > 1 ? Array.from(spans, node => node.textContent.trim()) : [label.textContent.trim()];
      });
      return { title: source.querySelector('h3').textContent, items, copy: !!source.querySelector('button') };
    }
    if (widget === 'source-chart') {
      const source = readSource(html);
      if (chapter === 0) {
        const score = source.querySelectorAll('h3');
        const byScore = Array.from(score).filter(node => /^\d+\/10$/.test(node.textContent.trim()));
        const rows = byScore.map(node => {
          const row = node.parentElement;
          return [row.querySelector('p').textContent.trim(), node.textContent.trim(), row.parentElement.querySelector(':scope > span').textContent.trim()];
        });
        if (rows.length && rows.every(row => row[0])) return { title: source.querySelector('h3,h2').textContent, rows, subtitle: source.querySelector('div > span').textContent, notes: source.lastElementChild.lastElementChild.textContent };
        return null;
      }
      return {
        title: source.querySelector('thead th:last-child').textContent,
        rows: Array.from(source.querySelectorAll('tbody tr'), row => Array.from(row.children, cell => cell.textContent.trim()))
      };
    }
    return {};
  }

  function getBlocks(turn, chapter, _render, fromSource) {
    return fromSource(turn.rendered, (html, index) => {
      const chart = staticCharts[chapter]?.[index];
      if (chart) return [{ widget: 'source-chart', props: chart }];
      const widget = widgets[chapter][index];
      if (widget) {
        const props = widgetProps(widget, chapter, html);
        if (props) return [{ widget, props }];
      }
      const safe = DOMPurify.sanitize(html, { FORBID_TAGS: ['button', 'input', 'select'] });
      const panel = panels[chapter][index] || (widget ? 'stack' : undefined);
      return safe ? [{ html: safe, panel }] : [];
    });
  }

  window.publicationExhibits = {
    components: {
      'multisig-model': Multisig, 'resilience-checklist': Checklist, 'puzzle-model': PuzzleModel,
      'migration-model': MigrationModel, 'security-tradeoff': Tradeoff, 'source-chart': SourceChart
    },
    ids: ['resilience-today', 'technical-breakthroughs', 'practical-threats', 'custody-and-exchanges', 'public-key-exposure', 'hardened-individual-keys'],
    turnLabels: ['Resilience under today’s rules', 'Technical breakthroughs', 'Practical threat surface', 'Exchanges and self-custody', 'Public-key exposure', 'Hardened individual keys'],
    interactiveId: 'exposure-simulator',
    getBlocks
  };
})();
