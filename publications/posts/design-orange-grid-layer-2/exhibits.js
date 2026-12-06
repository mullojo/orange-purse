(() => {
  const { computed, ref } = Vue;
  const format = new Intl.NumberFormat('en-US');

  const DoubleSpend = {
    setup() {
      const winner = ref('A');
      const attempts = ref(['A', 'B']);
      function submit(device) {
        if (attempts.value.includes(device)) return;
        winner.value ||= device;
        attempts.value.push(device);
      }
      function reset() {
        winner.value = null;
        attempts.value = [];
      }
      function status(device) {
        if (!attempts.value.includes(device)) return 'Ready to submit';
        return winner.value === device ? '✓ Accepted' : '✕ Double spend rejected';
      }
      return { winner, attempts, submit, reset, status };
    },
    template: `
      <figure class="exhibit" id="double-spend-simulator">
        <div class="exhibit-top"><h3>Interactive double-spend simulation</h3><button type="button" @click="reset">Reset simulation</button></div>
        <dl class="resilience-stats" aria-live="polite">
          <div><dt>Original Grid UTXO</dt><dd>100,000 sats</dd><span>{{ winner ? 'Spent · Permanently consumed' : 'Unspent · Available' }}</span></div>
          <div v-for="device in ['A','B']" :key="device">
            <dt>Device {{ device }}</dt><dd>Spend 100,000 sats</dd>
            <p>{{ status(device) }}</p>
            <button type="button" :disabled="attempts.includes(device)" :aria-label="'Submit spend from Device ' + device" @click="submit(device)">Submit spend</button>
          </div>
        </dl>
        <div class="resilience-result" aria-live="polite">
          <strong>Orange Grid witnesses</strong>
          <p>{{ winner ? "Device " + winner + "'s transaction finalized. The other transaction cannot consume the same UTXO." : 'The witnesses are waiting for the first spend.' }}</p>
        </div>
        <figcaption>Simplified model assuming an honest quorum and a correctly implemented consensus protocol.</figcaption>
      </figure>
    `
  };

  const Settlement = {
    setup() {
      const payments = ref(1000);
      const settlement = ref(2);
      const settlements = computed(() => Math.max(0, Math.trunc(Number(settlement.value) || 0)));
      const reduction = computed(() => (100 * (1 - settlements.value / payments.value)).toFixed(2));
      const total = computed(() => Math.max(payments.value, settlements.value));
      return {
        payments, settlement, settlements, reduction, total, format,
        choices: [[100,'100'],[1000,'1K'],[1000000,'1M'],[1000000000,'1B']]
      };
    },
    template: `
      <figure class="exhibit" id="settlement-model">
        <h3>Orange Grid exposure reduction model</h3>
        <p class="exhibit-subtitle">Compare direct on-chain payments with a hypothetical Grid deposit, circulation and redemption cycle.</p>
        <strong>Number of payments</strong>
        <div class="chart-options" role="group" aria-label="Number of payments">
          <button v-for="[value,label] in choices" :key="value" type="button" :aria-pressed="payments === value" @click="payments = value">{{ label }}</button>
        </div>
        <div class="sliders resilience-controls">
          <label class="storage-fields">Bitcoin transactions for the entire cycle<input v-model.number="settlement" type="number" min="0" step="1"></label>
        </div>
        <div aria-live="polite">
          <dl class="resilience-stats">
            <div><dt>Direct Bitcoin transactions</dt><dd>{{ format.format(payments) }}</dd></div>
            <div><dt>With Orange Grid</dt><dd>{{ format.format(settlements) }}</dd></div>
          </dl>
          <div class="fee-bars">
            <div>
              <div class="bar-label"><span>Direct Bitcoin activity</span></div>
              <div class="bar-track" aria-hidden="true"><div class="bar separate" :style="{width: payments / total * 100 + '%'}"></div></div>
            </div>
            <div>
              <div class="bar-label"><span>Orange Grid settlement activity</span></div>
              <div class="bar-track" aria-hidden="true"><div class="bar" :style="{width: settlements / total * 100 + '%'}"></div></div>
            </div>
          </div>
          <div class="savings"><span>Reduction in on-chain transaction count</span><strong>{{ reduction }}%</strong></div>
        </div>
        <figcaption>Illustrative model. Excludes additional users' deposits and withdrawals, reserve rotations, checkpoint transactions and liquidity management unless included in the settlement count above.</figcaption>
      </figure>
    `
  };

  const SignatureChart = {
    setup() {
      return { format, series: [['Ed25519',64],['ML-DSA-44',2420],['ML-DSA-65',3309],['ML-DSA-87',4627],['SLH-DSA-128s',7856]] };
    },
    template: `
      <figure class="exhibit chart">
        <h4>Signature size comparison</h4>
        <div class="entropy-bars">
          <div v-for="([label,size],i) in series" :key="label">
            <div class="bar-label"><span>{{ label }}</span><strong>{{ format.format(size) }} B</strong></div>
            <div class="bar-track" aria-hidden="true"><div class="bar" :class="{separate:i===0}" :style="{width:size/7856*100+'%'}"></div></div>
          </div>
        </div>
      </figure>
    `
  };

  const Architecture = {
    props: ['name', 'height', 'description', 'html', 'quorum'],
    template: `
      <figure class="exhibit">
        <template v-if="quorum">
          <h3>Seven-node Orange Grid</h3>
          <dl class="resilience-stats"><div><dt>Independent nodes</dt><dd>7</dd></div><div><dt>Required quorum</dt><dd>5</dd></div><div><dt>Fault tolerance</dt><dd>2</dd></div></dl>
        </template>
        <img class="satellite-diagram" :src="'diagrams/' + name + '.svg'" :alt="description" width="340" :height="height" loading="lazy">
        <figcaption v-if="!quorum" v-html="html"></figcaption>
      </figure>
    `
  };

  const diagrams = [
    {
      7: ['orange-ecosystem', 420, 'Orange Purse sits above Orange Grid, with the Bitcoin Bridge connecting Grid deposits, reserves, redemption and anchors to Bitcoin Layer 1.'],
      45: ['grid-witnesses', 240, 'Five of seven independent witnesses finalize the Grid transaction.'],
      82: ['reserve-compartments', 192, 'Orange Grid is connected to four separate Bitcoin reserve vaults, each with isolated keys.'],
      105: ['inter-grid-settlement', 290, 'Four independently operated Grids connect to inter-Grid settlement.']
    },
    {
      8: ['offer-claim-confirm', 365, 'Bob offers the same 100 sats to Alice and Eve. Alice claims first and receives Bob’s confirmation. Eve’s later claim gets proof that the funds were already claimed.'],
      19: ['ownership-chain', 275, 'Three signatures accompany each transfer from Bob to Alice, then Charlie, then Diana.']
    }
  ];
  const widgets = [{39:'double-spend', 95:'settlement-model', 114:'signature-chart'}, {}];
  const panels = [{18:'properties', 87:'stack', 125:'numbered-steps'}, {28:'numbered-steps'}];

  window.publicationExhibits = {
    components: { 'double-spend': DoubleSpend, 'settlement-model': Settlement, 'signature-chart': SignatureChart, 'source-architecture': Architecture },
    ids: ['grid-architecture','peer-signing'],
    turnLabels: ['Orange Grid architecture', 'New Web peer-to-peer signing'],
    interactiveId: 'settlement-model',
    getBlocks(turn, chapter, _render, fromSource) {
      return fromSource(turn.rendered, (fragment, index) => {
        const widget = widgets[chapter][index];
        if (widget) return [{ widget, props: {} }];
        const html = DOMPurify.sanitize(fragment, { FORBID_TAGS: ['button', 'input', 'select'] });
        const diagram = diagrams[chapter][index];
        if (diagram) {
          const [name, height, description] = diagram;
          return [{ widget:'source-architecture', props: { name, height, description, html, quorum:name==='grid-witnesses' } }];
        }
        return html ? [{ html, panel: panels[chapter][index] }] : [];
      });
    }
  };
})();
