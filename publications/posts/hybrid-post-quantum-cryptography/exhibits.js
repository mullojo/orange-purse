(() => {
  const { ref, computed } = Vue;
  const numbers = new Intl.NumberFormat('en-US');
  const switches = {
    props: ['options', 'modelValue', 'label'],
    emits: ['update:modelValue'],
    template: `
      <div class="chart-options" role="group" :aria-label="label">
        <button v-for="[value, text] in options" :key="value" type="button" :aria-pressed="modelValue === value" @click="$emit('update:modelValue', value)">{{ text }}</button>
      </div>
    `
  };

  const chart = {
    props: ['title', 'subtitle', 'caption', 'rows', 'scale'],
    setup(props) {
      function width(value) {
        return props.scale === 'log'
          ? Math.log10(value) / Math.log10(Math.max(...props.rows.map(row => row[1]))) * 100
          : value;
      }
      return { width };
    },
    template: `
      <figure class="exhibit chart">
        <h3>{{ title }}</h3>
        <p class="exhibit-subtitle">{{ subtitle }}</p>
        <div class="entropy-bars">
          <div v-for="[label, value, display] in rows" :key="label">
            <div class="bar-label"><span>{{ label }}</span><strong>{{ display }}</strong></div>
            <div class="bar-track" aria-hidden="true"><div class="bar" :style="{ width: width(value) + '%' }"></div></div>
          </div>
        </div>
        <figcaption v-if="caption">{{ caption }}</figcaption>
      </figure>
    `
  };

  const storage = {
    setup() {
      return { count: ref(100), choices: [[100, '100'], [1000, '1k'], [10000, '10k'], [100000, '100k']] };
    },
    template: `
      <figure class="exhibit">
        <h3>Interactive PQ storage model</h3>
        <p class="exhibit-subtitle">Illustrative batch of ML-DSA-65 signatures</p>
        <option-buttons v-model="count" :options="choices" label="Number of signatures"></option-buttons>
        <dl class="resilience-stats" aria-live="polite">
          <div><dt>Full signature data in PQ layer</dt><dd>{{ Number((count * 3309 / 1000000).toFixed(4)) }} MB</dd></div>
          <div><dt>One SHA-512 Merkle root commitment</dt><dd>64 bytes</dd></div>
          <div><dt>Signature payload not placed on the original chain</dt><dd>{{ (100 * (1 - 64 / (count * 3309))).toFixed(4) }}%</dd></div>
        </dl>
        <figcaption>Excludes transaction overhead, public keys, Merkle proofs, replication and verification costs. The original signature data must remain available elsewhere.</figcaption>
      </figure>
    `
  };

  const hybrid = {
    setup() {
      const classical = ref(false);
      const pq = ref(true);
      const mandatory = ref(true);
      const breached = computed(() => classical.value && (!mandatory.value || pq.value));
      const status = computed(() => {
        if (!mandatory.value) return 'Only classical authorization is enforced.';
        return breached.value ? 'Both required authorizations are compromised.' : 'At least one mandatory authorization remains secure.';
      });
      return { classical, pq, mandatory, breached, status };
    },
    template: `
      <figure id="hybrid-security" class="exhibit">
        <h3>Hybrid security simulator</h3>
        <p class="exhibit-subtitle">Assume an attacker is attempting to forge an unauthorized transfer.</p>
        <div class="hybrid-checks">
          <label><input v-model="classical" type="checkbox"> Classical cryptography compromised</label>
          <label><input v-model="pq" type="checkbox"> Post-quantum cryptography compromised</label>
          <label><input v-model="mandatory" type="checkbox"> Both authorization phases mandatory</label>
        </div>
        <div aria-live="polite">
          <dl class="resilience-stats">
            <div><dt>Classical</dt><dd>{{ classical ? 'Compromised' : 'Secure' }}</dd></div>
            <div><dt>Post-quantum</dt><dd>{{ pq ? 'Compromised' : 'Secure' }}</dd></div>
          </dl>
          <div class="resilience-result"><strong>Unauthorized transfer {{ breached ? 'allowed' : 'blocked' }}</strong><p>{{ status }}</p></div>
        </div>
        <figcaption>Simplified model assuming independent keys, correct implementation and uncompromised enforcement.</figcaption>
      </figure>
    `
  };

  const vault = {
    setup() {
      const delay = ref(7);
      const authorized = ref(false);
      const recovered = ref(true);
      const outcome = computed(() => {
        if (authorized.value) return ['Post-quantum withdrawal authorized', 'The valid post-quantum authorization enables immediate withdrawal.'];
        if (recovered.value) return ['Bitcoin recovered to protected vault', 'Recovery confirmed before the attacker can finish withdrawing.'];
        return ['Withdrawal can finish after the delay', 'Recovery did not confirm before the classical-only withdrawal deadline.'];
      });
      return { delay, authorized, recovered, outcome, choices: [[1, '1 day'], [7, '7 days'], [30, '30 days']] };
    },
    template: `
      <figure id="quantum-vault" class="exhibit">
        <h3>Quantum Vault simulator</h3>
        <p class="exhibit-subtitle">Illustrative withdrawal and recovery scenario</p>
        <strong>Classical-only withdrawal delay</strong>
        <option-buttons v-model="delay" :options="choices" label="Classical-only withdrawal delay"></option-buttons>
        <div class="hybrid-checks">
          <label><input v-model="authorized" type="checkbox"> Valid post-quantum authorization supplied</label>
          <label><input v-model="recovered" type="checkbox"> Satellite detects attack and completes recovery</label>
        </div>
        <div class="hybrid-timeline" aria-hidden="true">
          <div class="bar-label"><span>Withdrawal initiated</span><strong>{{ authorized ? 'Immediate authorization' : delay + '-day deadline' }}</strong></div>
          <div class="segmented-bar"><span class="segment-0" :style="{width: authorized ? '100%' : recovered ? '62%' : '0%'}"></span></div>
        </div>
        <div class="resilience-result" aria-live="polite"><strong>{{ outcome[0] }}</strong><p>{{ outcome[1] }}</p></div>
        <figcaption>Conceptual simulation assuming consensus-enforced delays, secure recovery authorization and successful transaction confirmation. Not a live Bitcoin implementation.</figcaption>
      </figure>
    `
  };

  const monitoring = {
    setup() { return { choice: ref(null) }; },
    template: `
      <figure class="exhibit">
        <div class="exhibit-top">
          <div><p class="eyebrow">Orange Purse</p><span class="exhibit-subtitle">Illustrative security notification</span></div>
          <span class="monitoring-status">{{ choice ? 'Response recorded' : 'Action required' }}</span>
        </div>
        <h3>New Bitcoin withdrawal detected</h3>
        <p>Your Satellite detected a transaction spending from your protected vault.</p>
        <strong class="monitoring-amount">0.25000000 BTC</strong>
        <dl class="resilience-stats" aria-live="polite">
          <div><dt>Classical signature</dt><dd>Verified</dd></div>
          <div><dt>PQ authorization</dt><dd>{{ choice === 'approve' ? 'Approved in demo' : choice === 'recover' ? 'Denied in demo' : 'Awaiting approval' }}</dd></div>
          <div><dt>Vault recovery window</dt><dd>7 days</dd></div>
        </dl>
        <div v-if="choice" class="resilience-result" aria-live="polite">
          <strong>{{ choice === 'approve' ? 'Withdrawal approved in the prototype.' : 'Protective recovery requested in the prototype.' }}</strong>
        </div>
        <div class="chart-options">
          <template v-if="!choice">
            <button type="button" @click="choice = 'approve'">Yes, this is my transaction</button>
            <button type="button" @click="choice = 'recover'">No, protect my Bitcoin</button>
          </template>
          <button v-else type="button" @click="choice = null">Reset notification</button>
        </div>
        <figcaption>Interactive UX prototype only. No real Bitcoin transactions are involved.</figcaption>
      </figure>
    `
  };

  const fee = {
    setup() {
      const size = ref(180);
      const original = ref(5);
      const protective = ref(25);
      const total = computed(() => Math.ceil(Math.max(0, Number(size.value) || 0) * protective.value));
      return { size, original, protective, total, numbers };
    },
    template: `
      <figure class="exhibit">
        <h3>Recovery fee calculator</h3>
        <p class="exhibit-subtitle">Illustrative fee strategy, not live network fee estimates</p>
        <div class="sliders resilience-controls storage-fields">
          <label>Recovery transaction size (vBytes)<input v-model.number="size" type="number" min="1" step="1"></label>
          <label><span>Original transaction fee rate <output>{{ original }} sat/vB</output></span><input v-model.number="original" type="range" min="1" max="100"></label>
          <label><span>Protective transaction fee rate <output>{{ protective }} sat/vB</output></span><input v-model.number="protective" type="range" min="1" max="200"></label>
        </div>
        <dl class="resilience-stats" aria-live="polite">
          <div><dt>Protective TX fee</dt><dd>{{ numbers.format(total) }} sats</dd></div>
          <div><dt>Relative fee rate</dt><dd>{{ (protective / original).toFixed(1) }}×</dd></div>
        </dl>
        <figcaption>Higher fees improve incentives but do not guarantee replacement or confirmation.</figcaption>
      </figure>
    `
  };

  const configuration = {
    setup() {
      const lock = ref(10);
      const timeout = ref(5);
      const auto = ref(true);
      const copyLabel = ref('Copy vault configuration JSON');
      const encodedSeconds = computed(() => Math.ceil(lock.value * 60 / 512) * 512);
      const duration = computed(() => {
        const minutes = encodedSeconds.value / 60;
        if (minutes >= 1440) return (minutes / 1440).toFixed(2) + ' days';
        if (minutes >= 60) return (minutes / 60).toFixed(2) + ' hours';
        return minutes.toFixed(2) + ' minutes';
      });
      const approvalShare = computed(() => Math.min(100, 100 * timeout.value * 60 / encodedSeconds.value));
      const timingNote = computed(() => {
        if (timeout.value * 60 >= encodedSeconds.value) return 'The approval timeout uses the entire nominal recovery window.';
        if (lock.value === 10) return 'Very little recovery margin. Suitable for experimentation, not dependable protection of savings.';
        return 'Actual recovery time depends on monitoring and transaction confirmation.';
      });
      const formatted = computed(() => JSON.stringify({
        requestedWithdrawalLockMinutes: lock.value,
        encodedRelativeLockSeconds: encodedSeconds.value,
        humanApprovalTimeoutMinutes: timeout.value,
        automaticallyRecoverUnapprovedWithdrawals: auto.value
      }, null, 2));
      async function copy() {
        try {
          await navigator.clipboard.writeText(formatted.value);
          copyLabel.value = 'Copied configuration';
        } catch {
          copyLabel.value = 'Select JSON below to copy';
        }
      }
      return {
        lock, timeout, auto, copyLabel, duration, approvalShare, timingNote, formatted, copy,
        choices: [[10, '10 minutes — experimental'], [60, '1 hour'], [1440, '24 hours'], [10080, '7 days'], [43200, '30 days']]
      };
    },
    template: `
      <figure class="exhibit">
        <h3>Orange Purse · Protected Vault</h3>
        <p class="exhibit-subtitle">Proposed configuration UI</p>
        <fieldset class="schemes"><legend>Bitcoin withdrawal lock</legend>
          <label v-for="[minutes, label] in choices" :key="minutes"><input v-model="lock" name="hybrid-lock" type="radio" :value="minutes"> {{ label }}</label>
        </fieldset>
        <div class="sliders resilience-controls">
          <label><span>Human approval timeout <output>{{ timeout }} min</output></span><input v-model.number="timeout" type="range" min="1" max="30"></label>
        </div>
        <div class="hybrid-checks"><label><input v-model="auto" type="checkbox"> Automatically recover unapproved withdrawals</label></div>
        <dl class="resilience-stats" aria-live="polite">
          <div><dt>Encoded Bitcoin relative lock</dt><dd>{{ duration }}</dd></div>
        </dl>
        <div class="segmented-bar" role="img" :aria-label="'Approval period ' + Math.round(approvalShare) + '% of encoded lock'">
          <span class="segment-0" :style="{width: approvalShare + '%'}"></span><span class="segment-clear" :style="{width: (100 - approvalShare) + '%'}"></span>
        </div>
        <div class="segment-legend"><span><i class="segment-0"></i>Approval period</span><span><i class="segment-clear"></i>Nominal remaining time</span></div>
        <p class="resilience-result" aria-live="polite">{{ timingNote }}</p>
        <button type="button" @click="copy">{{ copyLabel }}</button>
        <details class="config-details" :open="copyLabel === 'Select JSON below to copy'"><summary>View configuration JSON</summary><pre>{{ formatted }}</pre></details>
        <figcaption>Illustrative timing comparison only. Bitcoin's consensus clock and the Satellite's wall clock are different.</figcaption>
      </figure>
    `
  };

  const risk = {
    setup() {
      const rate = ref(1);
      const series = computed(() => {
        const p = rate.value / 100;
        return [
          ['Single key', p, 'Baseline'],
          ['2-of-2', p ** 2, (1 / p).toFixed(1) + '× lower modeled compromise probability'],
          ['2-of-3', 3 * p ** 2 - 2 * p ** 3, (1 / (3 * p - 2 * p ** 2)).toFixed(1) + '× lower modeled compromise probability']
        ];
      });
      const percent = p => Number((p * 100).toFixed(6)) + '%';
      return { rate, series, percent };
    },
    template: `
      <figure class="exhibit">
        <h3>Illustrative key compromise risk</h3>
        <p class="exhibit-subtitle">Assuming independent probabilities of each key being compromised over the same period.</p>
        <div class="sliders resilience-controls">
          <label><span>Individual key compromise probability <output>{{ rate.toFixed(1) }}%</output></span><input v-model.number="rate" type="range" min="0.1" max="10" step="0.1"></label>
        </div>
        <div class="entropy-bars" aria-live="polite">
          <div v-for="[label, probability, detail] in series" :key="label">
            <div class="bar-label"><span>{{ label }}</span><strong>{{ percent(probability) }}</strong></div>
            <div class="bar-track" aria-hidden="true"><div class="bar" :style="{width: probability / rate * 10000 + '%'}"></div></div>
            <p class="exhibit-subtitle">{{ detail }}</p>
          </div>
        </div>
        <figcaption>Mathematical illustration, not observed attack probabilities. Shared devices, software vulnerabilities and quantum algorithm breakthroughs can create correlated failures.</figcaption>
      </figure>
    `
  };

  const charts = {
    35: {
      title: 'Digital signature sizes',
      subtitle: 'Bytes per signature · logarithmic bar scale',
      scale: 'log',
      rows: [['Bitcoin Schnorr', 64, '64 B'], ['Ed25519', 64, '64 B'], ['ML-DSA-44', 2420, '2,420 B'], ['ML-DSA-65', 3309, '3,309 B'], ['ML-DSA-87', 4627, '4,627 B'], ['SLH-DSA-128s', 7856, '7,856 B']],
      caption: 'ML-DSA-65 signatures are approximately 52 times larger than Schnorr signatures, excluding public keys and other overhead.'
    },
    92: {
      title: 'Research potential assessment',
      subtitle: 'My qualitative assessment of the architecture, not measured results.',
      rows: [
        ['Applicability across existing systems', 95, '95/100'], ['Gradual migration potential', 95, '95/100'], ['Compatibility with local-first systems', 95, '95/100'],
        ['Base-layer storage efficiency', 90, '90/100'], ['Ease of application-layer prototyping', 85, '85/100'], ['Ease of trustless Bitcoin enforcement today', 45, '45/100']
      ]
    }
  };
  const widgets = [
    { 35: 'hybrid-chart', 38: 'pq-storage', 70: 'hybrid-security', 92: 'hybrid-chart' },
    { 62: 'quantum-vault' },
    { 7: 'monitoring-demo' },
    { 76: 'recovery-fee', 95: 'vault-configuration' },
    {},
    { 11: 'key-risk' }
  ];
  const panels = [
    { 6: 'architecture', 9: 'stack', 16: 'stack', 28: 'architecture', 59: 'architecture' },
    { 7: 'architecture', 27: 'stack', 46: 'architecture', 56: 'architecture', 78: 'numbered-steps' },
    { 16: 'stack', 22: 'architecture' },
    { 81: 'architecture' },
    { 2: 'architecture' },
    { 4: 'numbered-steps', 15: 'stack', 19: 'architecture' }
  ];

  window.publicationExhibits = {
    components: {
      'option-buttons': switches, 'hybrid-chart': chart, 'pq-storage': storage, 'hybrid-security': hybrid,
      'quantum-vault': vault, 'monitoring-demo': monitoring, 'recovery-fee': fee, 'vault-configuration': configuration, 'key-risk': risk
    },
    ids: ['linked-authorization', 'vault-design', 'protective-monitoring', 'withdrawal-and-recovery', 'storage-vault', 'readiness-phases'],
    turnLabels: ['Linked authorization layers', 'The Quantum Vault', 'Protective monitoring', 'Withdrawal and recovery', 'Storage vault architecture', 'Three readiness phases'],
    interactiveId: 'quantum-vault',
    getBlocks(turn, chapter, _render, fromSource) {
      return fromSource(turn.rendered, (fragment, index) => {
        const widget = widgets[chapter][index];
        if (widget) return [{ widget, props: widget === 'hybrid-chart' ? charts[index] : {} }];
        const html = DOMPurify.sanitize(fragment, { FORBID_TAGS: ['button', 'input', 'select'] });
        return html ? [{ html, panel: panels[chapter][index] }] : [];
      });
    }
  };
})();
