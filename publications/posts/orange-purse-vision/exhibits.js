(() => {
  const populations = { 2026: 4.129e9, 2036: 4.460e9 };
  const defaults = { year: 2036, participation: 50, annualMoney: 5000, allocation: 20, growth: 5, share: 2 };
  const controls = [
    { key: 'participation', label: 'Participation', min: 0, max: 100, step: 1 },
    { key: 'annualMoney', label: 'Average annual money received', min: 100, max: 30000, step: 100 },
    { key: 'allocation', label: 'Allocation to Bitcoin', min: 0, max: 50, step: 1 },
    { key: 'growth', label: 'Annual growth in money received', min: 0, max: 15, step: 1 },
    { key: 'share', label: 'Bitcoin allocation shared with causes', min: 0, max: 20, step: 1 }
  ];
  const dollars = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
  const whole = new Intl.NumberFormat('en-US');
  const money = value => {
    const unit = [[1e12, 'T'], [1e9, 'B'], [1e6, 'M']].find(([scale]) => value >= scale);
    return unit ? '$' + (value / unit[0]).toFixed(2) + unit[1] : dollars.format(value);
  };

  const simulator = {
    setup() {
      const scenario = Vue.reactive({ ...defaults });
      const results = Vue.computed(() => {
        const participants = populations[scenario.year] * scenario.participation / 100;
        const perPerson = scenario.annualMoney * scenario.allocation / 100;
        const annual = participants * perPerson;
        const factor = 1 + scenario.growth / 100;
        let cumulative = 0;
        for (let year = 0; year < 10; year++) cumulative += annual * factor ** year;
        return [
          ['Annual Bitcoin allocation', money(annual)],
          ['Participants', participants >= 1e9 ? (participants / 1e9).toFixed(3) + 'B' : whole.format(participants)],
          ['Annual savings per person', dollars.format(perPerson)],
          ['10-year cumulative allocation', money(cumulative)],
          ['Annual collective funding', money(annual * scenario.share / 100)]
        ];
      });
      const formatControl = key => key === 'annualMoney' ? dollars.format(scenario[key]) : scenario[key] + '%';
      const reset = () => Object.assign(scenario, defaults);
      return { populations, scenario, results, controls, formatControl, reset };
    },
    template: `
      <section class="exhibit vision-simulator" id="economy-simulator" aria-labelledby="simulator-title">
        <h3 id="simulator-title">🍊 Orange Economy Simulator</h3>
        <fieldset class="vision-population">
          <legend>Population baseline</legend>
          <label v-for="(_, year) in populations" :key="year">
            <input type="radio" name="vision-year" :value="Number(year)" v-model="scenario.year">
            {{ year }} population
          </label>
        </fieldset>
        <div class="vision-sliders">
          <label v-for="control in controls" :key="control.key">
            <span>{{ control.label }}<output>{{ formatControl(control.key) }}</output></span>
            <input type="range" :min="control.min" :max="control.max" :step="control.step"
              :aria-label="control.label" :aria-valuetext="formatControl(control.key)" v-model.number="scenario[control.key]">
          </label>
        </div>
        <dl class="vision-results" aria-live="polite">
          <div v-for="[label, value] in results" :key="label"><dt>{{ label }}</dt><dd>{{ value }}</dd></div>
        </dl>
        <p>Illustrative model with constant participation and savings rates. No assumed Bitcoin price appreciation, withdrawals, fees or investment returns. Collective funding is included within the Bitcoin allocation, not additional to it.</p>
        <button type="button" @click="reset">Reset scenario</button>
      </section>`
  };

  window.publicationExhibits = {
    components: { 'orange-economy': simulator },
    ids: ['bitcoin-purse-vision'],
    turnLabels: ['Women, Bitcoin, and a decade of growth'],
    getBlocks(turn, _chapter, _render, fromSource) {
      return fromSource(turn.rendered, (fragment, index) => {
        if (index === 38) return { widget: 'orange-economy' };
        return fragment ? { html: DOMPurify.sanitize(fragment) } : [];
      });
    }
  };
})();
