(() => {
  const { computed, ref } = Vue;
  const format = new Intl.NumberFormat('en-US');

  const FeeSimulator = {
    setup() {
      const recipients = ref(20);
      const inputs = ref(1);
      const fee = ref(5);
      const values = computed(() => {
        const separate = recipients.value * 141 * fee.value;
        const batch = Math.ceil(10.5 + 68 * inputs.value + 31 * (recipients.value + 1)) * fee.value;
        return {
          separate, batch,
          savings: ((separate - batch) / separate * 100).toFixed(1),
          scale: Math.max(separate, batch)
        };
      });
      function reset() {
        recipients.value = 20;
        inputs.value = 1;
        fee.value = 5;
      }
      return { recipients, inputs, fee, values, reset, format };
    },
    template: `
      <figure class="exhibit" id="fee-simulator" aria-labelledby="fee-title">
        <div class="exhibit-top"><p class="eyebrow">Recreated interactive</p><button type="button" @click="reset">Reset</button></div>
        <h3 id="fee-title">Orange Purse batch sending simulator</h3>
        <p class="exhibit-subtitle">Illustrative native SegWit transaction efficiency</p>
        <div class="sliders">
          <label><span>Recipients <output>{{ recipients }}</output></span><input v-model.number="recipients" type="range" min="1" max="100" step="1"></label>
          <label><span>Batch transaction inputs <output>{{ inputs }}</output></span><input v-model.number="inputs" type="range" min="1" max="20" step="1"></label>
          <label><span>Fee rate <output>{{ fee }} sat/vB</output></span><input v-model.number="fee" type="range" min="1" max="100" step="1"></label>
        </div>
        <div class="fee-bars" aria-live="polite">
          <div><div class="bar-label"><span>Separate transactions</span><strong>{{ format.format(values.separate) }} sats</strong></div><div class="bar-track" aria-hidden="true"><div class="bar separate" :style="{width: 100 * values.separate / values.scale + '%'}"></div></div></div>
          <div><div class="bar-label"><span>One batch transaction</span><strong>{{ format.format(values.batch) }} sats</strong></div><div class="bar-track" aria-hidden="true"><div class="bar" :style="{width: 100 * values.batch / values.scale + '%'}"></div></div></div>
          <div class="savings"><span>Estimated fee savings</span><strong>{{ values.savings }}%</strong></div>
        </div>
        <figcaption>Assumes each separate transaction uses one P2WPKH input, one recipient and one change output. Batch uses the selected number of inputs and one change output. Actual fees vary. The original prototype limits batches to 20 recipients.</figcaption>
      </figure>
    `
  };

  const EntropyChart = {
    setup() {
      const mode = ref('Initial entropy');
      const series = computed(() => [128, 160, 192, 224, 256].map(value => mode.value === 'Initial entropy' ? value : value / 2));
      return { mode, series };
    },
    template: `
      <figure class="exhibit chart" aria-label="BIP39 wallet recovery entropy comparison">
        <p class="eyebrow">Recreated chart</p>
        <h3>Wallet recovery entropy</h3>
        <div class="chart-options" role="group" aria-label="Measure">
          <button v-for="option in ['Initial entropy', 'Generic Grover search']" :key="option" type="button" :aria-pressed="mode === option" @click="mode = option">{{ option }}</button>
        </div>
        <div class="entropy-bars" aria-live="polite">
          <div v-for="(value, i) in series" :key="i"><div class="bar-label"><span>{{ 12 + 3 * i }} words</span><strong>{{ value }} bits</strong></div><div class="bar-track" aria-hidden="true"><div class="bar" :class="{separate: !i}" :style="{width: value / 2.56 + '%'}"></div></div></div>
        </div>
        <div class="chart-axis" aria-hidden="true"><span>0</span><span>64</span><span>128</span><span>192</span><span>256 bits</span></div>
        <figcaption>Assumes uniformly random entropy, no key leakage and generic Grover search. Does not measure the quantum security of Bitcoin's elliptic-curve signatures.</figcaption>
      </figure>
    `
  };

  const Roadmap = {
    props: ['groups', 'caption'],
    setup(props) {
      const checked = ref([]);
      function clear() { checked.value = []; }
      return { checked, clear, total: props.groups.reduce((sum, group) => sum + group.items.length, 0) };
    },
    template: `
      <figure class="exhibit roadmap">
        <div class="exhibit-top"><p class="eyebrow">Recreated checklist</p><button type="button" @click="clear">Reset</button></div>
        <h3>{{ caption }}</h3>
        <div class="roadmap-progress"><progress :value="checked.length" :max="total" aria-label="Checklist progress"></progress><output aria-live="polite">{{ checked.length }}{{ caption === 'Development checklist' ? ' of ' : '/' }}{{ total }}</output></div>
        <fieldset v-for="group in groups" :key="group.title">
          <legend v-if="group.title">{{ group.title }}</legend>
          <label v-for="step in group.items" :key="step"><input type="checkbox" v-model="checked" :value="step"><span>{{ step }}</span></label>
        </fieldset>
      </figure>
    `
  };

  const ComparisonChart = {
    props: ['title', 'subtitle', 'rows', 'max', 'unit', 'caption', 'legend'],
    setup() { return { format }; },
    template: `
      <figure class="exhibit chart">
        <p class="eyebrow">Recreated chart</p>
        <h3>{{ title }}</h3>
        <p v-if="subtitle" class="exhibit-subtitle">{{ subtitle }}</p>
        <div v-if="legend" class="chart-legend"><span v-for="entry in legend" :key="entry">{{ entry }}</span></div>
        <div class="entropy-bars">
          <div v-for="row in rows" :key="row[0]" class="chart-row">
            <div class="bar-label"><b>{{ row[0] }}</b></div>
            <div v-for="(value, index) in row.slice(1)" :key="index" class="quantitative-bar">
              <div class="bar-track" aria-hidden="true"><div class="bar" :class="{separate: index === 0 && legend}" :style="{width: value / max * 100 + '%'}"></div></div>
              <strong :aria-label="legend ? legend[index] + ': ' + format.format(value) + ' ' + unit : undefined">{{ format.format(value) }} {{ unit }}</strong>
            </div>
          </div>
        </div>
        <figcaption>{{ caption }}</figcaption>
      </figure>
    `
  };

  const StorageSimulator = {
    setup() {
      const people = ref(100000000);
      const blocks = ref(27);
      const days = ref(365);
      const signature = ref(3373);
      const schemes = [
        [64, 'Ed25519 — 64 bytes'],
        [3309, 'ML-DSA-65 — 3,309 bytes'],
        [3373, 'Hybrid Ed25519 + ML-DSA-65 — 3,373 bytes'],
        [7856, 'SLH-DSA-128s — 7,856 bytes']
      ];
      const count = computed(() => Math.max(0, Number(people.value) || 0) * Math.max(0, Number(blocks.value) || 0) * Math.max(0, Number(days.value) || 0));
      const classical = computed(() => count.value * 64);
      const selected = computed(() => count.value * signature.value);
      const scale = computed(() => Math.max(1, classical.value, selected.value));
      function reset() {
        people.value = 100000000;
        blocks.value = 27;
        days.value = 365;
        signature.value = 3373;
      }
      function bytes(value) {
        const units = ['B','KB','MB','GB','TB','PB','EB','ZB','YB'];
        const power = value ? Math.max(0, Math.min(units.length - 1, Math.floor(Math.log10(value) / 3))) : 0;
        return (value / 1000 ** power).toLocaleString('en-US', { maximumFractionDigits: 2 }) + ' ' + units[power];
      }
      return { people, blocks, days, signature, schemes, count, classical, selected, scale, reset, bytes, format };
    },
    template: `
      <figure class="exhibit" id="storage-simulator">
        <div class="exhibit-top"><p class="eyebrow">Recreated interactive</p><button type="button" @click="reset">Reset</button></div>
        <h3>Value Block signature storage simulator</h3>
        <p class="exhibit-subtitle">Explore the potential storage requirements for a global Value Block system.</p>
        <div class="sliders storage-fields">
          <label>Number of participating humans <input v-model.number="people" type="number" min="0" step="1"></label>
          <label>Blocks per person per day <input v-model.number="blocks" type="number" min="0" step="1"></label>
          <label>Number of days <input v-model.number="days" type="number" min="0" step="1"></label>
        </div>
        <fieldset class="schemes"><legend>Signature scheme</legend>
          <label v-for="[size, label] in schemes" :key="size"><input type="radio" v-model="signature" :value="size" name="storage-signature"> {{ label }}</label>
        </fieldset>
        <div class="fee-bars" aria-live="polite">
          <div class="storage-totals">
            <div><span>Total Value Blocks</span><strong>{{ format.format(count) }}</strong></div>
            <div><span>Total signature storage</span><strong>{{ bytes(selected) }}</strong></div>
          </div>
          <div><div class="bar-label"><span>Classical signature storage</span><strong>{{ bytes(classical) }}</strong></div><div class="bar-track" aria-hidden="true"><div class="bar separate" :style="{width: 100 * classical / scale + '%'}"></div></div></div>
          <div><div class="bar-label"><span>Selected signature storage</span><strong>{{ bytes(selected) }}</strong></div><div class="bar-track" aria-hidden="true"><div class="bar" :style="{width: 100 * selected / scale + '%'}"></div></div></div>
        </div>
        <figcaption>Signature data alone, using decimal storage units. Excludes records, keys, replication, indexing and network overhead. The default uses your 27-Value-Block daily cap as a maximum-participation scenario.</figcaption>
      </figure>
    `
  };

  const charts = {
    11: {
      title: 'Idealized brute-force security against quantum search',
      rows: [['128-bit key', 128, 64], ['256-bit key / hash', 256, 128], ['384-bit hash', 384, 192], ['512-bit hash', 512, 256]],
      legend: ['Classical security', 'Quantum search security'],
      max: 512, unit: 'bits',
      caption: 'Generic key-search or full-length hash preimage estimates, not practical attack costs or collision-security estimates. Real quantum attacks require substantial additional resources.'
    },
    42: {
      title: 'Digital signature sizes',
      subtitle: 'Bytes per signature, selected parameter sets',
      rows: [['Ed25519 / Schnorr', 64], ['SHRINCS (draft stateful)', 548], ['ML-DSA-65', 3309], ['SHRINCS (draft fallback)', 5777], ['SLH-DSA-128s', 7856]],
      max: 7856, unit: 'B',
      caption: 'Signature bytes only; public keys and other transaction data are excluded. Security assumptions, parameters and state-management requirements differ.'
    }
  };

  const widgets = {
    0: { 11: 'comparison-chart', 42: 'comparison-chart', 118: 'storage-simulator' },
    2: { 26: 'roadmap-checklist' },
    4: { 24: 'entropy-chart', 107: 'roadmap-checklist' },
    5: { 50: 'fee-simulator', 68: 'roadmap-checklist' }
  };
  const panels = {
    0: {
      9: 'pair', 38: 'stack', 58: 'stack', 67: 'stack', 73: 'stack',
      95: 'architecture', 125: 'stack', 137: 'stack', 143: 'numbered-steps', 152: 'status-map'
    },
    2: { 4: 'stack', 11: 'triplet', 19: 'stack', 32: 'properties' },
    4: { 42: 'architecture', 58: 'stack', 66: 'properties', 78: 'architecture', 87: 'properties', 111: 'writing', 114: 'architecture' },
    5: { 17: 'architecture', 32: 'pair', 40: 'stack', 56: 'properties', 64: 'architecture' }
  };

  function readChecklist(html) {
    const template = document.createElement('template');
    template.innerHTML = html;
    const title = template.content.querySelector('h1,h2,h3,h4').textContent;
    const groups = [];
    let group = { title: '', items: [] };
    const layout = template.content.querySelector('div');
    for (const node of layout.querySelectorAll('label, p, h4')) {
      const text = node.textContent.trim();
      if (!text) continue;
      if (node.matches('label')) {
        group.items.push(text);
      } else {
        if (group.items.length) {
          groups.push(group);
          group = { title: '', items: [] };
        }
        group.title += (group.title ? ' — ' : '') + text;
      }
    }
    if (group.items.length) groups.push(group);
    if (!groups.length) throw new Error('Incomplete source checklist: ' + title);
    return { caption: title, groups };
  }

  function getBlocks(turn, chapter, render, fromSource) {
    if (!turn.rendered) return [{ html: render(turn.response) }];
    return fromSource(turn.rendered, (html, index) => {
      if (chapter === 4 && index === 26) {
        const originalList = turn.response.split('\n\n').find(block => block.includes('264 encoded bits in total.'));
        return [{ html: render(originalList) }];
      }
      const widget = widgets[chapter]?.[index];
      if (widget === 'comparison-chart') return [{ widget, props: charts[index] }];
      if (widget === 'roadmap-checklist') return [{ widget, props: readChecklist(html) }];
      if (widget) return [{ widget }];
      const panel = panels[chapter]?.[index];
      const safe = DOMPurify.sanitize(html, { FORBID_TAGS: ['button', 'input'] });
      return safe ? [{ html: safe, panel }] : [];
    });
  }

  window.publicationExhibits = {
    components: {
      'fee-simulator': FeeSimulator, 'entropy-chart': EntropyChart, 'roadmap-checklist': Roadmap,
      'comparison-chart': ComparisonChart, 'storage-simulator': StorageSimulator
    },
    turnLabels: ['Bitcoin and the quantum threat', 'Quantum readiness', 'The go-to plan', 'Orange Frame', 'Orange Bitcoin SDK', 'The original Orange Purse'],
    ids: ['bitcoin-and-quantum', 'quantum-readiness', 'go-to-plan', 'orange-frame', 'orange-bitcoin-sdk', 'original-orange-purse'],
    getBlocks,
    interactiveId: 'fee-simulator'
  };
})();
