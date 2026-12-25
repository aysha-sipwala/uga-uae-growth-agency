// Keep every alternative readable until its controls are ready.
for (const studio of document.querySelectorAll('.bs-page [data-studio]')) {
  const inputs = [...studio.querySelectorAll('input')];
  const [previous, next] = studio.querySelectorAll('button');
  const checks = studio.dataset.studio === 'checks';
  function render() {
    const index = checks
      ? Number(inputs[0].checked) + 2 * Number(inputs[1].checked)
      : inputs.findIndex(input => input.checked);
    studio.dataset.state = index;
    for (const view of studio.querySelectorAll('[data-view]')) {
      view.setAttribute('aria-hidden', Number(view.dataset.view) !== index);
    }
    if (previous) {
      previous.disabled = index === 0;
      next.disabled = index === inputs.length - 1;
    }
  }
  for (const button of studio.querySelectorAll('button')) {
    button.addEventListener('click', () => {
      const index = inputs.findIndex(input => input.checked);
      inputs[index + (button === next ? 1 : -1)]?.click();
      if (button.disabled) (button === next ? previous : next).focus();
    });
  }
  studio.addEventListener('change', render);
  window.addEventListener('pageshow', render);
  render();
}
