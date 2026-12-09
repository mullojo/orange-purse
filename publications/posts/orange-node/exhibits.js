(() => {
  const { register, checks } = window.orangeNodeExhibitData;
  const count = new Intl.NumberFormat('en-US');
  const signed = (n, digits, unit) => (n > 0 ? '+' : '') + n.toFixed(digits) + unit;
  const slider = (key, label, min, max, initial, step = 1, unit = '') => ({ key, label, min, max, initial, step, unit });
  const choice = (key, label, values, initial, unit) => ({ key, label, values, initial, unit });
  const proofBudgets = [500, 250, 140, 100, 50];
  const blocksPerDay = 144;
  const baselineTB = .78868;
  const yearlyTB = .08366;
  const annualDeltaTB = ({ inputs, proof, commitment }) =>
    (proof * 1000 + inputs * (commitment - 64)) * blocksPerDay * 365 / 1e12;
  const projection = inputs => {
    const baseline = baselineTB + yearlyTB * 20;
    const quantum = baseline + annualDeltaTB(inputs) * 20;
    const min = Math.min(baselineTB, quantum) * .9;
    const max = Math.max(baselineTB, baseline, quantum) * 1.03;
    const y = value => 142 - (value - min) / (max - min) * 125;
    return { start: y(baselineTB), baseline: y(baseline), quantum: y(quantum) };
  };
  const models = {
    aggregation: {
      id: 'aggregation-model', title: 'Quantum blockchain data calculator', intro: 'Illustrative aggregation model',
      fields: [
        slider('inputs', 'PQ-authorized inputs', 100, 10000, 6500, 100),
        choice('proof', 'Hypothetical aggregate proof size', [100, 250, 500], 100, ' kB')
      ],
      calculate({ inputs, proof }) {
        const native = inputs * 5261;
        const compressed = inputs * 32 + proof * 1000;
        return [
          ['Individual PQ signatures + public keys', (native / 1e6).toFixed(3) + ' MB'],
          ['32-byte commitments + aggregate proof', (compressed / 1e6).toFixed(3) + ' MB'],
          ['Estimated authorization data reduction', (100 * (1 - compressed / native)).toFixed(2) + '%']
        ];
      },
      note: 'Illustrative raw bytes, excluding ordinary transaction data, serialization and block weight accounting. Proof sizes are hypothetical, not measured performance guarantees.'
    },
    evolution: {
      id: 'evolution-model', title: 'Bitcoin quantum evolution simulator',
      fields: [
        slider('inputs', 'Authorized inputs per block', 500, 6500, 2000, 100),
        slider('proof', 'Aggregate proof size', 25, 1000, 100, 5, ' kB'),
        choice('commitment', 'Additional commitment per input', [0, 32, 64], 64, ' bytes')
      ],
      calculate({ inputs, proof, commitment }) {
        const normal = inputs * 64;
        const upgraded = proof * 1000 + inputs * commitment;
        const annual = annualDeltaTB({ inputs, proof, commitment });
        const baseline2046 = baselineTB + yearlyTB * 20;
        return [
          ['Current authorization data', count.format(normal / 1000) + ' kB'],
          ['PQ authorization data', count.format(upgraded / 1000) + ' kB'],
          ['Annual growth difference', signed(annual * 1000, 2, ' GB')],
          ['Authorization size change', signed(100 * (upgraded / normal - 1), 1, '%')],
          ['2046 normal evolution', baseline2046.toFixed(3) + ' TB'],
          ['2046 quantum architecture', (baseline2046 + annual * 20).toFixed(3) + ' TB']
        ];
      },
      projection,
      note: 'Fixed-workload scenario. Assumes one proof per block, otherwise unchanged data growth and no additional migration overhead. Proof sizes are research targets, not demonstrated production performance.'
    },
    breakEven: {
      id: 'break-even-model', title: 'QWit break-even analysis',
      fields: [
        slider('inputs', 'Inputs per block', 500, 10000, 2000, 100),
        choice('commitment', 'Additional commitment per input', [0, 32], 0, ' B')
      ],
      calculate({ inputs, commitment }) {
        return [
          ['Current Schnorr authorization baseline', count.format(inputs * 64 / 1000) + ' kB'],
          ['Maximum aggregate proof size to break even', count.format(inputs * (64 - commitment) / 1000) + ' kB']
        ];
      },
      table({ inputs, commitment }) {
        return proofBudgets.map(proof => {
          const perInput = proof * 1000 / inputs + commitment;
          return [proof + ' kB', perInput.toFixed(1) + ' B', signed(100 * (perInput / 64 - 1), 1, '%')];
        });
      }
    },
    migration: {
      id: 'migration-model', title: 'Bitcoin migration capacity simulator',
      fields: [
        slider('utxos', 'UTXOs requiring migration', 10, 200, 100, 1, ' million'),
        slider('inputs', 'Migration inputs per block at full capacity', 500, 10000, 4000, 100),
        slider('allocation', 'Block capacity allocated to migration', 5, 100, 50, 1, '%')
      ],
      calculate({ utxos, inputs, allocation }) {
        const perDay = inputs * allocation / 100 * blocksPerDay;
        const days = utxos * 1e6 / perDay;
        return [
          ['Migration inputs per day', count.format(perDay)],
          ['Estimated migration time', count.format(Math.round(days)) + ' days'],
          ['Estimated years', (days / 365).toFixed(2) + ' years']
        ];
      },
      note: 'Illustrative throughput model. Actual migration capacity depends on transaction structure, witness sizes, block weight, fee competition, consolidation and subsequent spending requirements.'
    }
  };

  const calculator = {
    props: ['kind'],
    setup(props) {
      const model = models[props.kind];
      const inputs = Vue.reactive(Object.fromEntries(model.fields.map(field => [field.key, field.initial])));
      const results = Vue.computed(() => model.calculate(inputs));
      const rows = Vue.computed(() => model.table?.(inputs));
      const chart = Vue.computed(() => model.projection?.(inputs));
      return { model, inputs, results, rows, chart, count };
    },
    template: `
      <section :id="model.id" class="exhibit node-exhibit">
        <h3>{{ model.title }}</h3><p v-if="model.intro" class="node-note">{{ model.intro }}</p>
        <div v-for="field in model.fields" :key="field.key" class="node-control">
          <fieldset v-if="field.values">
            <legend>{{ field.label }}</legend>
            <div class="node-choices">
              <label v-for="value in field.values" :key="value"><input type="radio" :name="model.id + '-' + field.key" :value="value" v-model="inputs[field.key]">{{ value }}{{ field.unit }}</label>
            </div>
          </fieldset>
          <label v-else class="node-slider">
            <span>{{ field.label }} <output>{{ count.format(inputs[field.key]) }}{{ field.unit }}</output></span>
            <input type="range" :aria-label="field.label" :aria-valuetext="count.format(inputs[field.key]) + field.unit"
              :min="field.min" :max="field.max" :step="field.step" v-model.number="inputs[field.key]">
          </label>
        </div>
        <dl class="node-results" aria-live="polite">
          <div v-for="[label, value] in results" :key="label"><dt>{{ label }}</dt><dd>{{ value }}</dd></div>
        </dl>
        <figure v-if="chart" class="node-projection">
          <figcaption>Projected 2046 blockchain</figcaption>
          <svg viewBox="0 0 440 178" aria-hidden="true">
            <path d="M24 12V148H416" fill="none" stroke="#d6c9c1"/>
            <line x1="24" :y1="chart.start" x2="416" :y2="chart.baseline" stroke="#475569" stroke-width="3" stroke-dasharray="6 5"/>
            <line x1="24" :y1="chart.start" x2="416" :y2="chart.quantum" stroke="#b73c14" stroke-width="3"/>
            <text x="24" y="170">2026</text><text x="416" y="170" text-anchor="end">2046</text>
          </svg>
          <div class="node-projection-key"><span>Normal Bitcoin</span><span>Quantum Bitcoin</span></div>
        </figure>
        <div v-if="rows" class="table-scroll"><table>
          <thead><tr><th scope="col">Proof size</th><th scope="col">Bytes/input</th><th scope="col">vs. Bitcoin</th></tr></thead>
          <tbody><tr v-for="[proof, bytes, difference] in rows" :key="proof"><th scope="row">{{ proof }}</th><td>{{ bytes }}</td><td>{{ difference }}</td></tr></tbody>
        </table></div>
        <p v-if="model.note" class="node-note">{{ model.note }}</p>
      </section>`
  };

  const decisions = {
    components: {
      title: 'Bitcoin architecture decision engine',
      intro: 'Adjust the importance of each design objective.',
      criteria: ['Blockchain size', 'Privacy', 'Engineering quality', 'Node accessibility', 'Decentralization', 'Cryptographic agility', 'Quantum security', 'Implementation readiness'],
      choices: {
        Balanced: [20, 15, 15, 10, 10, 10, 15, 5],
        'Data efficiency': [50, 5, 10, 10, 5, 5, 10, 5],
        Privacy: [10, 50, 10, 5, 5, 5, 10, 5],
        Engineering: [10, 5, 30, 10, 10, 5, 5, 25],
        Decentralization: [5, 5, 5, 25, 45, 5, 5, 5],
        'Quantum safety': [10, 5, 10, 5, 5, 10, 50, 5]
      },
      rows: [
        ['Aggregation', [-1, 1, 0, 1, 0, 2, 2, -2]],
        ['QWit', [-1, 1, 1, 1, 0, 2, 2, -2]],
        ['Owner ZK', [-1, 2, 0, 0, 0, 2, 2, -2]],
        ['Merkle trees', [-2, 1, 1, 0, 0, 1, 2, -1]],
        ['Recursive', [0, 0, 0, 2, 1, 0, 0, -2]],
        ['Utreexo', [0, 0, 1, 2, 1, 0, 0, -1]],
        ['Archives', [0, 0, 1, 0, 1, 1, 0, 0]]
      ],
      note: '50 = current Bitcoin baseline. Scores above 50 indicate a net modeled improvement under the selected priorities. These are relative design scores, not security probabilities.'
    },
    strategies: {
      id: 'architecture-selection-engine',
      title: 'Architecture selection engine',
      criteria: ['Security', 'Feasibility', 'Data efficiency', 'Engineering', 'Privacy', 'Decentralization', 'Agility'],
      choices: {
        Balanced: [25, 20, 15, 15, 10, 10, 5],
        'Build first': [30, 40, 5, 15, 0, 5, 5],
        'Long-term optimal': [25, 5, 25, 10, 15, 10, 10]
      },
      rows: [
        ['Native SHRINCS', [9, 9, 5, 9, 6, 9, 7]],
        ['SHRINCS + QWit', [8, 8, 8, 9, 8, 9, 9]],
        ['SHRINCS + QWit + STARK', [8, 7, 10, 9, 8, 8, 10]],
        ['QWit + owner ZK', [8, 6, 10, 8, 10, 9, 10]],
        ['Full QWit + Utreexo + recursion', [8, 5, 10, 9, 10, 9, 10]]
      ],
      note: 'Adjust priorities to explore immediate implementation versus long-term architecture. Unresolved cryptographic security requirements remain mandatory gates, regardless of scores.'
    }
  };

  const decisionEngine = {
    props: ['kind'],
    setup(props) {
      const model = decisions[props.kind];
      const compareComponents = props.kind === 'components';
      const weights = Vue.ref([...model.choices.Balanced]);
      const optimized = Vue.ref(false);
      const setPreset = preset => { weights.value = [...model.choices[preset]]; };
      const activePreset = Vue.computed(() => Object.keys(model.choices).find(label =>
        model.choices[label].every((weight, index) => weight === weights.value[index])
      ));
      const ranking = Vue.computed(() => {
        const total = weights.value.reduce((sum, w) => sum + w, 0);
        return model.rows.map(([name, scores], index) => {
          const sum = scores.reduce((result, score, i) => result + weights.value[i] *
            (optimized.value && index < 3 && i === 0 ? 1 : score), 0);
          const average = total ? sum / total : 0;
          return [name, compareComponents ? 50 + average * 25 : average];
        }).sort((a, b) => b[1] - a[1]);
      });
      return { model, weights, optimized, setPreset, activePreset, ranking, compareComponents };
    },
    template: `
      <section :id="model.id" class="exhibit node-exhibit node-decision-engine">
        <h3>{{ model.title }}</h3><p v-if="model.intro">{{ model.intro }}</p>
        <div class="node-choices" role="group" aria-label="Priority presets">
          <button v-for="(_, label) in model.choices" :key="label" type="button" :aria-pressed="activePreset === label" @click="setPreset(label)">{{ label }}</button>
        </div>
        <div class="node-weights">
          <label v-for="(label, i) in model.criteria" :key="label" class="node-slider">
            <span>{{ label }} <output>{{ weights[i] }}%</output></span>
            <input type="range" min="0" max="50" :aria-label="label" :aria-valuetext="weights[i] + '%'" v-model.number="weights[i]">
          </label>
        </div>
        <template v-if="compareComponents">
          <label class="node-check"><input type="checkbox" v-model="optimized">Assume optimized aggregate proofs smaller than current signatures</label>
          <p class="node-note">When enabled, aggregation, QWit and aggregated owner ZK receive a positive blockchain-size score.</p>
        </template>
        <h4>Ranked architectures</h4>
        <ol class="node-ranking" aria-live="polite">
          <li v-for="[name, score] in ranking" :key="name">
            <div><span>{{ name }}</span><strong>{{ score.toFixed(compareComponents ? 1 : 2) }}</strong></div>
          </li>
        </ol>
        <p class="node-note">{{ model.note }}</p>
      </section>`
  };

  const coverage = {
    setup() {
      const filters = ['All', 'Established', 'Research', 'Proposed'];
      const selected = Vue.ref('All');
      const rows = Vue.computed(() => register.filter(([, state]) => selected.value === 'All' || state === selected.value));
      return { filters, selected, rows };
    },
    template: `
      <section class="exhibit node-exhibit">
        <h3>QWit · engineering coverage register</h3>
        <dl class="node-results">
          <div><dt>Established foundation</dt><dd>3</dd></div>
          <div><dt>Working research</dt><dd>12</dd></div>
          <div><dt>Proposed design</dt><dd>20</dd></div>
        </dl>
        <div class="node-choices" role="group" aria-label="Filter engineering domains">
          <button v-for="filter in filters" :key="filter" type="button" :aria-pressed="selected === filter" @click="selected = filter">{{ filter }}</button>
        </div>
        <div class="table-scroll"><table>
          <thead><tr><th scope="col">System domain</th><th scope="col">Foundation</th><th scope="col">Priority</th></tr></thead>
          <tbody><tr v-for="[domain, status, score] in rows" :key="domain"><th scope="row">{{ domain }}</th><td>{{ status }}</td><td>{{ score }}</td></tr></tbody>
        </table></div>
        <p class="node-note">Coverage of 35 identified engineering domains. Foundation status describes underlying technology and research, not completion of the integrated QWit implementation.</p>
      </section>`
  };

  const checklist = {
    setup() {
      const checked = Vue.ref([]);
      return { checked, checks };
    },
    template: `
      <section class="exhibit node-exhibit">
        <h3>Bitcoin Q4 acceptance checklist</h3>
        <output aria-live="polite">{{ checked.length }}/{{ checks.length }} · {{ Math.round(100 * checked.length / checks.length) }}% verified</output>
        <progress :value="checked.length" :max="checks.length" aria-label="Q4 checklist progress"></progress>
        <label v-for="item in checks" :key="item" class="node-check"><input type="checkbox" :value="item" v-model="checked">{{ item }}</label>
        <p class="node-note">Interactive research checklist. Mark only independently verified requirements. No completion is assumed for this conceptual specification.</p>
      </section>`
  };

  const replacements = {
    '0.98': ['node-calculator', 'aggregation'],
    '2.24': ['node-calculator', 'evolution'],
    '2.45': ['node-decision-engine', 'components'],
    '3.78': ['node-calculator', 'breakEven'],
    '3.156': ['node-decision-engine', 'strategies'],
    '5.93': ['node-calculator', 'migration'],
    '5.217': ['node-coverage'],
    '5.224': ['node-checklist']
  };
  window.publicationExhibits = {
    components: { 'node-calculator': calculator, 'node-decision-engine': decisionEngine, 'node-coverage': coverage, 'node-checklist': checklist },
    ids: ['quantum-layer', 'architecture-matrix', 'bitcoin-growth', 'qwit-reference', 'system-design-request', 'system-design', 'orange-ecosystem'],
    turnLabels: ['Bitcoin’s quantum layer', 'Data, privacy, and engineering trade-offs', 'Bitcoin growth and decision models', 'QWit and the Rust reference architecture', 'System design request', 'Security, migration, and assurance', 'Naming Orange Node and the Orange ecosystem'],
    getBlocks(turn, chapter, _render, fromSource) {
      return fromSource(turn.rendered, (fragment, index) => {
        const replacement = replacements[chapter + '.' + index];
        if (replacement) {
          const [widget, kind] = replacement;
          return { widget, props: kind ? { kind } : {} };
        }
        return fragment ? { html: DOMPurify.sanitize(fragment) } : [];
      });
    }
  };
})();
