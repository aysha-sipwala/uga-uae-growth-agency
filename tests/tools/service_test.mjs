import puppeteer from 'puppeteer-core';
import assert from 'node:assert/strict';
import {BASE,CHROME,OUT} from './lib/env.mjs';

const b = await puppeteer.launch({executablePath:CHROME});
const path='/services/growth-strategy/';
const errors=[];
try {
  const p=await b.newPage();
  await p.setRequestInterception(true);
  p.on('request',r=>{
    if (r.method()==='GET' && (r.url().startsWith(BASE)||r.url().startsWith('data:'))) return r.continue();
    errors.push('unexpected request');
    r.abort();
  });
  p.on('response',r=>{if(r.status()>=400) errors.push('HTTP '+r.status());});
  p.on('pageerror',e=>errors.push(e.message));
  p.on('console',m=>{if(m.type()==='error') errors.push(m.text());});
  await p.evaluateOnNewDocument(()=>{
    window.calls=[];
    window.fetch=async (url,{body,referrerPolicy})=>{
      calls.push(url==='https://api.web3forms.com/submit' && referrerPolicy==='no-referrer' &&
        !!body.get('access_key') && body.get('access_key')===window.WEB3FORMS_ACCESS_KEY &&
        body.get('service')==='Growth strategy' && body.get('growth_priority')==='Test' &&
        body.get('page_url')===location.origin && !!body.get('to_email'));
      await new Promise(r=>setTimeout(r,100));
      return {ok:true,json:async()=>({success:!!window.accept})};
    };
  });
  for(const width of [320,390,768,1024,1119,1120,1280,1440]){
    await p.setViewport({width,height:850});
    await p.goto(BASE,{waitUntil:'networkidle2'});
    const menu=async()=>{
      if(width<1120) await p.click('.nav__toggle');
      await p.focus('.directory-toggle');
      await p.keyboard.press('Enter');
      assert(await p.$eval('#directory',e=>!!e.offsetWidth));
      if(width<1120) for(const group of ['design','build','grow']){
        const selector='[aria-controls="directory-'+group+'"]';
        await p.click(selector);
        assert(await p.$eval(selector,e=>e.getAttribute('aria-expanded')==='true'));
      }
      assert(await p.evaluate(()=>document.documentElement.scrollWidth===innerWidth &&
        document.querySelector('#site-menu').scrollWidth<=document.querySelector('#site-menu').clientWidth+1 &&
        document.querySelectorAll('#directory [aria-disabled=true]:not([href])').length===14 &&
        document.querySelectorAll('#directory li a').length===1));
    };
    assert.equal(await p.$eval('#svc-strategy a',e=>e.pathname),path);
    await menu();
    await p.$eval('#site-menu',e=>e.scrollTop=0);
    await p.evaluate(()=>document.fonts.ready);
    const columns = await p.$$eval('.directory__group', groups => groups.map(group => {
      const box = selector => group.querySelector(selector).getBoundingClientRect();
      const heading = box('h2'), icon = box('svg');
      return [box('p').top-heading.bottom,box('li').top,heading.top,
        icon.top+icon.height/2-heading.top-heading.height/2];
    }));
    assert.equal(columns.length,3);
    assert(columns.every(([gap,first,top,offset]) => gap===16 && Math.abs(offset)<1 &&
      (width<1120 || (first===columns[0][1] && top===columns[0][2]))),JSON.stringify(columns));
    await p.screenshot({path:OUT+'/directory-'+width+'.png'});
    await p.focus('#directory li a');
    await p.keyboard.press('Escape');
    assert(await p.evaluate(()=>document.querySelector('#directory').hidden && document.activeElement.matches('.directory-toggle')));
    await p.click('.directory-toggle');
    await p.mouse.click(2,2);
    assert(await p.$eval('#directory',e=>e.hidden));
    await menu();
    await Promise.all([p.waitForNavigation({waitUntil:'networkidle2'}),p.click('#directory li a')]);
    assert.equal(new URL(p.url()).pathname,path);
    assert(await p.evaluate(()=>document.querySelectorAll('h1').length===1 &&
      document.querySelectorAll('details').length===5 && document.querySelectorAll('#investment dt').length===10 &&
      document.querySelector('#directory li a').getAttribute('aria-current')==='page' &&
      !document.querySelector('a[href="/#cases"]') &&
      [...document.querySelectorAll('a[href^="#"],use[href^="#"]')].every(e=>document.getElementById(e.getAttribute('href').slice(1))) &&
      [...document.querySelectorAll('.service-page :not(.visually-hidden),#site-menu,.nav__in')].every(e=>e instanceof SVGElement||e.scrollWidth<=e.clientWidth+1||!e.clientWidth) &&
      document.documentElement.scrollWidth===innerWidth), 'page geometry or content '+width);
    assert(await p.evaluate(() => {
      const overview = [...document.querySelectorAll('#site-menu > a[href^="/#"]')];
      const cards = [...document.querySelectorAll('#investment article')];
      const labels = ['Monthly ad spend','Enquiries','Signed projects','Ad spend per signed project','Amount left after direct costs and ads'];
      const figures = [['AED 10,000','100','5','AED 2,000','AED 0'],['AED 10,000','40','8','AED 1,250','AED 6,000']];
      const shares = [[1,.625],[.4,1]];
      const rows = cards.map(card=>[...card.querySelectorAll('dl > div')]);
      const rect = el=>el.getBoundingClientRect();
      const paired = matchMedia('(min-width: 48rem)').matches;
      const matches = cards.length===2 && cards.every((card,i)=>{
        const bars = [...card.querySelectorAll('.campaign-bar')];
        return card.querySelector('h3').textContent===['Campaign A','Campaign B'][i] &&
          card.getAttribute('aria-describedby')==='illustrative' &&
          rows[i].length===5 && rows[i].every((row,j)=>
            row.querySelector('dt').textContent===labels[j] &&
            row.querySelector('dd').textContent===figures[i][j] &&
            (!paired || rect(row).top===rect(rows[0][j]).top &&
              rect(row.querySelector('dd')).top===rect(rows[0][j].querySelector('dd')).top)) &&
          bars.length===2 && bars.every((bar,j)=>bar.getAttribute('aria-hidden')==='true' &&
            Math.abs(parseFloat(getComputedStyle(bar,'::before').width)/rect(bar).width-shares[i][j])<.001);
      });
      return overview.map(a=>a.hash).join() === '#growth-model,#differentiation,#industries,#process' &&
        document.querySelectorAll('.service-page [data-related]:not([href])').length===6 &&
        document.querySelectorAll('a[href="#get-your-uae-growth-blueprint"]').length===4 &&
        matches && !document.querySelector('#investment table, #investment .balance') &&
        document.querySelector('#illustrative').textContent==='Illustrative figures. Agency fees and overheads are excluded.' &&
        (paired ? rect(cards[0]).height===rect(cards[1]).height && Math.abs(rect(cards[0]).width-rect(cards[1]).width)<.02 :
          rect(cards[0]).bottom<rect(cards[1]).top) &&
        document.querySelectorAll('.consult-index a').length===5;
    }));
    await p.evaluate(()=>document.fonts.ready);
    const hero = await p.evaluate(()=>{
      const q = selector=>document.querySelector('.consult-hero '+selector);
      const offer=q('.offer'), svg=q('.decision'), bounds=svg.getBoundingClientRect();
      const sizes=['h1','.question','.question + p','.btn','.offer'].map(s=>parseFloat(getComputedStyle(q(s)).fontSize));
      const labels=[...svg.querySelectorAll('text')];
      return {sizes, gap:offer.getBoundingClientRect().top-q('.btn').getBoundingClientRect().bottom,
        lines:Math.round(offer.getBoundingClientRect().height/parseFloat(getComputedStyle(offer).lineHeight)),
        readable:labels.length===7 && labels.every(label=>{
          const r=label.getBoundingClientRect();
          return r.left>=bounds.left && r.right<=bounds.right && r.top>=bounds.top && r.bottom<=bounds.bottom &&
            parseFloat(getComputedStyle(label).fontSize)*bounds.width/440>=12;
        })};
    });
    console.log('RESULT hero',width,JSON.stringify(hero));
    assert(hero.readable && Math.abs(hero.gap-12)<1 && hero.sizes[0]>hero.sizes[1] && hero.sizes[1]>hero.sizes[2]);
    if(width>=1280) {
      assert.equal(hero.lines,1);
      assert(hero.sizes[0]>=56 && hero.sizes[0]<=60);
      assert.deepEqual(hero.sizes.slice(1),[20,18,16,14]);
    }
    // Capture the whole hero without the fixed mobile controls crossing the stitched image.
    const clip = await p.$eval('.consult-hero',e=>({x:0,y:0,width:innerWidth,height:Math.ceil(e.getBoundingClientRect().bottom)}));
    await p.setViewport({width,height:clip.height+180});
    await p.screenshot({path:OUT+'/hero-refined-'+width+'.png',clip});
    await p.setViewport({width,height:850});
    await p.screenshot({path:OUT+'/strategy-'+width+'.png',fullPage:true});
    await p.focus('summary');
    await p.keyboard.press('Enter');
    assert(await p.$eval('details',e=>e.open));
    await menu();
    assert.equal(await p.$eval('#directory a[href="/#services"]',e=>e.hash),'#services');
    await p.keyboard.press('Escape');
    if(width<1120) await p.keyboard.press('Escape');
    console.log('RESULT width',width);
  }
  // Verify the footer image after it has entered the lazy-load area.
  await p.$eval('footer img',async image=>{
    image.scrollIntoView({behavior:'instant'});
    await image.decode();
  });
  await p.emulateMediaFeatures([{name:'prefers-reduced-motion',value:'reduce'}]);
  for (const link of await p.$$('.consult-index a, .consult-hero .btn')) {
    await link.click();
    await p.waitForFunction(hash=>location.hash===hash && Math.abs(document.querySelector(hash).getBoundingClientRect().top-73)<2,
      {timeout:3000},await link.evaluate(a=>a.hash));
  }
  const submit=()=>p.$eval('#service-form',f=>f.requestSubmit());
  await p.type('#review-name','Demo');
  await p.type('#review-business','Example');
  await p.type('#investment-note','Test');
  await submit();
  assert(await p.$eval('#review-phone',e=>e.getAttribute('aria-invalid')==='true'));
  await p.type('#review-email','invalid');
  await submit();
  assert(await p.$eval('#review-email',e=>e.getAttribute('aria-invalid')==='true'));
  assert.equal(await p.evaluate(()=>calls.length),0);
  await p.$eval('#review-email',e=>e.value='demo@example.com');
  await submit(); await submit();
  await p.waitForSelector('#service-msg.msg--err:not(:empty)');
  assert(await p.$eval('#review-name',e=>e.value==='Demo'));
  await p.evaluate(()=>{window.accept=true;document.querySelector('#review-email').value='';});
  await p.type('#review-phone','123456789');
  await submit();
  await p.waitForSelector('#service-msg.msg--ok');
  assert.deepEqual(await p.evaluate(()=>calls),[true,true]);
  assert(await p.$eval('#review-name',e=>!e.value));
  await p.setViewport({width:390,height:550});
  await p.click('.nav__toggle');
  await p.click('.directory-toggle');
  await p.click('[aria-controls="directory-build"]');
  await Promise.all([p.waitForNavigation({waitUntil:'networkidle2'}),p.click('.directory__foot a')]);
  assert.equal(new URL(p.url()).hash,'#services');
  assert(await p.$eval('.nav__toggle',e=>e.getAttribute('aria-expanded')==='false'));
  assert.deepEqual(errors,[]);
  console.log('RESULT mocked service enquiry passed');
} finally {await b.close();}
