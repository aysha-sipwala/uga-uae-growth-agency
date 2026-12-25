(() => {
  const page = document.querySelector('.cro-page');
  page.querySelector('.cr-journey').classList.add('cr-run');

  const studio = page.querySelector('.cr-diagnostic');
  const options = studio.querySelector('.cr-options');
  const scenarios = [...studio.querySelectorAll('article')];
  function investigate() {
    const selected = Number(options.querySelector(':checked').value);
    scenarios.forEach((scenario, i) => scenario.setAttribute('aria-hidden', String(i !== selected)));
  }
  options.addEventListener('change', investigate);
  investigate();
  options.hidden = false;
  studio.classList.add('cr-ready');

  const calculator = page.querySelector('.cr-calc');
  const controls = [...calculator.querySelectorAll('input')];
  const [requiredBar, availableBar] = calculator.querySelectorAll('.cr-bar');
  const error = calculator.querySelector('#cr-error');
  const reset = calculator.querySelector('button');
  const display = new Intl.NumberFormat('en-US', {maximumFractionDigits: 3});
  const results = Object.fromEntries([...calculator.querySelectorAll('[data-result]')].map(e => [e.dataset.result, e]));

  // Two independent proportions, two-sided 95% confidence and 80% power.
  function samplePerVersion(a, b) {
    const mean = (a + b) / 2;
    const nullTerm = 1.959964 * Math.sqrt(2 * mean * (1 - mean));
    const alternative = 0.841621 * Math.sqrt(a * (1 - a) + b * (1 - b));
    return Math.ceil((nullTerm + alternative) ** 2 / (b - a) ** 2);
  }

  function estimate() {
    const [baseline, relative, visitors, weeks] = controls.map(e => e.valueAsNumber);
    const invalid = controls.findIndex(e => !e.validity.valid);
    controls.forEach(e => e.setAttribute('aria-invalid', String(!e.validity.valid)));
    error.textContent = invalid < 0 ? '' : [
      'Use 1 to 30% in steps of 0.5.',
      'Use 5 to 50% in steps of 5.',
      'Enter 1 to 100,000,000 eligible visitors per week as a whole number.',
      'Enter a whole number of weeks from 2 to 26.'
    ][invalid];
    for (const e of Object.values(results)) e.textContent = '';
    results.decision.hidden = invalid >= 0;
    requiredBar.hidden = availableBar.hidden = invalid >= 0;
    if (invalid === 0 || invalid === 1) return;

    const a = baseline / 100;
    const b = a * (1 + relative / 100);
    const n = samplePerVersion(a, b);
    const delta = display.format((b - a) * 100);
    results.a.textContent = baseline + '%';
    results.b.textContent = display.format(b * 100) + '%';
    results.delta.textContent = delta + ' percentage point' + (delta === '1' ? '' : 's') + ' · ' + relative + '% relative';
    results.each.textContent = display.format(n);
    results.total.textContent = display.format(2 * n);
    if (controls[3].validity.valid) results.window.textContent = weeks + ' weeks';
    if (invalid >= 0) return;

    const duration = 2 * n / visitors;
    results.weeks.textContent = duration < 0.1 ? 'Less than 0.1 weeks' : duration.toFixed(1) + ' weeks';
    const scale = Math.max(duration, weeks);
    requiredBar.style.width = 100 * duration / scale + '%';
    availableBar.style.width = 100 * weeks / scale + '%';
    results.decision.textContent = duration <= weeks ? 'Potentially feasible.' : 'Consider an audit first.';
  }
  calculator.querySelector('fieldset').disabled = false;
  reset.hidden = false;
  reset.addEventListener('click', () => {
    controls.forEach(e => e.value = e.defaultValue);
    estimate();
  });
  calculator.addEventListener('input', estimate);
  estimate();
})();
