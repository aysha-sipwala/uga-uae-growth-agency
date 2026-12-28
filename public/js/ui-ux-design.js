(() => {
  const page = document.querySelector('.ux-page');
  if (!page) return;
  const get = selector => page.querySelector(selector);
  const radio = name => Number(get('[name="' + name + '"]:checked').value);
  const row = (label, value) => '<div class="ux-row"><strong>' + label + '</strong><span>' + value + '</span></div>';
  const button = (action, label) => '<button type="button" data-act="' + action + '">' + label + '</button>';

  const hero = get('.ux-hero');
  function perspective() {
    const index = radio('perspective');
    hero.dataset.state = index;
    for (const view of hero.querySelectorAll('[data-view]')) {
      view.setAttribute('aria-hidden', Number(view.dataset.view) !== index);
    }
  }
  hero.addEventListener('change', perspective);
  perspective();

  const lab = get('.ux-lab');
  const account = get('#ux-account');
  const status = get('#ux-status');
  const quiz = get('#ux-question');
  const holds = get('#ux-holds');
  const controls = lab.querySelectorAll('.ux-toolbar input');
  const slots = [
    ['Wednesday, 20 January 2027', '10:00 AM', 150],
    ['Thursday, 21 January 2027', '2:30 PM', 170],
    ['Thursday, 21 January 2027', '4:00 PM', 150],
    ['Friday, 22 January 2027', '11:00 AM', 150]
  ];
  function time(i) {
    const [date, clock] = slots[i];
    return date + ' · ' + clock + ' UAE time';
  }
  function price(i) {
    return 'AED ' + slots[i][2];
  }
  function difference(i) {
    const extra = slots[i][2] - slots[0][2];
    return extra ? 'Additional AED ' + extra : 'No price difference';
  }
  function appointment(i) {
    return '<b>' + time(i) + '</b><span>Dubai service centre · ' + price(i) + '</span>';
  }

  // A selection or temporary hold is never the valid booking. Only success commits.
  const initial = () => ({ stage: 'current', selected: 0, failed: 0 });
  let state = initial();
  let timer;
  const stages = {
    current: [1, 'Current appointment', 'Explore alternatives without cancelling.', 'Read the confirmed appointment.'],
    choose: [2, 'Choose another time', 'Compare times and prices before deciding.', 'Keep the original slot reserved.'],
    review: [3, 'Review the change', 'Make the replacement and cost explicit.', 'Validate the choice before committing.'],
    pending: [3, 'Change pending', 'Wait for a result. Your original time is valid.', 'Block duplicate requests until the result arrives.'],
    failure: [4, 'Slot unavailable', 'No change was made. Choose another time.', 'Exclude the failed time and preserve the original.'],
    expired: [4, 'Temporary hold expired', 'No change was made. Check the times again.', 'Release the hold, not the original appointment.'],
    kept: [4, 'Original appointment kept', 'The original time remains confirmed.', 'Discard the proposed change.'],
    success: [4, 'New booking confirmed', 'The replacement is now the only valid appointment.', 'Synchronise the committed time and price across records.']
  };
  function render(focus = false) {
    const {stage, selected, failed} = state;
    const [step, heading, intent, rule] = stages[stage];
    const active = stage === 'success' ? selected : 0;
    const hold = holds.checked
      ? 'A selection gets an illustrative five-minute hold. This is not a confirmed booking.'
      : 'No temporary hold. Availability must be rechecked before confirmation.';
    const valid = time(active) + ' · ' + price(active);
    const keep = button('keep', 'Keep original appointment');
    lab.dataset.stage = stage;
    for (const el of controls) el.disabled = stage === 'pending' || step === 4 || (el !== holds && !!failed);
    lab.querySelector('.ux-note').textContent = failed
      ? 'The unavailable slot stays excluded. Retry another time for a successful change.'
      : 'Scenario applies to the first confirmation. Reset to start over.';
    lab.querySelectorAll('.ux-steps li').forEach((li,i) => {
      if (i + 1 === step) li.setAttribute('aria-current','step');
      else li.removeAttribute('aria-current');
    });
    const title = '<strong class="ux-title" tabindex="-1">' + heading + '</strong>';
    const booking = '<span class="ux-ok">Confirmed · DXB-417</span>' + appointment(active);
    let body;
    switch (stage) {
      case 'current':
        body = booking + button('explore','Explore other times');
        break;
      case 'choose':
        body = '<small>' + hold + '</small>' + slots.slice(1).map((slot,index) => {
          const id = index + 1;
          const unavailable = id === failed;
          return '<button type="button" class="ux-slot" data-slot="' + id + '"' + (unavailable?' disabled':'') + '>' +
            time(id) + '<span>' + price(id) + ' · ' + difference(id) + '</span>' + (unavailable?'Unavailable':'') + '</button>';
        }).join('') + keep;
        break;
      case 'review':
        body = booking + '<div class="ux-proposal"><strong>Proposed replacement</strong>' + appointment(selected) +
          '<b>' + difference(selected) + '</b></div><small>' + hold + '</small>' +
          button('confirm','Confirm change') + button('back','Back to times') + keep +
          (holds.checked ? button('expire','Simulate hold expiry') : '');
        break;
      case 'pending':
        body = booking + '<p>Checking ' + time(selected) + '. The original remains valid.</p><button disabled>Confirming…</button>';
        break;
      case 'failure':
      case 'expired':
        body = '<strong class="ux-error">No change was made.</strong><small>' + time(selected) +
          (stage === 'failure' ? ' is unavailable.' : ' is no longer held.') + '</small>' + booking +
          button('retry','Try another time') + keep;
        break;
      case 'success':
        body = booking + '<div class="ux-proposal"><strong>Confirmation message</strong><span>DXB-417 · ' + valid + '</span></div>';
        break;
      case 'kept':
        body = booking + button('explore','Explore other times');
    }
    account.innerHTML = title + body;
    const holdRule = ['choose','review'].includes(stage) ? ' ' + hold : '';
    get('#ux-notes').innerHTML = row('Valid booking',valid) + row('Design intent',intent) +
      row('Engineering requirement',rule + holdRule) + row('Staff record','DXB-417 · ' + valid);
    status.textContent = heading + ' · ' + (active ? valid : 'Original booking valid');
    quiz.replaceChildren();
    if (step === 4 && selected) {
      quiz.innerHTML = '<fieldset><legend>When do you expect to attend?</legend><small>Illustrative comprehension check only. This is not research or release approval.</small>' +
        [time(0),time(selected),'No appointment','Unsure'].map((label,i) =>
          '<label><input type="radio" name="answer" value="' + i + '">' + label + '</label>').join('') +
        '<div role="status"></div></fieldset>';
    }
    if (focus) account.firstElementChild.focus();
  }
  function move(stage) {
    state.stage = stage;
    render(true);
  }
  lab.addEventListener('change', event => {
    if (event.target.name === 'answer') {
      const correct = radio('answer') === (state.stage === 'success' ? 1 : 0);
      quiz.querySelector('[role=status]').textContent = correct
        ? 'Correct for this example only. You identified the valid time.'
        : 'That does not match the valid booking. Investigate the confusion, revise the message and retest.';
    } else if (event.target === holds || event.target.name === 'scenario') {
      render();
    }
  });
  lab.addEventListener('click', event => {
    const target = event.target.closest('button');
    if (!target || target.disabled) return;
    const action = target.dataset.act;
    if (action === 'reset') {
      clearTimeout(timer);
      state = initial();
      holds.checked = true;
      get('[name=scenario]').checked = true;
      render(true);
      return;
    }
    if (state.stage === 'pending') return;
    if (target.dataset.slot && state.stage === 'choose') {
      state.selected = Number(target.dataset.slot);
      move('review');
    } else if (['explore','retry','back'].includes(action)) {
      move('choose');
    } else if (action === 'keep') {
      move('kept');
    } else if (action === 'expire' && holds.checked) {
      move('expired');
    } else if (action === 'confirm' && state.stage === 'review') {
      const fail = !state.failed && radio('scenario') === 0;
      const request = state;
      move('pending');
      timer = setTimeout(() => {
        if (state !== request || state.stage !== 'pending') return;
        if (fail) state.failed = state.selected;
        const focused = account.contains(document.activeElement);
        state.stage = fail ? 'failure' : 'success';
        render(focused);
      }, 1400);
    }
  });
  render();

  const bilingual = get('.ux-bidi');
  const copy = get('[data-act=copy]');
  const manual = get('#ux-copy-panel input');
  const feedback = get('#ux-copy-panel [role=status]');
  function validate() {
    const arabic = radio('language') === 1;
    const corrected = radio('condition') === 1;
    bilingual.dataset.mode = corrected ? 'corrected' : 'defect';
    bilingual.querySelectorAll('.ux-local').forEach((el,i) => {
      el.hidden = i !== Number(arabic);
      el.querySelector('.ux-code').textContent = corrected ? 'DXB-417' : '417-DXB';
    });
    manual.hidden = true;
    feedback.textContent = '';
    copy.hidden = !corrected;
    copy.textContent = arabic ? 'نسخ المرجع' : 'Copy reference';
    copy.lang = arabic ? 'ar' : 'en';
    get('#ux-criteria').innerHTML =
      row('Device','Illustrative phone layout') +
      row('Language',arabic ? 'Arabic · RTL' : 'English · LTR') +
      row('Task','Copy the reference and confirm the time.') +
      row('Reference integrity',corrected ? 'Check the pasted value is DXB-417.' : 'Simulated defect: groups appear reversed. The stored value is DXB-417.') +
      row('Date comprehension',arabic ? 'Check the Arabic date and UAE time are understood.' : 'Check the written English date and UAE time.') +
      row('Potential hesitation',corrected ? 'Is the copy action clear?' : 'Which group belongs first?') +
      row('Developer investigation',corrected ? 'Verify isolation, wrapping and clipboard order.' : 'Inspect mixed-direction rendering and separators.');
  }
  bilingual.addEventListener('change',validate);
  copy.addEventListener('click',async()=>{
    try {
      await navigator.clipboard.writeText(manual.value);
      if (!copy.hidden) feedback.textContent = 'Copied DXB-417';
    } catch {
      if (copy.hidden) return;
      manual.hidden = false;
      manual.focus();
      manual.select();
      feedback.textContent = 'Use your device’s copy command on the selected reference.';
    }
  });
  validate();
  window.addEventListener('pageshow', () => {
    perspective();
    validate();
    if (state.stage !== 'pending') render();
  });
})();
