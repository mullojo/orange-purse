(() => {
  const { profile, directory, ecosystem, requirements } = window.quantumExhibitData;
  const numbers = new Intl.NumberFormat('en-US');
  const recordChoices = [
    [1000, '1 thousand records'], [1e6, '1 million records'],
    [1e9, '1 billion records'], [1e12, '1 trillion records']
  ];
  const anchorIntervals = [[10, '10 min'], [60, '1 hour'], [1440, '1 day']];
  const levels = ['Q0', 'Q1', 'Q2', 'Q3', 'Q4', 'Q5'];

  const anchor = {
    setup() {
      const records = Vue.ref(1e12);
      const interval = Vue.ref(10);
      const siblings = Vue.computed(() => Math.ceil(Math.log2(records.value)));
      const anchorsPerDay = Vue.computed(() => 1440 / interval.value);
      return { recordChoices, anchorIntervals, records, interval, siblings, anchorsPerDay, numbers };
    },
    template: `
      <section id="bitcoin-anchor" class="exhibit q-widget">
        <h3>Bitcoin Anchor simulator</h3>
        <p>Illustrative binary Merkle tree using SHA-256 and one root per anchor.</p>
        <img src="anchor-tree.svg" alt="An illustrative Merkle tree combines records into a 32-byte root anchored to Bitcoin." width="320" height="156" loading="lazy">
        <fieldset><legend>Records per anchor</legend><div class="q-choices">
          <label v-for="[amount, label] in recordChoices" :key="amount"><input type="radio" :value="amount" name="records-per-anchor" v-model="records">{{ label }}</label>
        </div></fieldset>
        <fieldset><legend>Anchoring interval</legend><div class="q-choices">
          <label v-for="[amount, label] in anchorIntervals" :key="amount"><input type="radio" :value="amount" name="anchor-interval" v-model="interval">{{ label }}</label>
        </div></fieldset>
        <dl class="q-results" aria-live="polite">
          <div><dt>Records per commitment</dt><dd>{{ numbers.format(records) }}</dd></div>
          <div><dt>On-chain root payload</dt><dd>32 bytes</dd></div>
          <div><dt>Individual Merkle branch</dt><dd>{{ numbers.format(siblings * 32) }} B</dd><dd class="q-note">{{ siblings }} sibling hashes</dd></div>
          <div><dt>Anchors per day</dt><dd>{{ numbers.format(anchorsPerDay) }}</dd></div>
          <div><dt>Theoretical records committed per day</dt><dd>{{ numbers.format(records * anchorsPerDay) }}</dd></div>
        </dl>
        <p class="q-note">This illustrates commitment compression, not actual processing throughput. It excludes transaction overhead, signatures, Bitcoin inclusion proofs, proof storage, data availability and network costs.</p>
      </section>`
  };

  const safety = {
    setup() {
      const defaults = profile.map(([, , level]) => Number(level.slice(1)));
      const ratings = Vue.ref([...defaults]);
      const weakest = Vue.computed(() => Math.min(...ratings.value));
      const q3Count = Vue.computed(() => ratings.value.filter(level => level >= 3).length);
      const reset = () => { ratings.value = [...defaults]; };
      return { profile, levels, ratings, weakest, q3Count, reset };
    },
    template: `
      <section id="quantum-profile" class="exhibit q-widget">
        <h3><span aria-hidden="true">₿</span> Orange Grid</h3>
        <p>Illustrative target profile — not an audit of current software</p>
        <dl class="q-results" aria-live="polite">
          <div><dt>Weakest essential component</dt><dd><span class="q-badge" :data-q-level="levels[weakest]">{{ levels[weakest] }}</span></dd></div>
          <div><dt>Components at Q3 or above</dt><dd>{{ q3Count }} / {{ profile.length }}</dd></div>
        </dl>
        <div class="q-profile">
          <label v-for="([name, detail], i) in profile" :key="name">
            <span><strong>{{ name }}</strong><small>{{ detail }}</small></span>
            <select :aria-label="name + ' quantum level'" :data-q-level="levels[ratings[i]]" v-model.number="ratings[i]">
              <option v-for="(level, number) in levels" :key="level" :value="number">{{ level }}</option>
            </select>
          </label>
        </div>
        <p class="q-note">Select a level on any row to explore how individual upgrades change the overall safety profile.</p>
        <button type="button" @click="reset">Reset target profile</button>
      </section>`
  };

  const directoryAnchorIds = ['hashing', 'signatures', 'key-establishment', 'randomness',
    'encryption', 'derivation', 'merkle-proofs', 'signed-batches', 'hybrid-cryptography',
    'signed-records', 'key-rotation', 'planned-preview'];
  const playground = {
    setup() {
      const filter = Vue.ref('');
      const rows = directory.map(([name, detail, ...tags], index) => ({
        name, detail, tags, href: '../../../playground/index.html#' + directoryAnchorIds[index]
      }));
      const visible = Vue.computed(() => rows.filter(row => !filter.value ||
        row.tags.some(tag => tag.replace('*', '') === filter.value)));
      return { filter, visible, levels };
    },
    template: `
      <section id="quantum-playground-map" class="exhibit q-widget">
        <h3>Quantum Playground</h3><p>Proposed classification · December 7, 2026</p>
        <dl class="q-results">
          <div><dt>Live experiments</dt><dd>11</dd></div><div><dt>Q3 coverage</dt><dd>10</dd></div><div><dt>Planned</dt><dd>1</dd></div>
        </dl>
        <p class="q-note">Q3 coverage includes scoped and conditional demonstrations, not complete systems.</p>
        <label class="q-filter">Filter by quantum level
          <select :data-q-level="filter || null" v-model="filter"><option value="">All experiments</option>
            <option v-for="level in [...levels, 'N/A']" :key="level">{{ level }}</option>
          </select>
        </label>
        <p v-if="!visible.length" role="status">No experiments at this level in the source snapshot.</p>
        <ul v-else class="q-directory">
          <li v-for="row in visible" :key="row.name"><a :href="row.href">{{ row.name }}</a><p>{{ row.detail }}</p>
            <span v-for="tag in row.tags" :key="tag" class="q-tag" :data-q-level="tag.replace('*', '')">{{ tag }}</span></li>
        </ul>
        <p class="q-note">Filter by quantum level or select an experiment to open it. * Planned target.</p>
      </section>`
  };

  const ecosystemDirectory = {
    setup() {
      const filter = Vue.ref('');
      const filters = [['', 'All'], ['Q3', 'Q3'], ['Q4*', 'Q4 candidates']];
      const visible = Vue.computed(() => ecosystem.filter(([, , level]) => !filter.value || level === filter.value));
      return { filter, filters, visible };
    },
    template: `
      <section class="exhibit q-widget">
        <h3>Quantum Levels — ecosystem directory</h3>
        <dl class="q-results">
          <div><dt>Q3 examples</dt><dd>6</dd></div>
          <div><dt>Q4 candidates</dt><dd>7</dd></div>
          <div><dt>Verified Q5</dt><dd>0</dd></div>
        </dl>
        <div class="q-choices" role="group" aria-label="Filter ecosystem examples">
          <button v-for="[value, label] in filters" :key="label" type="button" :aria-pressed="filter === value" @click="filter = value">{{ label }}</button>
        </div>
        <ul class="q-directory">
          <li v-for="[name, scope, level, technology, evidence] in visible" :key="name">
            <strong>{{ name }}</strong><p>{{ scope }}</p>
            <span class="q-tag" :data-q-level="level.replace('*', '')">{{ level }}</span>
            <p>{{ technology }}</p><p class="q-note">{{ evidence }}</p>
          </li>
        </ul>
        <p class="q-note">Selected examples from this research, not worldwide totals. Q4* means candidate for the stated system boundary, not an independently verified rating.</p>
      </section>`
  };

  const assessment = {
    setup() {
      const checked = Vue.ref([]);
      const [q4, q5] = requirements;
      const total = q4.items.length + q5.items.length;
      const level = Vue.computed(() => {
        if (!q4.items.every(item => checked.value.includes(item))) return '';
        return q5.items.every(item => checked.value.includes(item)) ? 'Q5' : 'Q4';
      });
      const reset = () => { checked.value = []; };
      return { checked, level, requirements, reset, total };
    },
    template: `
      <section class="exhibit q-widget">
        <h3>Quantum Safety Assessment</h3>
        <p>Evaluate a defined system boundary. Mark only requirements supported by evidence.</p>
        <div class="q-assessment-result" aria-live="polite">
          <span class="q-note">Assessment result</span>
          <strong><span v-if="level" class="q-level" :data-q-level="level">{{ level }}</span>{{ level ? ' requirements supported' : 'Q4 not yet established' }}</strong>
          <span>{{ checked.length }} of {{ total }} requirements supported</span>
        </div>
        <fieldset v-for="group in requirements" :key="group.label" class="q-assessment-tasks">
          <legend>{{ group.label }}</legend>
          <label v-for="item in group.items" :key="item"><input type="checkbox" :value="item" v-model="checked">{{ item }}</label>
        </fieldset>
        <button type="button" @click="reset">Reset assessment</button>
        <p class="q-note">Illustrative self-assessment, not a security certification. Requirements that do not apply must be justified within the threat model.</p>
      </section>`
  };

  window.publicationExhibits = {
    components: {
      'bitcoin-anchor-simulator': anchor, 'quantum-safety-profile': safety, 'quantum-playground-map': playground,
      'quantum-ecosystem-directory': ecosystemDirectory, 'quantum-safety-assessment': assessment
    },
    ids: ['bitcoin-layer-2', 'playground-levels', 'q-shorthand', 'q4-and-q5'],
    turnLabels: ['Bitcoin links and the Q0–Q5 framework', 'A quantum-level map of the Playground', 'Resilient, ready, and post-quantum', 'Real-world Q4 and Q5 examples'],
    getBlocks(turn, chapter, _render, fromSource) {
      return fromSource(turn.rendered, (fragment, index) => {
        if (chapter === 0 && index === 123) return { widget: 'bitcoin-anchor-simulator' };
        if (chapter === 0 && index === 136) return { widget: 'quantum-safety-profile' };
        if (chapter === 1 && index === 10) return { widget: 'quantum-playground-map' };
        if (chapter === 3 && index === 109) return { widget: 'quantum-ecosystem-directory' };
        if (chapter === 3 && index === 150) return { widget: 'quantum-safety-assessment' };
        return fragment ? { html: DOMPurify.sanitize(fragment) } : [];
      });
    }
  };
})();
