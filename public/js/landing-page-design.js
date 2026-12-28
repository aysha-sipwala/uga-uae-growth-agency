(() => {
  const root = document.querySelector('.cd-page');
  if (!root) return;
  const get = id => root.querySelector('#' + id);
  const put = (id, text) => { get(id).textContent = text; };
  const choice = name => Number(root.querySelector('[name="' + name + '"]:checked').value);
  const listen = (id, fn) => get(id).addEventListener('click', fn);
  function compare() {
    root.querySelectorAll('.cd-view').forEach((view, i) => {
      view.style.visibility = i === choice('destination') ? 'visible' : 'hidden';
    });
  }

  // No form action, storage or provider. Only the fixed fictional number can pass.
  const area = get('area'), access = get('access'), date = get('date'), phone = get('phone');
  const delivery = get('outcome');
  const format = new Intl.DateTimeFormat('en-GB', {dateStyle:'long', timeZone:'UTC'});
  const preferred = () => date.valueAsDate ? format.format(date.valueAsDate) : 'Not selected';
  let starts = 0, errors = 0, timer, phase;
  function reason() {
    if (area.selectedIndex === 3) return 'Select a community before continuing.';
    if (area.selectedIndex === 2) return 'Outside this demo area. Choose Business Bay or JLT.';
    return access.selectedIndex ? 'Lease negotiation needs a separate eligibility check.' : '';
  }
  function update(state, message = '', focus = false) {
    phase = state;
    const problem = reason(), done = state === 'Received', pending = state === 'Pending delivery';
    get('details').hidden = !!problem;
    get('inputs').disabled = pending || done;
    get('send').disabled = !!problem || pending || done;
    put('eligible', problem || 'Eligible in this example');
    put('place', area.value);
    put('when', preferred());
    put('phase', state);
    put('next', problem || ({
      Preparation:'Check the date and complete the demonstration number.',
      'Validation correction':'Correct the highlighted field. Your other entries are retained.',
      'Pending delivery':'Wait for the simulated delivery result.',
      'Delivery failure':'Choose successful delivery and retry the request.',
      Received:'Wait for the estimator to call. No appointment has been agreed.'
    })[state]);
    put('feedback', problem || message);
    [starts, errors, Number(done), 0].forEach((n,i) => put('count' + i,n));
    if (focus) get('feedback').focus();
  }
  function clearErrors() {
    for (const field of [phone,date]) {
      field.removeAttribute('aria-invalid');
      put(field.id + '-error','');
    }
  }
  function prepare() {
    starts = 1;
    clearErrors();
    update(reason() ? 'Eligibility' : 'Preparation');
  }
  get('inputs').addEventListener('input', prepare);
  listen('complete', () => {
    phone.value = '0500000000';
    prepare();
    put('feedback','Demo number completed.');
  });
  listen('restart', () => {
    clearTimeout(timer);
    area.selectedIndex = access.selectedIndex = delivery.selectedIndex = 0;
    phone.value = phone.defaultValue;
    date.value = date.defaultValue;
    starts = errors = 0;
    clearErrors();
    update('Preparation','Demo reset.');
    area.focus();
  });
  listen('send', () => {
    if (reason() || phase === 'Pending delivery' || phase === 'Received') return;
    starts = 1;
    const invalid = !date.value ? date : phone.value !== '0500000000' ? phone : null;
    if (invalid) {
      errors++;
      const msg = invalid === date ? 'Choose a preferred date.' : 'Use the complete demo number 0500000000.';
      invalid.setAttribute('aria-invalid','true');
      put(invalid.id + '-error',msg);
      update('Validation correction',msg);
      invalid.focus();
      return;
    }
    update('Pending delivery','Simulating delivery…',true);
    timer = setTimeout(() => {
      const focus = document.activeElement === get('feedback');
      if (delivery.selectedIndex) {
        update('Delivery failure','Demo request was not delivered. Change the outcome and try again.',focus);
      } else {
        update('Received','Simulated confirmation · We’ve received your request. An estimator will call to arrange the visit. Office fit-out inspection · ' + area.value + ' · Preferred date ' + preferred() + ' · Appointment not yet agreed.',focus);
      }
    },1200);
  });

  // Qualification and the lab are independent. Only lab inputs invalidate a check.
  function qualification() {
    const [title,detail] = [
      ['Confirmed access in Business Bay.', 'Request a visit. The estimator will call.'],
      ['Out of area.', 'Outside Business Bay and JLT, stop before collecting contact details.'],
      ['Access uncertain.', 'Verify permission to enter before the estimator arranges a visit.']
    ][choice('qualify')];
    root.querySelector('#story0 strong').textContent = title;
    root.querySelector('#story0 [role=status] span').textContent = detail;
  }

  function handover(checked = false) {
    const ar = choice('lang') === 1;
    const complete = choice('context') === 1;
    const jlt = choice('community') === 1;
    const supported = !ar || choice('team') === 0;
    const areaName = jlt ? 'JLT' : 'Business Bay';
    const place = ar ? (jlt ? 'أبراج بحيرات جميرا' : 'الخليج التجاري') : areaName;
    const language = ar ? 'Arabic' : 'English';
    const ad = ar ? 'معاينة أولى مجانية لتجهيز المكاتب التجارية المؤهلة في ' + place :
      'Free first fit-out inspection for eligible commercial offices in ' + place;
    const message = ar ? 'أرغب في معاينة لتجهيز مكتب في ' + place + ' بدبي. يرجى الرد بالعربية.' :
      'Dubai office fit-out inspection in ' + place + '. Please reply in English.';
    const stages = [
      ad,
      complete ? ad + (ar ? ' · اطلب زيارة' : ' · Request a visit') : 'Contact us · General enquiries',
      complete ? message : (ar ? 'أريد معلومات عن ' + place + '.' : 'Please send details for ' + place + '.'),
      complete ? 'Google Search · Dubai office fit-out inspection · ' + areaName + ' · ' + language + ' requested' :
        areaName + ' · Campaign and reply preference missing'
    ];
    stages.forEach((text,i) => {
      const el = get('stage' + i);
      const rtl = ar && (i === 0 || i === 2 || (i === 1 && complete));
      el.lang = rtl ? 'ar' : 'en';
      el.dir = rtl ? 'rtl' : 'ltr';
      el.textContent = text;
    });
    const checks = [complete || !ar, complete, complete, supported];
    get('checks').querySelectorAll('b').forEach((el,i) => {
      el.textContent = checked ? (checks[i] ? 'Pass' : 'Fail') : 'Unchecked';
    });
    put('result', !checked ? 'Check the selected example to assess readiness.' :
      checks.every(Boolean) ? 'Ready in this example. Campaign and language reach a capable team.' :
      !complete ? 'Not ready. The generic destination lost campaign and reply context.' :
      'Not ready. Technical transfer passed, but the English-only team cannot reply in Arabic.');
  }
  root.addEventListener('change', event => {
    if (event.target.type !== 'radio') return;
    if (event.target.name === 'destination') compare();
    else if (event.target.name === 'qualify') qualification();
    else handover();
  });
  listen('check', () => handover(true));
  listen('restore', () => {
    get('story1').querySelectorAll('input').forEach(el => { el.checked = el.defaultChecked; });
    handover();
  });

  const sliders = [0,1,2,3].map(i => get('n' + i));
  const number = new Intl.NumberFormat('en-US',{maximumFractionDigits:2});
  const money = x => 'AED ' + number.format(x);
  function calculate() {
    for (const i of [2,3]) {
      const limit = +sliders[i-1].value;
      sliders[i].max = limit;
      sliders[i].value = Math.min(+sliders[i].value,limit);
    }
    const data = sliders.map((el,i) => {
      const n = +el.value, label = i ? String(n) : money(n);
      put('v' + i,label);
      el.setAttribute('aria-valuetext',label);
      return n;
    });
    const [spend,total,eligible,attended] = data;
    const cost = n => n ? money(spend/n) : 'N/A';
    const rate = (a,b) => b ? number.format(a/b*100)+'%' : 'N/A';
    const metrics = [cost(total),cost(eligible),cost(attended),rate(eligible,total),rate(attended,eligible),rate(attended,total)];
    root.querySelectorAll('.cd-metrics strong').forEach((el,i) => { el.textContent = metrics[i]; });
    root.querySelectorAll('.cd-track div').forEach((el,i) => {
      put('total'+i,data[i+1]);
      el.style.width = (total ? data[i+1]/total*100 : 0) + '%';
    });
    const a = total-eligible, b = eligible-attended;
    const ask = !total ? 'Check traffic and the request path first.' :
      a > b ? 'Are campaign conditions clear and enquiries qualified appropriately?' :
      b > a ? 'Is follow-up timely and are appointment expectations clear?' :
      a ? 'Check offer clarity and follow-up together.' : 'Check the records before drawing conclusions.';
    put('interpret', total + ' requests · ' + a + ' ineligible · ' + b + ' eligible without attendance · ' + cost(attended) + ' per attended inspection. ' + ask);
  }
  sliders.forEach(el => el.addEventListener('input',calculate));
  listen('defaults', () => {
    sliders.forEach((el,i) => {
      if (i > 1) el.max = sliders[i-1].value;
      el.value = el.defaultValue;
    });
    calculate();
  });
  root.classList.add('cd-ready');
  compare();
  handover();
  calculate();
  update('Preparation');
})();
