(() => {
  const sizes = [
    ['Ed25519', 64], ['Falcon-512', 666], ['Falcon-1024', 1280],
    ['ML-DSA-44', 2420], ['ML-DSA-65', 3309], ['ML-DSA-87', 4627],
    ['SLH-DSA-128s', 7856], ['SLH-DSA-192s', 16224], ['SLH-DSA-256s', 29792]
  ];
  const counts = [10, 100, 1000, 10000];
  const number = new Intl.NumberFormat('en-US', { maximumFractionDigits: 3 });
  const formatBytes = bytes => bytes < 1000 ? number.format(bytes) + ' B' : number.format(bytes / 1000) + ' KB';

  const batchSigning = {
    setup() {
      const signature = Vue.ref(3309);
      const count = Vue.ref(1000);
      const proof = Vue.computed(() => 32 * Math.ceil(Math.log2(count.value)));
      const outputs = Vue.computed(() => [
        ['Individual signatures', count.value * signature.value],
        ['One root signature', signature.value],
        ['Separate inclusion proof per record', proof.value],
        ['Shared signature + all proofs', signature.value + count.value * proof.value]
      ]);
      return { sizes, counts, signature, count, outputs, formatBytes, number };
    },
    template: `
      <section class="exhibit solana-widget" id="batch-signing">
        <h3>Post-quantum batch signing calculator</h3>
        <label class="solana-select">Signature algorithm
          <select v-model.number="signature">
            <option v-for="[name, bytes] in sizes" :key="name" :value="bytes">{{ name }}</option>
          </select>
        </label>
        <fieldset class="solana-fieldset">
          <legend>Records in one batch</legend>
          <div class="solana-counts">
            <label v-for="value in counts" :key="value">
              <input type="radio" name="solana-batch-records" :value="value" v-model="count"> {{ number.format(value) }}
            </label>
          </div>
        </fieldset>
        <dl class="solana-outputs" aria-live="polite">
          <div v-for="[label, bytes] in outputs" :key="label"><dt>{{ label }}</dt><dd>{{ formatBytes(bytes) }}</dd></div>
        </dl>
        <p class="solana-chart-note">Assumes 32-byte hashes, binary Merkle trees and a signature shared across the batch. Excludes record data, public keys, metadata and proof framing.</p>
      </section>`
  };

  const playgroundPlan = {
    setup() {
      const tasks = window.solanaPlaygroundTasks;
      const checked = Vue.ref([]);
      const notice = Vue.ref('');
      async function copy() {
        const text = tasks.map(([title, detail], index) =>
          '- [' + (checked.value.includes(index) ? 'x' : ' ') + '] ' + title + ' — ' + detail
        ).join('\n');
        try {
          await navigator.clipboard.writeText(text);
          notice.value = 'Checklist copied.';
        } catch {
          const url = URL.createObjectURL(new Blob([text + '\n'], { type: 'text/plain;charset=utf-8' }));
          const link = document.createElement('a');
          link.href = url;
          link.download = 'playground-expansion-checklist.txt';
          link.click();
          setTimeout(() => URL.revokeObjectURL(url), 30000);
          notice.value = 'Checklist download started.';
        }
      }
      return { tasks, checked, notice, copy };
    },
    template: `
      <section class="exhibit solana-widget" id="playground-plan">
        <h3>Playground expansion plan</h3>
        <div class="solana-progress">
          <output aria-live="polite">{{ checked.length }} of {{ tasks.length }} checked</output>
          <progress :value="checked.length" :max="tasks.length" aria-label="Playground expansion progress"></progress>
        </div>
        <div class="solana-tasks">
          <label v-for="([title, detail], index) in tasks" :key="title">
            <input type="checkbox" :value="index" v-model="checked">
            <span><strong>{{ title }}</strong><small>{{ detail }}</small></span>
          </label>
        </div>
        <button type="button" @click="copy">Copy implementation checklist</button>
        <p v-if="notice" role="status">{{ notice }}</p>
      </section>`
  };

  window.publicationExhibits = {
    components: { 'batch-signing': batchSigning, 'playground-plan': playgroundPlan },
    ids: ['solana-conversation'],
    turnLabels: ['Solana’s roadmap and the lessons for Orange Purse'],
    getBlocks(turn, _chapter, _render, fromSource) {
      return fromSource(turn.rendered, (fragment, index) => {
        if (index === 80) return { widget: 'batch-signing' };
        if (index === 147) return { widget: 'playground-plan' };
        return fragment ? { html: DOMPurify.sanitize(fragment) } : [];
      });
    }
  };
})();
