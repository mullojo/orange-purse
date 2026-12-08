(() => {
  const controls = [
    { key: 'funds', label: 'Available pool funds', min: 1000, max: 1000000, step: 1000, initial: 100000, currency: true },
    { key: 'perBlock', label: 'Support per Value Block', min: 10, max: 500, step: 1, initial: 120, currency: true },
    { key: 'perDay', label: 'Value Blocks filled per day', min: 1, max: 200, step: 1, initial: 20 }
  ];
  const dollars = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
  const whole = new Intl.NumberFormat('en-US');
  const decimal = new Intl.NumberFormat('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 });

  const calculator = {
    setup() {
      const defaults = Object.fromEntries(controls.map(({ key, initial }) => [key, initial]));
      const inputs = Vue.reactive({ ...defaults });
      const results = Vue.computed(() => {
        const blocks = inputs.funds / inputs.perBlock;
        const dailyCapacity = inputs.perBlock * inputs.perDay;
        const days = inputs.funds / dailyCapacity;
        return [
          ['Future Value Blocks', whole.format(Math.floor(blocks))],
          ['Days of supported work', decimal.format(days)],
          ['Daily support capacity', dollars.format(dailyCapacity)],
          ['Months of support', decimal.format(days / 30)]
        ];
      });
      const read = control => (control.currency ? dollars : whole).format(inputs[control.key]);
      const reset = () => Object.assign(inputs, defaults);
      return { controls, inputs, results, read, reset };
    },
    template: `
      <section class="exhibit pool-calculator" id="human-potential" aria-labelledby="pool-calculator-title">
        <h3 id="pool-calculator-title">Human potential calculator</h3>
        <div class="pool-sliders">
          <label v-for="control in controls" :key="control.key">
            <span>{{ control.label }}<output>{{ read(control) }}</output></span>
            <input type="range" :min="control.min" :max="control.max" :step="control.step"
              :aria-label="control.label" :aria-valuetext="read(control)" v-model.number="inputs[control.key]">
          </label>
        </div>
        <dl class="pool-metrics" aria-live="polite">
          <div v-for="[label, value] in results" :key="label"><dt>{{ label }}</dt><dd>{{ value }}</dd></div>
        </dl>
        <p>Assumes constant funding per block, spending rate and currency value, before fees.</p>
        <button type="button" @click="reset">Reset calculator</button>
      </section>`
  };

  window.publicationExhibits = {
    components: { 'human-potential-calculator': calculator },
    ids: ['funding-model-visualization'],
    turnLabels: ['Pool gifts, fund work, and plan what comes next'],
    getBlocks(turn, _chapter, _render, fromSource) {
      return fromSource(turn.rendered, (fragment, index) => index === 15
        ? { widget: 'human-potential-calculator' }
        : { html: DOMPurify.sanitize(fragment) });
    }
  };
})();
