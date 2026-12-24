// Radios and native disclosures remain usable without scripting.
(() => {
  const page = document.querySelector('.pm-page');
  if (!page) return;
  const studio = page.querySelector('.pm-studio');
  const inputs = studio.querySelector('.pm-inputs');
  const fields = [...inputs.querySelectorAll('input')];
  const results = studio.querySelectorAll('.pm-results strong');
  const status = studio.querySelector('[role=status]');
  const error = studio.querySelector('#pm-error');
  const format = new Intl.NumberFormat('en-US', {maximumFractionDigits: 2});
  let announcement;
  function calculate() {
    clearTimeout(announcement);
    const [contribution, share, costs, rate] = fields.map(input => {
      if (input.type === 'range') input.previousElementSibling.textContent = input.value + '%';
      input.setAttribute('aria-invalid', String(!input.validity.valid));
      return input.valueAsNumber;
    });
    const invalid = fields.some(input => !input.validity.valid || !Number.isFinite(input.valueAsNumber));
    error.textContent = invalid ? 'Enter amounts from AED 0 to AED 999,999,999 with up to two decimal places.' : '';
    const total = contribution * share / 100;
    const media = Math.max(0, total - costs);
    // Round only for display, retaining precision through the final multiplication.
    [total, media, media * rate / 100].forEach((n, i) => {
      results[i].textContent = invalid ? '—' : n > 0 && n < .005 ? '< AED 0.01' : 'AED ' + format.format(n);
    });
    if (!invalid) announcement = setTimeout(() => {
      status.textContent = [...results].map(el => el.parentElement.firstChild.textContent + ': ' + el.textContent).join('. ');
    }, 450);
  }
  inputs.hidden = false;
  inputs.addEventListener('input', calculate);
  calculate();

  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const once = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      once.unobserve(entry.target);
      entry.target.classList.add('pm-enter');
    }
  });
  page.querySelectorAll('[data-pm-reveal]').forEach(element => once.observe(element));
})();
