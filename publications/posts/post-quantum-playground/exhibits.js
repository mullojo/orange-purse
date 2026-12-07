(() => {
  const merkle = {
    setup() {
      const records = ['A', 'B', 'C', 'D'];
      const selected = Vue.ref(1);
      const path = Vue.computed(() => {
        const index = selected.value;
        return ['Hash ' + records[index ^ 1], 'Hash ' + (index < 2 ? 'CD' : 'AB')];
      });
      return { records, selected, path };
    },
    template: `
      <figure id="selective-disclosure" class="exhibit playground-demo">
        <h3>Selective disclosure explorer</h3>
        <p>Select the record you want to reveal. The highlighted hashes are the sibling commitments needed to prove inclusion.</p>
        <fieldset><legend>Record to reveal</legend><div class="chart-options playground-options">
          <label v-for="(letter, i) in records" :key="letter">
            <input type="radio" name="proof-record" v-model="selected" :value="i"><span>Record {{ letter }}</span>
          </label>
        </div></fieldset>
        <svg class="playground-tree" viewBox="0 0 480 210" aria-hidden="true">
          <path d="M240 50V68H125V83M240 68H355V83M125 121V143H67V158M125 143H183V158M355 121V143H297V158M355 143H413V158"/>
          <g><rect x="176" y="12" width="128" height="38" rx="8"/><text x="240" y="36">Merkle root</text></g>
          <g v-for="(group, i) in ['AB', 'CD']" :key="group" :class="{sibling: path.includes('Hash ' + group)}">
            <rect :x="69 + 230 * i" y="83" width="112" height="38" rx="8"/>
            <text :x="125 + 230 * i" y="107">Hash {{ group }}</text>
          </g>
          <g v-for="(letter, i) in records" :key="letter" :class="{sibling: path.includes('Hash ' + letter), selected: i === selected}">
            <rect :x="15 + i * 115.3" y="158" width="104" height="38" rx="8"/>
            <text :x="67 + i * 115.3" y="182">{{ i === selected ? 'Record ' : 'Hash ' }}{{ letter }}</text>
          </g>
        </svg>
        <p aria-live="polite"><strong>Record {{ records[selected] }}</strong> is revealed. Its proof includes {{ path.join(' and ') }}.</p>
        <dl class="resilience-stats">
          <div><dt>SHA-256 sibling hashes</dt><dd>64 B</dd></div>
          <div><dt>SHA-512 sibling hashes</dt><dd>128 B</dd></div>
        </dl>
        <figcaption>Proof sizes exclude leaf data, position information and the root signature. Private fields may need randomized commitments to prevent guessing attacks.</figcaption>
      </figure>`
  };

  const hybrid = {
    setup() {
      const classical = Vue.ref(true);
      const postQuantum = Vue.ref(true);
      const accepted = Vue.computed(() => classical.value && postQuantum.value);
      return { classical, postQuantum, accepted };
    },
    template: `
      <section id="hybrid-verification" class="exhibit playground-demo">
        <h3>Hybrid verification logic simulator</h3>
        <fieldset class="playground-switches"><legend>Signature checks</legend>
          <label><input type="checkbox" v-model="classical">Classical signature is valid</label>
          <label><input type="checkbox" v-model="postQuantum">Post-quantum signature is valid</label>
        </fieldset>
        <p class="playground-verdict" :class="{ rejected: !accepted }" role="status">
          <strong>{{ accepted ? 'Message accepted' : 'Message rejected' }}</strong>
          {{ accepted ? 'Both required signatures passed.' : 'Both signatures must pass.' }}
        </p>
      </section>`
  };

  const algorithms = [
    ['Ed25519', 64], ['Bitcoin Schnorr', 64], ['ML-DSA-44', 2420], ['ML-DSA-65', 3309],
    ['ML-DSA-87', 4627], ['Ed25519 + ML-DSA-65', 3373], ['SLH-DSA-128s', 7856],
    ['SLH-DSA-192s', 16224], ['SLH-DSA-256s', 29792]
  ];
  const signatureSizes = new Map(algorithms);
  const locales = new Intl.NumberFormat('en-US', { maximumFractionDigits: 3 });
  function storageUnits(bytes) {
    const units = [[1000000000000000n, 'PB'], [1000000000000n, 'TB'], [1000000000n, 'GB'], [1000000n, 'MB'], [1000n, 'KB'], [1n, 'B']];
    const [divisor, label] = units.find(([size]) => bytes >= size) || units.at(-1);
    const thousandths = (bytes * 1000n + divisor / 2n) / divisor;
    return locales.format(Number(thousandths) / 1000) + ' ' + label;
  }
  const storage = {
    setup() {
      const algorithm = Vue.ref('ML-DSA-65');
      const records = Vue.ref(1000000);
      const signatures = Vue.ref(3);
      const presets = [[1000, '1,000'], [1000000, '1 million'], [1000000000, '1 billion'], [1000000000000, '1 trillion']];
      const valid = Vue.computed(() => Number.isSafeInteger(records.value) && records.value >= 1 && records.value <= 1e12);
      const metrics = Vue.computed(() => {
        if (!valid.value) return [];
        const perRecord = BigInt(signatureSizes.get(algorithm.value) * signatures.value);
        const raw = perRecord * BigInt(records.value);
        return [
          ['Total raw signature storage', storageUnits(raw)],
          ['Per transaction', storageUnits(perRecord)],
          ['Base64-encoded total', storageUnits(4n * ((raw + 2n) / 3n))]
        ];
      });
      return { algorithm, records, signatures, presets, algorithms, valid, metrics, format: n => locales.format(n) };
    },
    template: `
      <figure id="crypto-storage" class="exhibit playground-demo">
        <h3>Cryptographic storage calculator</h3>
        <label class="playground-field">Signature algorithm
          <select v-model="algorithm">
            <option v-for="[name, size] in algorithms" :key="name" :value="name">{{ name }} — {{ format(size) }} B</option>
          </select>
        </label>
        <label class="playground-field">Number of transactions or records
          <input type="number" min="1" max="1000000000000" step="1" v-model.number="records" :aria-invalid="!valid">
        </label>
        <div class="chart-options playground-options" role="group" aria-label="Record count presets">
          <button v-for="[count, label] in presets" :key="count" type="button" @click="records = count"
            :aria-pressed="records === count">{{ label }}</button>
        </div>
        <fieldset><legend>Signatures per transaction</legend><div class="chart-options playground-options">
          <label v-for="count in [1, 2, 3, 4]" :key="count">
            <input type="radio" name="playground-signature-count" v-model="signatures" :value="count"><span>{{ count }}</span>
          </label>
        </div></fieldset>
        <dl v-if="valid" class="resilience-stats" aria-live="polite">
          <div v-for="[label, value] in metrics" :key="label"><dt>{{ label }}</dt><dd>{{ value }}</dd></div>
        </dl>
        <p v-else role="status">Enter a whole number from 1 to 1 trillion.</p>
        <figcaption>Decimal storage units. Signatures only; excludes public keys, messages, indexes, encryption and replication overhead. Base64 assumes the signatures are encoded as one continuous payload.</figcaption>
      </figure>`
  };

  const components = { 'merkle-explorer': merkle, 'hybrid-simulator': hybrid, 'storage-calculator': storage };
  const widgets = { 112: 'merkle-explorer', 126: 'hybrid-simulator', 174: 'storage-calculator' };
  const panels = {
    11: 'playbook-catalog', 58: 'playbook-catalog', 91: 'playbook-chart', 139: 'playbook-catalog',
    159: 'playbook-catalog', 168: 'playbook-chart', 198: 'numbered-steps', 203: 'writing'
  };
  window.publicationExhibits = {
    components,
    ids: ['playground-conversation'],
    turnLabels: ['The playground plan'],
    getBlocks(turn, _chapter, _render, fromSource) {
      return fromSource(turn.rendered, (fragment, index) => {
        if (widgets[index]) return { widget: widgets[index] };
        if (!fragment) return [];
        const html = DOMPurify.sanitize(fragment);
        return {
          html: index === 62 || index === 64 ? '<details class="playground-code"><summary>Show JavaScript</summary>' + html + '</details>' : html,
          panel: panels[index]
        };
      });
    }
  };
})();
