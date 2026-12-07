(() => {
  const encoding = {
    setup() {
      const size = Vue.ref(32);
      const options = [[16, '16 bytes'], [32, '32 bytes'], [64, '64 bytes'], [1024, '1 KB']];
      const rows = Vue.computed(() => {
        const bits = size.value * 8;
        return [
          ['Hexadecimal', size.value * 2],
          ['Base64 (padded)', 4 * Math.ceil(size.value / 3)],
          ['Base64URL (unpadded)', Math.ceil(bits / 6)],
          ['Base58 (approx. maximum)', Math.ceil(bits / Math.log2(58))],
          ['Base32 (unpadded)', Math.ceil(bits / 5)],
          ['Binary string', bits]
        ];
      });
      return { size, options, rows, format: value => value.toLocaleString('en-US') };
    },
    template: `
      <figure id="binary-encoding" class="exhibit playground-demo">
        <h3>Binary data representation explorer</h3>
        <p class="exhibit-subtitle">Explore how the same underlying data changes size depending on its text encoding.</p>
        <fieldset><legend>Input size</legend><div class="chart-options playground-options">
          <label v-for="[bytes, label] in options" :key="bytes">
            <input type="radio" name="encoding-bytes" v-model="size" :value="bytes"><span>{{ label }}</span>
          </label>
        </div></fieldset>
        <dl class="resilience-stats" aria-live="polite">
          <div><dt>Raw data</dt><dd>{{ format(size) }} B</dd></div>
          <div><dt>Binary bits</dt><dd>{{ format(size * 8) }}</dd></div>
        </dl>
        <ul class="playbook-bars" role="list" aria-label="Encoded lengths" aria-live="polite">
          <li v-for="[label, length] in rows" :key="label">
            <div><span>{{ label }}</span><strong>{{ format(length) }} characters</strong></div>
            <span class="playbook-bar-track" aria-hidden="true"><span :style="{width: (length / (size * 8) * 100) + '%'}"></span></span>
          </li>
        </ul>
      </figure>`
  };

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

  const components = { 'signing-demo': window.playgroundSigningDemo, 'encoding-explorer': encoding, 'merkle-explorer': merkle, 'hybrid-simulator': hybrid, 'storage-calculator': storage };
  const widgets = { 27: 'encoding-explorer', 58: 'signing-demo', 112: 'merkle-explorer', 126: 'hybrid-simulator', 174: 'storage-calculator' };
  const panels = {
    11: 'playbook-topics', 56: 'playbook-signatures', 91: 'playbook-chart',
    139: 'playbook-exposure', 159: 'playbook-libraries', 168: 'playbook-chart', 190: 'playbook-privacy',
    198: 'numbered-steps', 203: 'writing'
  };
  const topicIcons = ['binary', 'fingerprint', 'key', 'file-check', 'handshake', 'lock', 'shield-check',
    'git-branch', 'wallet', 'layers', 'users', 'timer'];
  const libraryIcons = ['shield-check', 'key', 'fingerprint', 'lock', 'wallet', 'globe', 'history'];
  function addIcon(container, name) {
    const badge = document.createElement('span');
    badge.className = 'playbook-icon';
    badge.setAttribute('aria-hidden', 'true');
    const icon = document.createElement('i');
    icon.dataset.lucide = name;
    badge.append(icon);
    container.prepend(badge);
  }

  function formatExhibit(html, index) {
    const template = document.createElement('template');
    template.innerHTML = html;
    const panel = template.content.firstElementChild;
    if (index === 11 || index === 159 || index === 190) {
      const rows = index === 11 ? panel.firstElementChild.children : panel.children;
      const names = index === 11 ? topicIcons : index === 159 ? libraryIcons : ['shield-check', ...Array(7).fill('circle-check')];
      [...rows].forEach((row, i) => addIcon(row, names[i]));
    } else if (index === 56) {
      const rows = [...panel.querySelectorAll(':scope > div:has(> p)')];
      const sizes = rows.map(row => Number(row.lastElementChild.textContent.replace(/[^0-9]/g, '')));
      const max = Math.max(...sizes);
      const list = document.createElement('ul');
      list.className = 'playbook-bars';
      list.setAttribute('role', 'list');
      list.setAttribute('aria-label', 'Raw signature sizes');
      rows[0].before(list);
      rows.forEach((row, i) => {
        const item = document.createElement('li');
        const track = document.createElement('span');
        const fill = document.createElement('span');
        track.className = 'playbook-bar-track';
        track.setAttribute('aria-hidden', 'true');
        fill.style.width = (sizes[i] / max * 100) + '%';
        if (i === 0) fill.className = 'playbook-classical';
        track.append(fill);
        item.append(row, track);
        list.append(item);
      });
    } else if (index === 198) {
      const row = panel.lastElementChild;
      const badge = document.createElement('div');
      const text = document.createElement('p');
      text.textContent = '∞';
      badge.setAttribute('aria-hidden', 'true');
      badge.append(text);
      const copy = document.createElement('div');
      copy.append(...row.children);
      row.append(badge, copy);
    }
    return template.innerHTML;
  }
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
          html: index === 62 || index === 64 ? '<details class="playground-code"><summary>Show JavaScript</summary>' + html + '</details>' :
            [11, 56, 159, 190, 198].includes(index) ? formatExhibit(html, index) : html,
          panel: panels[index]
        };
      });
    }
  };
})();
