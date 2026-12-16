const seats = document.querySelectorAll('.energy-seat input');
const energyPanel = document.querySelector('.circle-energy');

seats.forEach(seat => {
  seat.disabled = false;
  seat.addEventListener('change', () => {
    const palette = seat.parentElement.style;
    energyPanel.style.setProperty('--energy-tone', palette.getPropertyValue('--tone'));
    energyPanel.style.setProperty('--energy-shade', palette.getPropertyValue('--shade'));
    energyPanel.querySelector('strong').textContent = seat.getAttribute('aria-label');
    energyPanel.querySelector('p').textContent = seat.dataset.story;
  });
});

const examples = {
  collection: {
    amount: '900',
    source: 'Collection proceeds',
    context: 'Start with what’s left after agreed production, fulfillment and selling costs, then split the available proceeds.',
    destinations: [
      ['Create', 'Independent designers and makers'],
      ['Cooperate', 'Social Icons and creative partners'],
      ['Regenerate', 'Open purse work, community causes and Human Value Blocks']
    ]
  },
  service: {
    amount: '12',
    source: 'Annual Satellite service',
    context: 'Imagine a $12 annual Satellite service. Its operations share would need to cover ongoing hosting, support and maintenance.',
    destinations: [
      ['Create', 'Service operators and maintenance'],
      ['Cooperate', 'Service and distribution partners'],
      ['Regenerate', 'Human Value Blocks for contributors']
    ]
  },
  project: {
    amount: '1000',
    source: 'Available project funds',
    context: 'Imagine a project allocating surplus after its costs and commitments. One share recognizes early givers through the proposed Shape A model below.',
    destinations: [
      ['Contributors', 'Human Value Blocks for people who built and sustained the work'],
      ['Early givers', 'Proposed Shape A reciprocity for early givers'],
      ['Ongoing work', 'The project and the people carrying it forward']
    ]
  }
};

const card = document.querySelector('.money-card');
const options = card.querySelector('.flow-options');
const amount = card.querySelector('#proceeds');
const rows = card.querySelectorAll('.flow-result > div');
const stacks = document.querySelectorAll('.stack');
const stackAmounts = document.querySelectorAll('.stack-amounts > div');
const graphic = document.querySelector('.flow-graphic');
const blockScale = document.querySelector('.block-scale');
const source = document.querySelector('.flow-source');
const tokens = document.querySelectorAll('.flow-tokens circle');
const traceButton = document.querySelector('.flow-button');
const shareButton = document.querySelector('.share-button');
const status = document.querySelector('.flow-status');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const dollars = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  trailingZeroDisplay: 'stripIfInteger'
});
const number = new Intl.NumberFormat('en-US');
const blockCents = 10000;
const svgNamespace = 'http://www.w3.org/2000/svg';

const params = new URLSearchParams(location.search);
const linkedFlow = params.get('flow');
if (Object.hasOwn(examples, linkedFlow)) {
  options.querySelector(`input[value="${linkedFlow}"]`).checked = true;
  const linkedAmount = params.get('amount');
  if (/^\d{1,10}(?:\.\d{1,2})?$/.test(linkedAmount ?? '') && Number(linkedAmount) <= Number(amount.max)) {
    examples[linkedFlow].amount = linkedAmount;
  }
}

function selectedFlow() {
  return options.querySelector(':checked').value;
}

