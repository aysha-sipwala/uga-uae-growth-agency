// Keep the four demos independent. Without scripting the examples stay in document order.
for (const studio of document.querySelectorAll('.wd-page [data-demo]')) {
  const demo = studio.dataset.demo;
  const find = selector => studio.querySelector(selector);
  const radio = name => Number(find('input[name="' + name + '"]:checked').value);
  const date = find('[type=date]');
  const displayDate = () => date.valueAsDate
    ? date.valueAsDate.toLocaleDateString('en-GB', { dateStyle: 'long', timeZone: 'UTC' })
    : 'Choose a date';
  let submitted = false;
  let lastView = 0;

  function show(index) {
    find('input[name="venue"][value="' + index + '"]').checked = true;
    render();
    const target = index === 2 ? find('[data-return]') : find('[name=venue]:checked');
    target.focus({ preventScroll: true });
    find('.wd-venue').scrollIntoView({ block: 'center', behavior: 'instant' });
  }

  function render() {
    const index = radio(demo);
    studio.dataset.state = index;
    for (const pane of studio.querySelectorAll('[data-pane]')) {
      pane.setAttribute('aria-hidden', Number(pane.dataset.pane) !== index);
    }
    if (demo === 'venue') {
      if (index !== 2) lastView = index;
      const theatre = radio('arrangement') === 1;
      studio.dataset.layout = theatre ? 'theatre' : 'dinner';
      find('[data-capacity]').textContent = theatre ? '96 guests · 6 rows of 16' : '80 guests · 8 tables of 10';
      find('[data-request]').textContent = (theatre ? 'Theatre' : 'Seated dinner') + ' · ' + displayDate();
      find('[data-status]').textContent = submitted ? 'Simulated enquiry complete' : 'Confirmation preview';
      find('[data-enquire]').disabled = !date.valueAsDate;
    }
    if (demo === 'language') {
      const room = find('select');
      const garden = room.selectedIndex === 1;
      find('[data-name="0"]').textContent = room.value;
      find('[data-name="1"]').textContent = garden ? 'قاعة الحديقة' : 'قاعة النور';
      for (const code of studio.querySelectorAll('[data-code]')) code.textContent = garden ? 'AD-G02' : 'AD-H01';
      for (const day of studio.querySelectorAll('[data-day]')) {
        day.textContent = date.value ? date.value.split('-').reverse().join('/') : '—';
      }
      find('[data-keep]').textContent = room.value + ' · ' + displayDate();
      find('[data-fallback]').hidden = !find('[type=checkbox]').checked;
    }
  }

  if (demo === 'venue') {
    find('[data-enquire]').addEventListener('click', () => {
      submitted = true;
      show(2);
    });
    find('[data-return]').addEventListener('click', () => show(lastView));
    find('[data-reset]').addEventListener('click', () => {
      submitted = false;
      date.value = date.defaultValue;
      find('[name=arrangement]').checked = true;
      show(0);
    });
  }
  studio.addEventListener('input', event => {
    if (event.target === date || event.target.name === 'arrangement') submitted = false;
    render();
  });
  window.addEventListener('pageshow', render);
  render();
}
