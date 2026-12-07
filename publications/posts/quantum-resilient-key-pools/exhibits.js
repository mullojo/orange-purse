(() => {
  const number = new Intl.NumberFormat('en-US', { maximumFractionDigits: 3 });
  const format = value => number.format(value);
  function storage(bytes) {
    const divisor = bytes >= 1e9 ? 1e9 : bytes >= 1e6 ? 1e6 : bytes >= 1e3 ? 1e3 : 1;
    const unit = { 1: 'B', 1000: 'KB', 1000000: 'MB', 1000000000: 'GB' }[divisor];
    return format(bytes / divisor) + ' ' + unit;
  }

  const scaleExplorer = {
    setup() {
      const vaults = Vue.ref(1000);
      const keys = Vue.ref(2);
      const sizes = [[10, '10'], [100, '100'], [1000, '1k'], [100000, '100k'], [1000000, '1M']];
      const metrics = Vue.computed(() => {
        const count = vaults.value * keys.value;
        return [
          ['Total key pairs', format(count)],
          ['Private key material', storage(count * 32)],
          ['Private + compressed public keys', storage(count * 65)],
          ['Estimated complete vault records', storage(vaults.value * 512)]
        ];
      });
      return { vaults, keys, sizes, metrics };
    },
    template: `
      <figure id="pool-scale" class="exhibit keypool-exhibit">
        <h3>Key pool scale explorer</h3>
        <p class="exhibit-subtitle">Explore the storage requirements for pregenerated Bitcoin vaults.</p>
        <fieldset><legend>Number of vaults</legend>
          <div class="choice-row chart-options">
            <label v-for="[count, label] in sizes" :key="count">
              <input v-model="vaults" type="radio" name="keypool-vaults" :value="count"><span>{{ label }}</span>
            </label>
          </div>
        </fieldset>
        <fieldset><legend>Independent keys per vault</legend>
          <div class="choice-row chart-options">
            <label v-for="count in [1, 2, 3]" :key="count">
              <input v-model="keys" type="radio" name="keypool-keys" :value="count"><span>{{ count }} {{ count === 1 ? 'key' : 'keys' }}</span>
            </label>
          </div>
        </fieldset>
        <dl class="resilience-stats" aria-live="polite">
          <div v-for="[label, value] in metrics" :key="label"><dt>{{ label }}</dt><dd>{{ value }}</dd></div>
        </dl>
        <figcaption>Illustrative estimate using 32-byte private keys, 33-byte compressed public keys and an assumed 512-byte binary record per vault. Excludes additional backup copies, database overhead and per-record PQ signatures or encapsulations.</figcaption>
      </figure>`
  };

  const fragmentationExplorer = {
    setup() {
      const outputs = Vue.ref(100);
      const rate = Vue.ref(5);
      const size = Vue.computed(() => 42 + 68 * outputs.value);
      return { outputs, rate, size, format };
    },
    template: `
      <figure id="fragmentation" class="exhibit keypool-exhibit">
        <h3>Bitcoin fragmentation cost explorer</h3>
        <p class="exhibit-subtitle">Estimated cost to later consolidate ordinary P2WPKH inputs into one output.</p>
        <fieldset><legend>Number of funded outputs</legend>
          <div class="choice-row chart-options">
            <label v-for="count in [1, 10, 100, 1000]" :key="count">
              <input v-model="outputs" type="radio" name="keypool-outputs" :value="count"><span>{{ format(count) }}</span>
            </label>
          </div>
        </fieldset>
        <div class="sliders keypool-slider">
          <label><span>Transaction fee rate <output>{{ rate }} sat/vB</output></span>
            <input v-model.number="rate" type="range" min="1" max="100"></label>
        </div>
        <dl class="resilience-stats" aria-live="polite">
          <div><dt>Estimated transaction size</dt><dd>{{ format(size) }} vB</dd></div>
          <div><dt>Estimated network fee</dt><dd>{{ format(size * rate) }} sats</dd></div>
        </dl>
        <figcaption>Approximation for native SegWit single-signature inputs. Multisig vaults have different sizes and costs. Excludes the original funding transaction.</figcaption>
      </figure>`
  };

  const exposureIllustration = {
    setup() {
      const examples = [
        [1, 'A. One key controlling the entire balance', '1 BTC exposed', 'Disclosure of the sole controlling public key creates exposure for the entire balance.'],
        [10, 'B. Ten independently controlled funded addresses', '', 'One disclosed public key: 0.1 BTC exposed.'],
        [100, 'C. One hundred independently controlled funded addresses', '', 'One disclosed public key: 0.01 BTC exposed.']
      ];
      return { examples };
    },
    template: `
      <figure id="isolated-exposure" class="exhibit keypool-exhibit">
        <p class="eyebrow">Illustrative scenario · 1 BTC total</p>
        <div v-for="[count, title, amount, detail] in examples" :key="count" class="keypool-example">
          <h4>{{ title }}</h4>
          <div class="keypool-units" :class="{ 'keypool-dense': count === 100 }" aria-hidden="true">
            <span v-for="unit in count" :key="unit" :class="{ 'keypool-exposed': unit === 1 }"></span>
          </div>
          <p v-if="amount"><strong>{{ amount }}</strong></p><p>{{ detail }}</p>
        </div>
        <figcaption class="keypool-legend">
          <span><i class="keypool-exposed" aria-hidden="true"></i>Exposed key</span>
          <span><i aria-hidden="true"></i>Unexposed key</span>
        </figcaption>
      </figure>`
  };

  const components = { 'scale-explorer': scaleExplorer, 'fragmentation-explorer': fragmentationExplorer, 'exposure-illustration': exposureIllustration };
  const widgets = { 34: 'scale-explorer', 55: 'exposure-illustration', 63: 'fragmentation-explorer' };
  const panels = {
    20: 'keypool-community', 44: 'keypool-models', 111: 'keypool-steps', 144: 'keypool-package-list',
    148: 'keypool-roadmap', 158: 'keypool-community'
  };
  window.publicationExhibits = {
    components,
    ids: ['key-pool-research', 'independent-families', 'on-demand-keys'],
    turnLabels: ['Quantum-resilient key pools', 'Independent hardened key families', 'Just-in-time provisioning'],
    getBlocks(turn, chapter, _render, fromSource) {
      return fromSource(turn.rendered, (fragment, index) => {
        if (chapter === 0 && widgets[index]) return { widget: widgets[index] };
        if (!fragment) return [];
        return { html: DOMPurify.sanitize(fragment), panel: chapter === 0 ? panels[index] : undefined };
      });
    }
  };
})();
