(() => {
  const number = new Intl.NumberFormat('en-US');
  const algorithms = [
    ['ML-DSA-44', 2420],
    ['ML-DSA-65', 3309],
    ['ML-DSA-87', 4627],
    ['ML-DSA-65 + Ed25519', 3373]
  ];

  const storageCalculator = {
    setup() {
      const signatureSize = Vue.ref(3309);
      const signatures = Vue.ref(3);
      const dailyTransactions = Vue.ref(100000);
      const metrics = Vue.computed(() => {
        const bytes = signatureSize.value * signatures.value;
        const dailyBytes = bytes * dailyTransactions.value;
        return [
          ['Per transaction', (bytes / 1e3).toFixed(2) + ' KB'],
          ['Daily signature data', (dailyBytes / 1e9).toFixed(3) + ' GB'],
          ['Average transaction rate', (dailyTransactions.value / 86400).toFixed(2) + ' TPS'],
          ['Annual signature data', (dailyBytes * 365 / 1e12).toFixed(3) + ' TB']
        ];
      });
      return { algorithms, signatureSize, signatures, dailyTransactions, metrics, number };
    },
    template: `
      <figure id="signature-storage" class="exhibit pqc-storage">
        <h3>Orange Grid signature storage calculator</h3>
        <p class="exhibit-subtitle">Explore the raw signature overhead of the proposed payment protocol.</p>
        <div class="pqc-select">
          <label for="signing-algorithm">Signing algorithm</label>
          <select id="signing-algorithm" v-model.number="signatureSize">
            <option v-for="[name, bytes] in algorithms" :key="bytes" :value="bytes">{{ name }} · {{ number.format(bytes) }} bytes</option>
          </select>
        </div>
        <fieldset class="pqc-count">
          <legend>Signatures per transaction</legend>
          <div class="chart-options funding-options">
            <label v-for="count in [1, 2, 3, 6]" :key="count">
              <input type="radio" name="signature-count" :value="count" v-model.number="signatures">
              <span>{{ count }}</span>
            </label>
          </div>
        </fieldset>
        <div class="sliders pqc-slider">
          <label for="daily-transactions">
            <span>Daily transactions <output for="daily-transactions">{{ number.format(dailyTransactions) }}</output></span>
            <input id="daily-transactions" type="range" v-model.number="dailyTransactions" min="1000" max="1000000" step="1000" :aria-valuetext="number.format(dailyTransactions)">
          </label>
        </div>
        <dl class="resilience-stats" aria-live="polite">
          <div v-for="[label, value] in metrics" :key="label">
            <dt>{{ label }}</dt>
            <dd>{{ value }}</dd>
          </div>
        </dl>
        <figcaption>Decimal storage units. Excludes public keys, transaction payloads, proofs, indexing, networking and replication.</figcaption>
      </figure>`
  };

  const signatureSizes = {
    setup() {
      const sizes = [
        ['Schnorr / Bitcoin today', 64],
        ['SHRINCS compact path', 580],
        ...algorithms.slice(0, 3),
        ['SLH-DSA-128s', 7856],
        ['SLH-DSA-192s', 16224],
        ['SLH-DSA-256s', 29792]
      ];
      return { sizes, number };
    },
    template: `
      <figure id="signature-sizes" class="exhibit pqc-sizes">
        <h3>Signature sizes compared</h3>
        <p class="exhibit-subtitle">Raw signature bytes, excluding public keys, proofs and transaction overhead.</p>
        <ul class="pqc-size-list fee-bars" role="list">
          <li v-for="[label, bytes] in sizes" :key="label">
            <div class="bar-label"><span>{{ label }}</span><strong>{{ number.format(bytes) }} B</strong></div>
            <div class="bar-track" aria-hidden="true"><div class="bar" :style="{ width: (bytes / sizes.at(-1)[1] * 100) + '%' }"></div></div>
          </li>
        </ul>
        <figcaption>SHRINCS's compact signature size is a research configuration with state-management requirements. These schemes have different security assumptions and are not equivalent security comparisons.</figcaption>
      </figure>`
  };

  const anchors = {
    6: 'draft-article',
    8: 'technical-deep-dive',
    51: 'new-web-profile',
    83: 'bitcoin-upgrades'
  };
  const panels = {
    6: 'writing',
    11: 'pqc-families',
    51: 'pqc-profile',
    89: 'numbered-steps',
    109: 'pqc-tool',
    111: 'pqc-tool',
    113: 'pqc-tool',
    115: 'pqc-tool',
    117: 'pqc-tool',
    119: 'pqc-tool',
    128: 'pqc-phases',
    140: 'pqc-mega-frame'
  };

  window.publicationExhibits = {
    components: {
      'storage-calculator': storageCalculator,
      'signature-sizes': signatureSizes
    },
    ids: ['post-quantum-conversation'],
    turnLabels: ['The article and the engineering deep dive'],
    interactiveId: 'signature-storage',
    getBlocks(turn, _chapter, _render, fromSource) {
      return fromSource(turn.rendered, (fragment, index) => {
        if (index === 75) return { widget: 'storage-calculator' };
        if (index === 101) return { widget: 'signature-sizes' };
        // The source export includes empty connector rows between the numbered steps.
        const content = index === 89 ? fragment.replaceAll('<div><div><div></div></div></div>', '') : fragment;
        const html = DOMPurify.sanitize(content, { FORBID_TAGS: ['button', 'input', 'select', 'label'] });
        const id = anchors[index];
        return {
          html: id ? html.replace(/^<([a-z0-9]+)(?=[\s>])/, '<$1 id="' + id + '"') : html,
          panel: panels[index]
        };
      });
    }
  };
})();
