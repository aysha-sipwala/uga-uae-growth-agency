(() => {
  const root = document.querySelector('.crm-page');
  if (!root) return;
  const get = selector => root.querySelector(selector);
  const checked = id => get('#crm-' + id).checked;
  const set = (selector, text) => {
    const el = get(selector);
    if (el.textContent !== text) el.textContent = text;
  };

  // Each group owns its selection, including those nested in the adoption journey.
  function select(input) {
    const key = input.name;
    const index = Number(input.value);
    root.querySelectorAll('[data-panes="' + key + '"]').forEach(group => {
      [...group.children].forEach((panel, i) => {
        panel.setAttribute('aria-hidden', String(i !== index));
      });
    });
    const targets = {
      checkpoint: '.crm-route > div',
      decision: '.crm-balance > div',
      mapping: '.crm-map > div:not(:first-child)'
    };
    if (targets[key]) {
      root.querySelectorAll(targets[key]).forEach((item, i) => item.classList.toggle('is-active', i === index));
    }
    if (key === 'decision') get('.crm-balance').classList.toggle('is-change', index === 1);
    if (key === 'import') get('.crm-compare').classList.toggle('is-done', index === 1);
    if (key === 'source') get('.crm-source').classList.toggle('is-done', index === 1);
    if (key === 'automation') get('.crm-mail').classList.toggle('is-active', index === 3);
  }

  // Stack non-announced text samples under short results so wrapping never moves the controls.
  function reserve(selector, samples) {
    const result = get(selector);
    const slot = document.createElement(result.localName === 'div' ? 'div' : 'span');
    slot.className = 'crm-reserve';
    result.before(slot);
    slot.append(result);
    for (const [message, title] of samples) {
      const sample = document.createElement(result.localName === 'small' ? 'small' : 'span');
      sample.setAttribute('aria-hidden', 'true');
      if (title) {
        const heading = document.createElement('strong');
        heading.textContent = title;
        sample.append(heading);
      }
      sample.append(message);
      slot.append(sample);
    }
  }

  const evidence = ['copy', 'conversation', 'next'];
  function updateEvidence() {
    const missing = evidence.filter(key => !checked(key));
    const names = {copy: 'quotation copy', conversation: 'customer conversation', next: 'next action'};
    const ready = missing.length === 0;
    const pipeline = get('.crm-pipeline');
    pipeline.classList.toggle('is-missing', !checked('copy'));
    pipeline.classList.toggle('is-done', ready);
    set('.crm-pipeline > div:first-child span', checked('copy') ? 'Copy recorded' : 'Copy missing');
    set('.crm-pipeline > div:last-child span', ready ? 'Evidence gate satisfied' : 'Blocked');
    const status = get('#crm-evidence');
    status.querySelector('strong').textContent = !checked('copy') ? 'Quotation evidence missing' :
      ready ? 'Quote discussed' : 'Quote sent';
    status.lastChild.textContent = ready ? 'All three requirements are recorded in this example.' :
      'Missing evidence: ' + missing.map(key => names[key]).join(', ') + '.';
  }

  function updateChecks(id) {
    if (evidence.includes(id)) updateEvidence();
    if (id === 'booked') {
      set('#crm-send', checked(id) ? 'Further booking invitations suppressed' : 'Send relevant scheduled messages');
      set('#crm-invite', checked(id) ?
        'A meeting is booked. Another invitation is unnecessary. Other agreed messages can continue.' :
        'A booking invitation is eligible under the agreed nurturing rules.');
    }
    if (id === 'review') {
      get('.crm-ai').classList.toggle('is-done', checked(id));
      set('#crm-reviewed', checked(id) ? 'Illustrative extracted details reviewed by staff.' :
        'Extracted details awaiting staff review.');
    }
    if (id === 'find' || id === 'take') {
      set('#crm-pilot', checked('find') && checked('take') ?
        'Both sample tasks confirmed.' : 'Both sample tasks need confirmation.');
    }
  }

  reserve('#crm-evidence', [['Missing evidence: quotation copy, customer conversation, next action.', 'Quotation evidence missing']]);
  reserve('#crm-invite', [['A meeting is booked. Another invitation is unnecessary. Other agreed messages can continue.']]);
  reserve('#crm-send', [['Further booking invitations suppressed'], ['Send relevant scheduled messages']]);
  reserve('#crm-reviewed', [['Illustrative extracted details reviewed by staff.'], ['Extracted details awaiting staff review.']]);
  reserve('#crm-pilot', [['Both sample tasks need confirmation.'], ['Both sample tasks confirmed.']]);

  root.addEventListener('change', ({target}) => {
    if (target.type === 'radio') select(target);
    if (target.type === 'checkbox') updateChecks(target.id.slice(4));
  });
  get('.crm-reset').addEventListener('click', () => {
    evidence.forEach(key => { get('#crm-' + key).checked = key === 'copy'; });
    updateEvidence();
  });
  root.querySelectorAll('input[type=radio]:checked').forEach(select);
  ['copy', 'booked', 'review', 'find'].forEach(updateChecks);
  root.classList.add('crm-ready');

  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('crm-enter');
        observer.unobserve(entry.target);
      }
    });
    root.querySelectorAll('[data-enter]').forEach(el => observer.observe(el));
  }
})();
