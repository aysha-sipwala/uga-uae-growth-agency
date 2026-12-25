// Native radio groups keep arrow navigation and expose selection to assistive technology.
// Without scripting the full set of records remains in document order.
for (const picker of document.querySelectorAll('.lg-picker')) {
  const options = picker.querySelector('.lg-options');
  const panels = picker.querySelectorAll('article');
  function select() {
    const selected = Number(options.querySelector(':checked').value);
    panels.forEach((panel, i) => panel.setAttribute('aria-hidden', String(i !== selected)));
  }
  options.addEventListener('change', select);
  select();
  options.hidden = false;
}

const studio = document.querySelector('.lg-economics');
const inputs = [...studio.querySelectorAll('input')];
const results = studio.querySelectorAll('b');
const message = studio.querySelector('p');
const disclaimer = message.textContent;
const format = new Intl.NumberFormat('en-US', {maximumFractionDigits: 2});
function calculate() {
  if (inputs.some(input => !input.validity.valid)) {
    results.forEach(result => result.textContent = '—');
    message.textContent = 'Complete all four inputs within the stated limits to calculate allowances.';
    return;
  }
  // Scale money to fils and percentages to basis points. Round only at display.
  const [budget, costs, conversion, acceptance] = inputs.map(input => Math.round(input.valueAsNumber * 100));
  const available = Math.max(0, budget - costs);
  const qualified = available * conversion;
  const amounts = [available / 100, qualified / 1e6, qualified * acceptance / 1e10];
  results.forEach((result, i) => result.textContent = 'AED ' + format.format(amounts[i]));
  const note = !available ? 'No advertising allowance remains after included costs. ' :
    !conversion || !acceptance ? 'A zero rate leaves no allowance per raw enquiry. ' : '';
  message.textContent = note + disclaimer;
}
studio.querySelector('fieldset').disabled = false;
studio.addEventListener('input', calculate);
studio.querySelector('button').addEventListener('click', () => {
  inputs.forEach(input => input.value = input.defaultValue);
  calculate();
});
calculate();
