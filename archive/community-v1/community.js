const labels = {
  collection: [
    ['Create', 'Independent designers and makers'],
    ['Cooperate', 'Social Icons and creative partners'],
    ['Regenerate', 'Open purse work, community causes and Human Value Blocks']
  ],
  service: [
    ['Create', 'Service operators and maintenance'],
    ['Cooperate', 'Service and distribution partners'],
    ['Regenerate', 'Human Value Blocks for contributors']
  ],
  project: [
    ['Contributors', 'Human Value Blocks for the people who built and sustained the work'],
    ['Early supporters', 'Proposed reciprocity for those who gave early'],
    ['Ongoing work', 'The project and people carrying it forward']
  ]
};

const card = document.querySelector('.money-card');
const options = card.querySelector('.flow-options');
const amount = card.querySelector('#proceeds');
const rows = card.querySelectorAll('.flow-result > div');
const dollars = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  minimumFractionDigits: 0,
  maximumFractionDigits: 2
});

function updateFlow() {
  const { value: flow } = options.querySelector(':checked');
  const valid = amount.value !== '' && amount.validity.valid;
  const cents = Math.round(amount.valueAsNumber * 100);
  const base = Math.floor(cents / rows.length);
  amount.setAttribute('aria-invalid', String(!valid));

  rows.forEach((row, index) => {
    const [title, description] = labels[flow][index];
    const share = base + Number(index < cents % rows.length);
    row.querySelector('strong').textContent = title;
    row.querySelector('dt span').textContent = description;
    row.querySelector('dd').textContent = valid ? dollars.format(share / 100) : '—';
  });
}

options.addEventListener('change', updateFlow);
amount.addEventListener('input', updateFlow);
options.hidden = false;
card.querySelector('.flow-amount').hidden = false;
updateFlow();

const stage = document.querySelector('.blocks-stage');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      stage.classList.add('in-view');
      observer.disconnect();
    }
  }, { threshold: 0.25 });
  observer.observe(stage);
}

stage.addEventListener('pointermove', event => {
  if (reducedMotion.matches || event.pointerType === 'touch') return;
  const bounds = stage.getBoundingClientRect();
  const horizontal = (event.clientX - bounds.left) / bounds.width - 0.5;
  const vertical = (event.clientY - bounds.top) / bounds.height - 0.5;
  stage.style.setProperty('--tilt-x', `${vertical * -22}deg`);
  stage.style.setProperty('--tilt-y', `${horizontal * 26}deg`);
});

stage.addEventListener('pointerleave', () => {
  stage.style.removeProperty('--tilt-x');
  stage.style.removeProperty('--tilt-y');
});