function drawStacks(shares) {
  const largestShare = Math.max(...shares);
  let blocksPerCube = 1;
  while (largestShare > 100 * blockCents * blocksPerCube) blocksPerCube *= 10;

  const cubeCents = blockCents * blocksPerCube;
  const largestCount = Math.ceil(largestShare / cubeCents);
  const columns = largestCount <= 4 ? 1 : Math.ceil(Math.sqrt(largestCount / 1.6));
  const levels = Math.max(1, Math.ceil(largestCount / columns));
  const edge = 24;
  const spacing = edge * Math.sqrt(3) + 6;
  const height = largestCount <= 4 ? 250 : 282;
  const scale = Math.min(1.26, 163 / (spacing * columns), (height - 121) / (edge * (levels + 1)));
  graphic.setAttribute('viewBox', `0 0 600 ${height}`);
  blockScale.textContent = blocksPerCube === 1
    ? '1 full cube = $100'
    : `1 full cube = ${number.format(blocksPerCube)} blocks (${dollars.format(cubeCents / 100)})`;

  stacks.forEach((stack, index) => {
    const share = shares[index];
    const full = Math.floor(share / cubeCents);
    const partial = (share % cubeCents) / cubeCents;
    const count = full + Number(partial > 0);
    const width = Math.min(count, columns);
    const fragment = document.createDocumentFragment();

    for (let cell = 0; cell < count; cell++) {
      const x = 100 + index * 200 + (cell % columns - (width - 1) / 2) * spacing * scale;
      const y = height - 9 - (Math.floor(cell / columns) + 2) * edge * scale;
      const cube = document.createElementNS(svgNamespace, 'g');
      cube.setAttribute('transform', `translate(${x} ${y}) scale(${scale})`);
      const outline = document.createElementNS(svgNamespace, 'use');
      outline.setAttribute('href', '#stack-cube');
      cube.append(outline);

      if (cell === full) {
        outline.setAttribute('class', 'cube-outline');
        const fill = document.createElementNS(svgNamespace, 'g');
        fill.setAttribute('clip-path', 'url(#cube-clip)');
        const filled = document.createElementNS(svgNamespace, 'use');
        filled.setAttribute('href', '#stack-cube');
        filled.setAttribute('transform', `translate(0 ${edge * (1 - partial)})`);
        fill.append(filled);
        cube.append(fill);
      }

      fragment.append(cube);
    }
    stack.replaceChildren(fragment);
    stack.dataset.funded = String(share > 0);
  });
}

function updateFlow() {
  const example = examples[selectedFlow()];
  const valid = amount.value !== '' && amount.validity.valid;
  const cents = valid ? Math.round(amount.valueAsNumber * 100) : 0;
  const base = Math.floor(cents / rows.length);
  const shares = Array.from(rows, (_, index) => base + Number(index < cents % rows.length));

  amount.setAttribute('aria-invalid', String(!valid));
  source.querySelector('span').textContent = example.source;
  source.querySelector('strong').textContent = valid ? dollars.format(cents / 100) : '—';
  card.querySelector('#flow-context').textContent = example.context;
  traceButton.disabled = cents === 0;
  shareButton.disabled = !valid;
  status.textContent = valid ? '' : 'Enter an amount from $0 to $1 billion with up to two decimal places.';

  rows.forEach((row, index) => {
    const [title, description] = example.destinations[index];
    const share = shares[index];
    const blocks = Math.floor(share / blockCents);
    const remainder = share % blockCents;
    const display = valid ? dollars.format(share / 100) : '—';
    row.querySelector('strong').textContent = title;
    row.querySelector('dt span').textContent = description;
    row.querySelector('dd').textContent = display;
    stackAmounts[index].querySelector('span').textContent = title;
    stackAmounts[index].querySelector('strong').textContent = display;
    const count = `${number.format(blocks)} ${blocks === 1 ? 'block' : 'blocks'}`;
    stackAmounts[index].querySelector('small').textContent =
      valid ? count + (remainder ? ` + ${dollars.format(remainder / 100)}` : '') : '';
  });
  drawStacks(shares);
}

function loadFlow() {
  amount.value = examples[selectedFlow()].amount;
  updateFlow();
}

options.addEventListener('change', loadFlow);
amount.addEventListener('input', () => {
  examples[selectedFlow()].amount = amount.value;
  updateFlow();
});

traceButton.addEventListener('click', () => {
  status.textContent = 'Example split. ' + [...rows].map(row =>
    row.querySelector('dd').textContent + ' to ' + row.querySelector('strong').textContent
  ).join(', ') + '.';

  if (reducedMotion.matches) return;
  tokens.forEach((token, index) => {
    if (stacks[index].dataset.funded === 'true') {
      token.querySelectorAll('animate, animateMotion').forEach(animation => animation.beginElement?.());
      stacks[index].animate([{ opacity: 1 }, { opacity: 0.55 }, { opacity: 1 }], { duration: 400, delay: 650 });
    }
  });
});

shareButton.addEventListener('click', async () => {
  const target = new URL(location.protocol === 'file:' ? document.querySelector('link[rel="canonical"]').href : location.href);
  target.search = '';
  target.searchParams.set('flow', selectedFlow());
  target.searchParams.set('amount', String(amount.valueAsNumber));
  target.hash = 'money';

  try {
    await navigator.clipboard.writeText(target.href);
    status.textContent = 'Example link copied.';
  } catch {
    const field = document.createElement('input');
    field.type = 'url';
    field.readOnly = true;
    field.value = target.href;
    field.setAttribute('aria-label', 'Example link to copy');
    status.replaceChildren(field);
    field.select();
  }
});

options.hidden = false;
card.querySelector('.flow-amount').hidden = false;
document.querySelector('.flow-actions').hidden = false;
loadFlow();
