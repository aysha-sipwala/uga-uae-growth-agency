// All data is fictional. Fail closed even if the in-page mock is removed.
import assert from 'node:assert/strict';
import puppeteer from 'puppeteer-core';
import { BASE, CHROME } from './lib/env.mjs';

const browser = await puppeteer.launch({executablePath: CHROME, headless: true});
const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
const ids = ['hero-form', 'final-form'];
const priorities = ['More of the right customers', 'Better lead quality', 'A website that converts',
  'Follow-up, WhatsApp & CRM', 'A custom platform or app', 'AI automation & workflows', 'Not sure yet, need full audit'];
const contact = 'demo+blue@example.com';
const external = [], navigation = [], errors = [];
try {
  const p = await browser.newPage();
  await p.setRequestInterception(true);
  p.on('request', r => {
    if (new URL(r.url()).origin !== new URL(BASE).origin && !r.url().startsWith('data:')) {
      external.push(r.resourceType());
      return r.abort();
    }
    if (r.isNavigationRequest()) navigation.push(r.url());
    if (r.method() === 'POST') return r.abort();
    return r.continue();
  });
  p.on('pageerror', e => errors.push(e.message));
  await p.evaluateOnNewDocument(() => {
    window.requests = [];
    window.fetch = async (url, options) => {
      const {body, method, referrerPolicy, signal} = options;
      const fields = Object.fromEntries(body);
      const configured = !!fields.access_key && !!fields.to_email;
      delete fields.access_key;
      delete fields.to_email;
      const call = {url, fields, configured, method, referrerPolicy};
      window.requests.push(call);
      if (window.mode === 'network') throw new TypeError('internal-test-only');
      if (window.mode === 'stall') await new Promise((resolve,reject) => {
        signal.addEventListener('abort', () => { call.aborted = true; reject(signal.reason); });
      });
      if (window.mode === 'wait') await new Promise(resolve => { window.complete = resolve; });
      return {ok: window.mode !== 'http', json: async () => ({
        success: window.mode !== 'reject', message: 'internal-test-only'
      })};
    };
  });
  const url = BASE + '?tracking=private-test#sensitive';
  await p.goto(url, {waitUntil:'networkidle0'});
  assert.deepEqual(await p.$$eval('#f-need option', opts => opts.map(o => o.value)), priorities);
  for (const id of ids) {
    const final = id === 'final-form';
    const form = await p.$('#'+id);
    const submit = (values, mode='success') => form.evaluate((f, values, mode) => {
      window.mode = mode;
      f.reset();
      for (const [k,v] of Object.entries(values)) f.elements.namedItem(k).value = v;
      f.requestSubmit();
    }, values, mode);
    const snapshot = () => form.evaluate(f => {
      const m = f.querySelector('[role=status]');
      return {text:m.textContent, state:m.className, live:m.getAttribute('aria-live'),
        invalid:[...f.querySelectorAll('[aria-invalid=true]')].map(el => [el.name, el.getAttribute('aria-describedby')===m.id]),
        busy:f.querySelector('[type=submit]').disabled, values:Object.fromEntries(new FormData(f)),
        count:window.requests.length};
    });
    const base = {name:'Example Tester',business:'Example Studio'};
    const reach = value => ({...base, [final?'contact':value.includes('@')?'email':'phone']:value});
    const start = (await snapshot()).count;
    for (const fields of [{},base,{...base,name:' ',...{[final?'contact':'email']:contact}},
        ...['x','a@','name@company','a..b@example.com','12345','+1234567890123456','555-ABCD','+971 (50 1234567','00000000'].map(reach)]) {
      await submit(fields);
      const result = await snapshot();
      assert.equal(result.count,start);
      assert.ok(result.invalid.length && result.invalid.every(v=>v[1]) && result.state.includes('err'));
      assert.equal(result.live,'polite');
      assert.ok(await form.evaluate(f=>f.querySelector('[aria-invalid]')===document.activeElement));
    }
    for (const value of [contact,'a@b.co','person@sub.example.ae','050 123 4567','+971 (50) 123-4567',
        '00971 4 555 1234','+44 20 7946 0123','(212) 555.0123']) {
      const fields = reach(value);
      if (final) fields.need = priorities[3];
      await submit(fields);
      const result = await snapshot();
      assert.ok(result.state.includes('ok') && result.text.includes(base.name) && !result.values.name);
      const call = await p.evaluate(()=>window.requests.at(-1));
      assert.equal(call.url,'https://api.web3forms.com/submit');
      assert.equal(call.method,'POST');
      assert.equal(call.referrerPolicy,'no-referrer');
      assert.ok(call.configured && call.fields.submitted_at && call.fields.subject.includes(base.business));
      assert.equal(call.fields.page_url, new URL(BASE).origin);
      assert.equal(call.fields.form_name, final?'Final Form (Bottom Blueprint)':'Hero Form (Top Blueprint)');
      assert.equal(call.fields.contact,value);
      assert.equal(call.fields[value.includes('@')?'email':'phone'],value);
      assert.equal(call.fields.growth_priority,final?priorities[3]:'Not specified (Hero Form)');
      assert.ok(!JSON.stringify(call).includes('private-test') && !JSON.stringify(call).includes('sensitive'));
    }
    for (const mode of ['reject','http','network']) {
      await submit(reach(contact),mode);
      const state = await snapshot();
      assert.ok(!state.busy && state.state.includes('err') && !state.text.includes('internal-test-only'));
      assert.equal(state.values.name,base.name);
    }
    await submit(reach(contact),'wait');
    const pending = await snapshot();
    assert.ok(pending.busy && pending.text.includes('Sending'));
    await form.evaluate(f => {f.requestSubmit(); f.elements.namedItem('business').value='Updated Studio'; window.complete();});
    const after = await snapshot();
    assert.equal(after.count,pending.count);
    assert.equal(after.values.business,'Updated Studio');
    assert.ok(!after.busy);
    console.log('PASS', id, 'validation, focus, routing, origin, reset, failures, duplicate guard and edits');
    await submit(reach(contact),'stall');
  }
  const count = await p.evaluate(()=>window.requests.length);
  await wait(15500);
  assert.equal(await p.evaluate(()=>window.requests.length),count);
  assert.equal(await p.evaluate(()=>window.requests.filter(r=>r.aborted).length),2);
  for (const id of ids) {
    assert.ok(await p.$eval('#'+id, f=>f.querySelector('[role=status]').textContent.includes('timed out') &&
      f.elements.namedItem('business').value && !f.querySelector('[type=submit]').disabled));
  }
  console.log('PASS both real 15s timers, no retries, recovery and retention');
  await p.setJavaScriptEnabled(false);
  await p.goto(BASE, {waitUntil:'networkidle0'});
  const before = navigation.length;
  for (const id of ids) {
    const form = await p.$('#'+id);
    assert.ok(await form.evaluate(f=>f.method==='post' && f.querySelector('button').disabled &&
      f.innerText.includes('enable JavaScript')));
    await p.type('#'+id+' input[name=name]','Fictional Visitor');
    await p.type('#'+id+' input[name=business]','Sample Company');
    await p.type(id==='hero-form'?'#h-email':'#f-contact',contact);
    await p.keyboard.press('Enter');
    const point = await form.evaluate(f=>{
      const button = f.querySelector('button');
      button.scrollIntoView({block:'center',behavior:'instant'});
      const r = button.getBoundingClientRect();
      return {x:r.left+r.width/2,y:r.top+r.height/2};
    });
    await p.mouse.click(point.x,point.y);
    await wait(220);
    assert.equal(p.url(), BASE);
  }
  assert.equal(navigation.length,before);
  assert.deepEqual(external,[]);
  assert.deepEqual(errors,[]);
  console.log('PASS no JS: two POST forms, fallback notices, no navigation, URL disclosure or external traffic');
} finally { await browser.close(); }
