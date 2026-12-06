(() => {
  const initialBudget = [
    ['Orange Purse engineering', 100000],
    ['Orange Grid protocol R&D', 150000],
    ['Shared cryptography libraries', 100000],
    ['Independent security review', 100000],
    ['Documentation and education', 50000]
  ];
  const workstreams = [
    ['Orange Purse & migration tooling', 0.25],
    ['Orange Grid protocol engineering', 0.30],
    ['Shared PQ cryptography libraries', 0.15],
    ['New Web & Satellites', 0.15],
    ['Independent review & verification', 0.15]
  ];
  const targets = [
    { label: '$500K', value: 500000 },
    { label: '$1M', value: 1000000 },
    { label: '$2M', value: 2000000 }
  ];
  const dollars = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
  });
  const units = new Intl.NumberFormat('en-US');

  const budgetChart = {
    props: { interactive: Boolean },
    setup(props) {
      const target = Vue.ref(props.interactive ? 1000000 : 500000);
      const rows = Vue.computed(() => props.interactive
        ? workstreams.map(([name, share]) => [name, Math.round(target.value * share)])
        : initialBudget);
      const max = Vue.computed(() => Math.max(...rows.value.map(([, value]) => value)));
      return { target, rows, max, targets, dollars, units };
    },
    template: `
      <figure class="exhibit funding-budget" :id="interactive ? 'funding-budget' : 'initial-budget'">
        <h3 class="eyebrow" :id="interactive ? 'funding-budget-title' : 'initial-budget-title'">
          {{ interactive ? 'Illustrative funding target' : 'Proposed 12-month development budget' }}
        </h3>
        <fieldset v-if="interactive" class="chart-options funding-options" aria-labelledby="funding-budget-title">
          <label v-for="option in targets" :key="option.value">
            <input type="radio" name="funding-target" v-model="target" :value="option.value">
            <span>{{ option.label }}</span>
          </label>
        </fieldset>
        <div :aria-live="interactive ? 'polite' : undefined">
          <p class="funding-total">{{ dollars.format(target) }}</p>
          <ul class="funding-bars" role="list">
            <li v-for="[name, amount] in rows" :key="name">
              <div class="bar-label"><span>{{ name }}</span><strong>{{ dollars.format(amount) }}</strong></div>
              <div class="bar-track" aria-hidden="true"><div class="bar" :style="{ width: (amount / max * 100) + '%' }"></div></div>
            </li>
          </ul>
          <div class="funding-metrics">
            <div v-if="interactive">
              <span>Equivalent funding at $100 per Human Value Block</span>
              <strong>{{ units.format(target / 100) }} blocks</strong>
            </div>
            <template v-else>
              <div><span>Equivalent at $100 per block</span><strong>5,000</strong><span>Human Value Blocks</span></div>
              <div><span>Development model</span><strong>Open source</strong><span>Globally collaborative</span></div>
            </template>
          </div>
        </div>
        <figcaption v-if="interactive">Proposed budget allocation, not committed funding. Audit and infrastructure expenditures would need separate accounting from contributed human work.</figcaption>
      </figure>`
  };

  const panels = [
    { 3: 'funding-overview', 7: 'funding-cards', 11: 'architecture' },
    { 4: 'funding-timeline', 8: 'funding-cards', 12: 'funding-cards', 19: 'funding-cards', 45: 'funding-follow-up', 46: 'funding-follow-up' }
  ];

  function formatPanel(fragment, panel, id) {
    const source = document.createElement('template');
    source.innerHTML = DOMPurify.sanitize(fragment);
    const root = source.content.firstElementChild;
    if (id) root.id = id;
    if (panel === 'funding-overview') {
      const amounts = [...root.querySelectorAll(':scope > h1')];
      for (const amount of amounts) {
        const card = document.createElement('div');
        const headline = amount.nextElementSibling;
        const description = headline.nextElementSibling;
        amount.before(card);
        card.append(amount, headline, description);
      }
    }
    return source.innerHTML;
  }

  window.publicationExhibits = {
    components: { 'budget-chart': budgetChart },
    ids: ['initial-funding', 'expanded-funding'],
    turnLabels: ['Bitcoin funding targets', 'New funding routes and roadmap'],
    interactiveId: 'funding-budget',
    getBlocks(turn, index, _render, fromSource) {
      return fromSource(turn.rendered, (fragment, block) => {
        if (index === 0 && block === 15) return { widget: 'budget-chart' };
        if (index === 1 && block === 27) return { widget: 'budget-chart', props: { interactive: true } };
        if (index === 1 && block === 22) return {
          html: '<figure id="readiness-frame" class="exhibit readiness-frame"><img class="satellite-diagram" src="diagrams/readiness-frame.svg" width="340" height="294" loading="lazy" alt="Post-Quantum Readiness: Orange Purse and Orange Grid connect to shared New Web post-quantum cryptography, New Web Satellites, and AI-assisted security."></figure>'
        };
        const panel = panels[index][block];
        const id = index === 0 && block === 5 ? 'funding-targets' : undefined;
        return { html: formatPanel(fragment, panel, id), panel };
      });
    }
  };
})();
