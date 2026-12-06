(() => {
  const { computed, ref, watch } = Vue;
  const format = new Intl.NumberFormat('en-US', { maximumFractionDigits: 4 });
  const formats = [[1e9, 'GB'], [1e6, 'MB'], [1e3, 'KB'], [1, 'B']];
  function bytes(value, unit) {
    const [divisor, suffix] = unit || formats.find(([minimum]) => value >= minimum) || formats.at(-1);
    return format.format(value / divisor) + ' ' + suffix;
  }

  const Projection = {
    setup() {
      const record = ref(310);
      const selected = ref(2);
      const requests = ref(100000);
      const requestsCount = computed(() => Math.max(0, Math.trunc(Number(requests.value) || 0)));
      const complete = computed(() => record.value * 1000 * requestsCount.value);
      const delivered = computed(() => selected.value * 1000 * requestsCount.value);
      const sharedUnit = computed(() => formats.find(([minimum]) => complete.value >= minimum) || formats.at(-1));
      const savings = computed(() => (100 * (1 - selected.value / record.value)).toFixed(1) + '%');
      const series = computed(() => [
        ['Traditional whole-record delivery', complete.value, 100],
        ['GraphQL selective delivery', delivered.value, selected.value / record.value * 100]
      ]);

      watch(record, value => { selected.value = Math.min(selected.value, value); });
      return { record, selected, requests, complete, delivered, sharedUnit, savings, series, bytes };
    },
    template: `
      <figure id="projection-simulator" class="exhibit">
        <h3>New Web data projection simulator</h3>
        <div class="sliders resilience-controls">
          <label><span>Complete record size <output>{{ record }} KB</output></span><input v-model.number="record" type="range" min="10" max="500"></label>
          <label><span>Requested fields <output>{{ selected }} KB</output></span><input v-model.number="selected" type="range" min="1" :max="Math.min(50, record)"></label>
          <label class="storage-fields">Number of record requests<input v-model.number="requests" type="number" min="0" step="1"></label>
        </div>
        <div class="fee-bars" aria-live="polite">
          <div v-for="([label, value, width], index) in series" :key="label">
            <div class="bar-label"><span>{{ label }}</span><strong>{{ bytes(value, sharedUnit) }}</strong></div>
            <div class="bar-track" aria-hidden="true"><div class="bar" :class="{separate: index === 0}" :style="{width: (complete ? width : 0) + '%'}"></div></div>
          </div>
          <dl class="resilience-stats">
            <div><dt>Data transfer reduction</dt><dd>{{ savings }}</dd></div>
            <div><dt>Data not distributed</dt><dd>{{ bytes(complete - delivered, sharedUnit) }}</dd></div>
          </dl>
        </div>
        <figcaption>Illustrative, uncompressed payloads using decimal units. Excludes protocol overhead, caching and storage operation costs.</figcaption>
      </figure>
    `
  };

  const OrangeGrid = {
    setup() {
      const count = ref(10000);
      const record = ref(15);
      const page = ref(50);
      const total = computed(() => count.value * record.value * 1000);
      const pageBytes = computed(() => page.value * 250);
      const reduction = computed(() => format.format(Math.round(total.value / pageBytes.value)));
      const series = computed(() => [
        ['Load complete transaction history', total.value],
        ['Load all lightweight summaries', count.value * 250],
        ['Load requested page of summaries', pageBytes.value]
      ]);
      return { count, record, page, total, reduction, series, bytes, format };
    },
    template: `
      <figure id="orange-grid-simulator" class="exhibit">
        <h3>🍊 Orange Grid data retrieval simulator</h3>
        <div class="sliders resilience-controls">
          <label><span>Historical transactions <output>{{ format.format(count) }}</output></span><input v-model.number="count" type="range" min="1000" max="100000" step="1000"></label>
          <label><span>Complete transaction size <output>{{ record }} KB</output></span><input v-model.number="record" type="range" min="5" max="50"></label>
          <label><span>Transactions displayed per page <output>{{ page }}</output></span><input v-model.number="page" type="range" min="10" max="200" step="5"></label>
        </div>
        <div class="fee-bars" aria-live="polite">
          <div v-for="([label, value], index) in series" :key="label">
            <div class="bar-label"><span>{{ label }}</span><strong>{{ bytes(value) }}</strong></div>
            <div class="bar-track" aria-hidden="true"><div class="bar" :class="{separate: index === 0}" :style="{width: value / total * 100 + '%'}"></div></div>
          </div>
          <dl class="resilience-stats">
            <div><dt>Data retrieved for the current view versus loading the entire history</dt><dd>{{ reduction }}× less data</dd></div>
          </dl>
        </div>
        <figcaption>Hypothetical data sizes assuming 250-byte summaries. Combines projection and pagination. Actual peak JavaScript memory will differ.</figcaption>
      </figure>
    `
  };

  const Architecture = {
    props: ['name', 'description', 'caption', 'height'],
    template: `
      <figure class="exhibit">
        <img class="satellite-diagram" :src="'diagrams/' + name + '.svg'" :alt="description" width="340" :height="height" loading="lazy">
        <figcaption>{{ caption }}</figcaption>
      </figure>
    `
  };

  const SignatureChart = {
    template: `
      <figure class="exhibit chart">
        <h3>Digital signature size</h3>
        <div class="entropy-bars">
          <div><div class="bar-label"><span>Ed25519</span><strong>64 B</strong></div><div class="bar-track" aria-hidden="true"><div class="bar separate" style="width: 1.934%"></div></div></div>
          <div><div class="bar-label"><span>ML-DSA-65</span><strong>3,309 B</strong></div><div class="bar-track" aria-hidden="true"><div class="bar" style="width: 100%"></div></div></div>
          <div class="savings"><strong>51.7× larger</strong></div>
        </div>
        <figcaption>Individual signature size comparison.</figcaption>
      </figure>
    `
  };

  const diagrams = [
    {
      9: ['satellite-architecture', 340, 'A local-first app queries GraphQL, with authorization and minimum disclosure, over personal, shared, or service Satellites connected to public views, sealed objects, and private vaults.'],
      54: ['execution-paths', 208, 'The same schema and GraphQL query run locally over IndexedDB, directly over WebRTC with peer storage, or over HTTPS on a Satellite with R2.']
    },
    { 15: ['portable-engine', 230, 'Direct browser JavaScript, WebRTC peers, and HTTPS Satellites share a GraphQL.js execution engine and choose IndexedDB, local files, or R2.'] },
    { 31: ['orange-grid-storage', 324, 'Orange Purse uses the same schema, lazy resolvers, and policy in the browser with IndexedDB and on Satellites with Workers and R2.'] }
  ];
  const widgets = [{ 33: 'data-projection' }, {}, { 12: 'signature-chart', 27: 'orange-grid' }];
  const panels = [{ 27: 'properties' }, { 27: 'stack' }, { 7: 'status-map' }];

  window.publicationExhibits = {
    components: { 'data-projection': Projection, 'orange-grid': OrangeGrid, 'source-architecture': Architecture, 'signature-chart': SignatureChart },
    ids: ['minimum-disclosure', 'graphql-js', 'orange-grid'],
    turnLabels: ['Minimum disclosure', 'GraphQL.js and Yoga', 'Orange Grid data retrieval'],
    interactiveId: 'orange-grid-simulator',
    getBlocks(turn, chapter, _render, fromSource) {
      return fromSource(turn.rendered, (fragment, index) => {
        const diagram = diagrams[chapter][index];
        if (diagram) {
          const [name, height, description] = diagram;
          const captionSource = document.createElement('template');
          captionSource.innerHTML = DOMPurify.sanitize(fragment);
          return [{ widget: 'source-architecture', props: { name, height, description, caption: captionSource.content.textContent.trim() } }];
        }
        const widget = widgets[chapter][index];
        if (widget) return [{ widget, props: {} }];
        const html = DOMPurify.sanitize(fragment, { FORBID_TAGS: ['button', 'input', 'select'] });
        return html ? [{ html, panel: panels[chapter][index] }] : [];
      });
    }
  };
})();
