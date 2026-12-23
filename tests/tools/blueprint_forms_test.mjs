// All data is fictional. Fail closed even if the in-page mock is removed.
import assert from 'node:assert/strict';
import puppeteer from 'puppeteer-core';
import { BASE, CHROME } from './lib/env.mjs';

const browser = await puppeteer.launch({executablePath: CHROME, headless: true});
const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
const ids = ['hero-form', 'final-form'];
const services = ["Growth strategy","SEO & AI search","Paid media","Lead generation","CRO","CRM & automation","Brand strategy","Website design","UI/UX design","Conversion design","Web development","Ecommerce","Custom web apps","Mobile apps","AI & automation","Other"];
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
      const configured = !!fields.access_key && fields.access_key === window.WEB3FORMS_ACCESS_KEY && !!fields.to_email;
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
  assert.deepEqual(await p.$$eval('#f-need option', opts => opts.map(o => o.value)), ['', ...services]);
  assert(await p.$eval('#f-need',e=>e.required && e.options[0].disabled && !e.value));
  assert(await p.$eval('[name=botcheck]',e=>e.type==='checkbox' && !e.checked && e.hidden &&
    e.tabIndex===-1 && e.autocomplete==='off' && e.getAttribute('aria-hidden')==='true' && !e.getClientRects().length));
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
    const company = final ? 'company_name' : 'business';
    const base = {name:'Example Tester',[company]:'Example Studio'};
    const details = {service:services[3],project_details:'Plan a new campaign.\nReview results.'};
    const reach = value => ({...base, ...(final?details:{}), [final||value.includes('@')?'email':'phone']:value});
    const start = (await snapshot()).count;
    for (const fields of [{},base,{...base,name:' ',email:contact},
        ...(final?Object.keys(reach(contact)).map(k=>({...reach(contact),[k]:'  '})):[]),
        ...['x','a@','name@company','a..b@example.com','12345','+1234567890123456','555-ABCD','+971 (50 1234567','00000000'].map(reach)]) {
      await submit(fields);
      const result = await snapshot();
      assert.equal(result.count,start);
      assert.ok(result.invalid.length && result.invalid.every(v=>v[1]) && result.state.includes('err'));
      assert.equal(result.live,'polite');
      assert.ok(await form.evaluate(f=>f.querySelector('[aria-invalid]')===document.activeElement));
    }
    if (final) {
      await form.evaluate(f=>f.elements.service.add(new Option('Unlisted','Unlisted')));
      await submit({...reach(contact),service:'Unlisted'});
      assert.equal((await snapshot()).count,start);
      assert.deepEqual((await snapshot()).invalid,[['service',true]]);
      await form.evaluate(f=>f.elements.service.lastChild.remove());
      await form.evaluate(f=>f.elements.botcheck.defaultChecked=true);
      await submit(reach(contact));
      assert.equal(await p.evaluate(()=>window.requests.at(-1).fields.botcheck),'on');
      await form.evaluate(f=>f.elements.botcheck.defaultChecked=false);
      for(const service of services){
        await submit({...reach(contact), service});
        assert.equal(await p.evaluate(()=>window.requests.at(-1).fields.service),service);
      }
    }
    for (const value of final ? [contact,'visitor@gmail.com','tester@outlook.com','person@sub.example.ae'] : [contact,'a@b.co','person@sub.example.ae','050 123 4567','+971 (50) 123-4567',
        '00971 4 555 1234','+44 20 7946 0123','(212) 555.0123']) {
      const fields = reach(value);
      await submit(fields);
      const result = await snapshot();
      assert.ok(result.state.includes('ok') && result.text.includes(base.name) && !result.values.name);
      const call = await p.evaluate(()=>window.requests.at(-1));
      assert.equal(call.url,'https://api.web3forms.com/submit');
      assert.equal(call.method,'POST');
      assert.equal(call.referrerPolicy,'no-referrer');
      assert.ok(call.configured && call.fields.submitted_at && call.fields.subject.includes(base[company]));
      assert.equal(call.fields.page_url, new URL(BASE).origin);
      assert.equal(call.fields.form_name, final?'Final Form (Bottom Blueprint)':'Hero Form (Top Blueprint)');
      assert.equal(call.fields.name,base.name);
      assert.equal(call.fields[company],base[company]);
      assert(!('botcheck' in call.fields));
      if (final) {
        assert.equal(call.fields.service,details.service);
        assert.equal(call.fields.project_details,details.project_details);
        for(const key of ['phone','contact','growth_priority']) assert(!(key in call.fields));
      } else {
        assert.equal(call.fields.contact,value);
        assert.equal(call.fields.growth_priority,'Not specified (Hero Form)');
      }
      assert.equal(call.fields[value.includes('@')?'email':'phone'],value);
      assert.ok(!JSON.stringify(call).includes('private-test') && !JSON.stringify(call).includes('sensitive'));
    }
    for (const mode of ['reject','http','network']) {
      await submit(reach(contact),mode);
      const state = await snapshot();
      assert.ok(!state.busy && state.state.includes('err') && !state.text.includes('internal-test-only'));
      for(const [key,v] of Object.entries(reach(contact))) assert.equal(state.values[key],v);
    }
    await submit(reach(contact),'wait');
    const pending = await snapshot();
    assert.ok(pending.busy && pending.text.includes('Sending'));
    await form.evaluate(f => {f.requestSubmit(); (f.elements.company_name || f.elements.business).value='Updated Studio'; window.complete();});
    const after = await snapshot();
    assert.equal(after.count,pending.count);
    assert.equal(after.values[company],'Updated Studio');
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
      (f.elements.company_name || f.elements.business).value && !f.querySelector('[type=submit]').disabled));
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
    await p.type('#'+id+' input[autocomplete=organization]','Sample Company');
    await p.type(id==='hero-form'?'#h-email':'#f-contact',contact);
    if (id==='final-form') {
      await p.select('#f-need','Other');
      await p.type('#f-details','Example request');
      await p.focus('#f-contact');
    }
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
