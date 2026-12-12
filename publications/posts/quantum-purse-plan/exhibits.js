(() => {
  const { checklists, notes, keyLifecycle, journey } = window.quantumPurseExhibitData;
  const signatures = {
    'Bitcoin Schnorr': [32, 64],
    'Falcon-512 padded': [897, 666],
    'ML-DSA-44': [1312, 2420],
    'ML-DSA-65': [1952, 3309],
    'ML-DSA-87': [2592, 4627],
    'SLH-DSA-128s': [32, 7856],
    'SLH-DSA-128f': [32, 17088]
  };
  const aggregateSignatures = {
    'SHRINCS optimized': 548,
    'ML-DSA-44': 2420,
    'ML-DSA-65': 3309,
    'ML-DSA-87': 4627,
    'SHRINCS fallback': 5777,
    'SLH-DSA-128s': 7856
  };
  const integer = new Intl.NumberFormat('en-US');
  const formatBytes = value => {
    if (value >= 1048576) return (value / 1048576).toFixed(2) + ' MiB';
    if (value >= 1024) return (value / 1024).toFixed(1) + ' KiB';
    return integer.format(value) + ' B';
  };

  const checklist = {
    props: ['index'],
    setup({ index }) {
      const stage = checklists[index];
      const checked = Vue.ref([]);
      const percent = Vue.computed(() => Math.round(100 * checked.value.length / stage.items.length));
      return { stage, checked, percent };
    },
    template: `
      <section class="exhibit purse-chat-widget">
        <div class="purse-chat-result-head">
          <h3>{{ stage.heading }}</h3>
          <span v-if="stage.context">{{ stage.context }}</span>
        </div>
        <p v-if="stage.title"><strong>{{ stage.title }}</strong></p>
        <p v-if="stage.intro">{{ stage.intro }}</p>
        <div class="purse-chat-progress">
          <output>{{ stage.detail ? checked.length + '/' + stage.items.length : checked.length + ' of ' + stage.items.length + ' milestones' }}</output>
          <output v-if="!stage.detail">{{ percent }}%</output>
        </div>
        <progress :value="checked.length" :max="stage.items.length" :aria-label="stage.heading"></progress>
        <div class="purse-chat-checks">
          <label v-for="(item, i) in stage.items" :key="item">
            <input type="checkbox" :value="item" v-model="checked">
            <span><strong v-if="stage.detail">{{ item }} · {{ stage.detail[i][0] }}</strong><template v-else>{{ item }}</template>
              <small v-if="stage.detail">{{ stage.detail[i][1] }}</small>
            </span>
          </label>
        </div>
        <p v-for="note in stage.notes" :key="note" class="purse-chat-note">{{ note }}</p>
      </section>`
  };

  const dataModel = {
    props: ['kind'],
    setup({ kind }) {
      const aggregate = kind === 'aggregate';
      const algorithm = Vue.ref('ML-DSA-65');
      const count = Vue.ref(aggregate ? 500 : 1);
      const feeRate = Vue.ref(5);
      const required = Vue.ref(2);
      const proof = Vue.ref(64);
      const overhead = Vue.ref(40);
      const options = Object.keys(aggregate ? aggregateSignatures : signatures);
      const results = Vue.computed(() => {
        if (aggregate) {
          const size = aggregateSignatures[algorithm.value];
          const direct = size * count.value;
          const shared = proof.value * 1024 + overhead.value * count.value;
          const breakEven = size > overhead.value ? Math.floor(proof.value * 1024 / (size - overhead.value)) + 1 : '—';
          return [
            ['QWit Direct', formatBytes(direct)], ['QWit Aggregate', formatBytes(shared)],
            ['Authorization data saved', (100 * (1 - shared / direct)).toFixed(1) + '%'],
            ['Break-even signatures', breakEven]
          ];
        }
        const [key, signature] = signatures[algorithm.value];
        const payload = (key + signature) * count.value * required.value;
        return [
          ['Public key', integer.format(key) + ' B'], ['Signature', integer.format(signature) + ' B'],
          ['Total cryptographic payload', integer.format(payload) + ' B'],
          ['Payload vs Schnorr', ((key + signature) / 96).toFixed(1) + '×']
        ];
      });
      const relativeBars = Vue.computed(() => {
        if (!aggregate) return [];
        const direct = aggregateSignatures[algorithm.value] * count.value;
        const shared = proof.value * 1024 + overhead.value * count.value;
        return [direct, shared].map(value => 100 * value / Math.max(direct, shared));
      });
      const fee = Vue.computed(() => {
        const payload = signatures[algorithm.value]?.reduce((key, signature) => key + signature);
        return integer.format(Math.ceil(payload * count.value * required.value / 4) * feeRate.value);
      });
      return { aggregate, algorithm, count, feeRate, required, proof, overhead, options, results, relativeBars, fee, notes };
    },
    template: `
      <section class="exhibit purse-chat-widget" :id="aggregate ? 'qwit-data-model' : 'transaction-data-lab'">
        <h3>{{ aggregate ? 'Interactive QWit data model' : 'Quantum transaction data laboratory' }}</h3>
        <p class="exhibit-subtitle">{{ aggregate ? 'Hypothetical proof sizes — not measured Orange Node results' : 'Illustrative witness payload model' }}</p>
        <label class="purse-chat-field"><span>{{ aggregate ? 'PQ signature algorithm' : 'Signature algorithm' }}</span>
          <select v-model="algorithm"><option v-for="option in options" :key="option">{{ option }}</option></select>
        </label>
        <fieldset v-if="!aggregate" class="purse-chat-options">
          <legend>Required signatures per input</legend>
          <label v-for="number in [1, 2, 3]" :key="number"><input type="radio" name="purse-signatures" :value="number" v-model="required"> {{ number }}</label>
        </fieldset>
        <label class="purse-chat-field">
          <span>{{ aggregate ? 'Signature authorizations' : 'Transaction inputs' }} <output>{{ count }}</output></span>
          <input type="range" min="1" :max="aggregate ? 2000 : 20" v-model.number="count">
        </label>
        <fieldset v-if="aggregate" class="purse-chat-options">
          <legend>Assumed aggregate proof size</legend>
          <label v-for="size in [16, 32, 64, 128, 256]" :key="size"><input type="radio" name="purse-proof" :value="size" v-model="proof"> {{ size }} KiB</label>
        </fieldset>
        <label v-if="aggregate" class="purse-chat-field"><span>Extra bytes per authorization <output>{{ overhead }} B</output></span>
          <input type="range" min="0" max="128" v-model.number="overhead">
        </label>
        <label v-else class="purse-chat-field"><span>Fee rate <output>{{ feeRate }} sat/vB</output></span>
          <input type="range" min="1" max="100" v-model.number="feeRate">
        </label>
        <dl class="purse-chat-metrics" aria-live="polite">
          <div v-for="[label, result] in results" :key="label"><dt>{{ label }}</dt><dd>{{ result }}</dd></div>
        </dl>
        <div v-if="aggregate" class="purse-chat-bars">
          <div v-for="(label, i) in ['Direct payload', 'Aggregate payload']" :key="label">
            <div class="bar-label"><span>{{ label }}</span><strong>{{ results[i][1] }}</strong></div>
            <div class="bar-track" aria-hidden="true"><div class="bar" :class="{ separate: i === 0 }" :style="{ width: relativeBars[i] + '%' }"></div></div>
          </div>
        </div>
        <div v-else class="purse-chat-fee">
          <span>Estimated fee attributable to this payload, assuming current SegWit witness weighting</span>
          <strong>{{ fee }} sats</strong>
        </div>
        <p class="purse-chat-note">{{ notes[aggregate ? 1 : 0] }}</p>
      </section>`
  };

  const timeline = {
    props: ['kind'],
    setup({ kind }) {
      return { steps: kind === 'keys' ? keyLifecycle : journey.slice(0, -1) };
    },
    template: `
      <ol class="purse-timeline" role="list">
        <li v-for="(step, index) in steps" :key="step.title">
          <span class="purse-timeline-marker" :class="{ 'is-validation': step.context === 'Orange Node' }" aria-hidden="true">{{ index + 1 }}</span>
          <div><strong>{{ step.title }}</strong><p>{{ step.description }}</p></div>
        </li>
      </ol>`
  };

  const transactionJourney = {
    setup() {
      const current = Vue.ref(0);
      const step = Vue.computed(() => journey[current.value]);
      function jump(index) {
        current.value = Math.min(Math.max(index, 0), journey.length - 1);
      }
      return { journey, current, step, jump };
    },
    template: `
      <section class="exhibit purse-chat-widget purse-journey" aria-label="QWit transaction journey">
        <div class="purse-chat-result-head">
          <span>Step {{ current + 1 }} of {{ journey.length }}</span>
          <span>{{ step.context }}</span>
        </div>
        <div class="purse-chat-flow-track" role="group" aria-label="Jump to a step">
          <button v-for="(item, index) in journey" :key="item.title" type="button"
            :aria-label="'Step ' + (index + 1) + ' · ' + item.title"
            :aria-current="current === index ? 'step' : null"
            :class="{ 'is-past': index < current }" @click="jump(index)">{{ index + 1 }}</button>
        </div>
        <div class="purse-journey-copy" aria-live="polite" aria-atomic="true">
          <h3>{{ step.title }}</h3>
          <p>{{ step.description }}</p>
        </div>
        <div class="purse-journey-controls">
          <button type="button" :disabled="current === 0" @click="jump(current - 1)">Previous</button>
          <button type="button" :disabled="current === journey.length - 1" @click="jump(current + 1)">Next</button>
        </div>
      </section>`
  };

  const replacements = {
    '0.86': ['purse-chat-checklist', { index: 0 }],
    '0.87': ['purse-chat-checklist', { index: 1 }],
    '0.88': ['purse-chat-checklist', { index: 2 }],
    '0.89': ['purse-chat-checklist', { index: 3 }],
    '0.97': ['purse-chat-timeline', { kind: 'keys' }],
    '0.119': ['purse-chat-model', { kind: 'transaction' }],
    '1.79': ['purse-chat-timeline', { kind: 'block' }],
    '1.115': ['purse-chat-model', { kind: 'aggregate' }],
    '1.157': ['purse-chat-journey', {}],
    '1.180': ['purse-chat-checklist', { index: 4 }]
  };
  window.publicationExhibits = {
    ids: ['orange-purse-roadmap', 'orange-node-qwit'],
    turnLabels: ['Open-source Orange Purse plan', 'Orange Node and QWit'],
    components: {
      'purse-chat-checklist': checklist,
      'purse-chat-model': dataModel,
      'purse-chat-timeline': timeline,
      'purse-chat-journey': transactionJourney
    },
    getBlocks(turn, chapter, _render, fromSource) {
      return fromSource(turn.rendered, (fragment, index) => {
        const replacement = replacements[chapter + '.' + index];
        if (replacement) {
          const [widget, props] = replacement;
          return { widget, props };
        }
        return fragment ? { html: DOMPurify.sanitize(fragment) } : [];
      });
    }
  };
})();
