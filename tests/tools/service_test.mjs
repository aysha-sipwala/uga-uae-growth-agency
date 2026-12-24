import puppeteer from 'puppeteer-core';
import assert from 'node:assert/strict';
import {BASE,CHROME,OUT} from './lib/env.mjs';

const b = await puppeteer.launch({executablePath:CHROME});
const path='/services/growth-strategy/';
const errors=[];
try {
  const p=await b.newPage();
  await p.setRequestInterception(true);
  let omitConfig=false;
  p.on('request',r=>{
    if(omitConfig && r.url().endsWith('/js/web3forms-config.js')) return r.respond({status:200,contentType:'application/javascript',body:''});
    if (r.method()==='GET' && (r.url().startsWith(BASE)||r.url().startsWith('data:'))) return r.continue();
    errors.push('unexpected request');
    r.abort();
  });
  p.on('response',r=>{if(r.status()>=400) errors.push('HTTP '+r.status());});
  p.on('pageerror',e=>errors.push(e.message));
  p.on('console',m=>{if(m.type()==='error') errors.push(m.text());});
  await p.evaluateOnNewDocument(()=>{
    window.calls=[];
    window.fetch=async (url,{body,referrerPolicy,method})=>{
      const phone=window.mode==='email' || (!window.mode && !window.accept) ? '' : window.mode?'+971 50 123 4567':'123456789';
      const email=window.mode || !window.accept?'demo@example.com':'';

      calls.push(url==='https://api.web3forms.com/submit' && referrerPolicy==='no-referrer' &&
        !!body.get('access_key') && body.get('access_key')===window.WEB3FORMS_ACCESS_KEY &&
        body.get('service')==='Growth strategy' && body.get('growth_priority')===(window.mode?'':'Test') &&
        method==='POST' && body.get('form_name')==='Growth strategy' && body.get('source_path')==='/services/growth-strategy/' &&
        body.get('name')==='Demo' && body.get('business')==='Example' && !!body.get('submitted_at') &&
        body.get('subject')==='New UAE Growth Blueprint Request: Demo (Example)' &&
        body.get('from_name')==='UAE Growth Agency Website' && body.get('contact')===(phone||email) &&
        body.get('phone')===(phone||'Not specified') && body.get('email')===(email||'Not specified') &&
        body.get('page_url')===location.origin && !!body.get('to_email'));
      await new Promise(r=>setTimeout(r,100));
      if(window.mode==='network') throw new Error('raw provider');
      if(window.mode==='unexpected') return {ok:true,json:async()=>({success:'true'})};
      if(window.mode==='http') return {ok:false};
      if(window.mode==='malformed') return {ok:true,json:async()=>{throw new Error('raw provider')}};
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
      document.querySelectorAll('details').length===5 && document.querySelectorAll('#investment .decision-card').length===2 &&
      document.querySelector('#directory li a').getAttribute('aria-current')==='page' &&
      !document.querySelector('a[href="/#cases"]') &&
      [...document.querySelectorAll('a[href^="#"],use[href^="#"]')].every(e=>document.getElementById(e.getAttribute('href').slice(1))) &&
      [...document.querySelectorAll('.service-page :not(.visually-hidden),#site-menu,.nav__in')].every(e=>e instanceof SVGElement||e.scrollWidth<=e.clientWidth+1||!e.clientWidth) &&
      document.documentElement.scrollWidth===innerWidth), 'page geometry or content '+width);
    assert(await p.evaluate(() => {
      const overview = [...document.querySelectorAll('#site-menu > a[href^="/#"]')];
      const cards = [...document.querySelectorAll('#investment article')];
      const section = document.querySelector('#investment');
      const insight = section.querySelector('.commercial-insight');
      const grid = section.querySelector('.campaign-grid');
      const rect = el=>el.getBoundingClientRect();
      const paired = matchMedia('(min-width: 48rem)').matches;
      const content = el=>[...el.querySelectorAll('p')].map(p=>p.textContent.trim()).join(' ');
      const options = [
        ['Send your own crew', "Add travel, parking, any overtime and the contribution lost on work the crew would otherwise have completed in Dubai. Leave out work you can reschedule without losing income."],
        ['Use a local partner', "Compare what remains after a local partner’s fee, supervision and the likely cost of return visits. Check who handles a complaint before promising a response time."]
      ];
      const matches = cards.length===2 && cards.every((card,i)=>
        card.querySelector('h3').textContent===options[i][0] &&
        content(card)===options[i][1] &&
        card.querySelector('.option-mark[aria-hidden=true] svg use') &&
        card.querySelector('.option-mark span').textContent==='0'+(i+1) &&
        !card.querySelector('a, button, [tabindex], [role=button], [aria-selected], [aria-pressed]') &&
        (!paired || ['h3','.option-check'].every(sel=>
          rect(card.querySelector(sel)).top===rect(cards[0].querySelector(sel)).top)));
      const action = insight.querySelector('.insight-action a');
      return overview.map(a=>a.hash).join() === '#growth-model,#differentiation,#industries,#process' &&
        document.querySelectorAll('.service-page [data-related]:not([href])').length===6 &&
        document.querySelectorAll('a[href="#get-your-uae-growth-blueprint"]').length===4 &&
        matches && section.querySelector('h2').textContent==="Should a Dubai company send its own crew to Abu Dhabi?" &&
        section.querySelector('h2 + p').textContent==="Here’s a sample decision memo for the contractor. It illustrates the calculation, without assuming a job value or a partner rate." &&
        section.querySelector('h2 + p + p').textContent==="Decision under review. Send a crew on a fixed day each week or subcontract the visits to a local partner." &&
        !section.querySelector('table, .balance, .campaign-bar, .campaign-count, #illustrative, [data-related], progress, meter, [role=progressbar]') &&
        !/Campaign [AB]|AED|signed projects|What the numbers tell us|winner|recommended option|best option|[0-9]%/i.test(section.innerHTML) &&
        grid.nextElementSibling===insight && rect(grid).left===rect(insight).left && rect(grid).width===rect(insight).width &&
        insight.querySelector('h3').textContent.trim()==='What determines the right decision?' &&
        [...insight.querySelectorAll('h4')].map(e=>e.textContent).join('|')==='The break-even point|Our recommendation' &&
        insight.querySelector('.insight-columns > div:first-child p').textContent==="If each visit leaves a positive contribution, divide that extra daily cost by the amount left per Abu Dhabi visit after direct job costs. Round up to a whole visit. If the crew cannot fit that many appointments into the day, adding bookings won’t solve the problem." &&
        insight.querySelector('.insight-columns > div:last-child p').textContent==="Defer a permanent weekly route until confirmed jobs can cover the trip. A customer willing to group multiple sites on one day could change that recommendation." &&
        insight.querySelector('strong').textContent==='Make your next investment count.' &&
        action.textContent==='Get my free growth review' && action.getAttribute('href')==='#get-your-uae-growth-blueprint' &&
        document.querySelector('.consult-index a[href="#investment"]') &&
        (paired ? rect(cards[0]).height===rect(cards[1]).height && Math.abs(rect(cards[0]).width-rect(cards[1]).width)<.02 :
          rect(cards[0]).bottom<rect(cards[1]).top) &&
        document.querySelectorAll('.consult-index a').length===5;
    }));
    await p.evaluate(()=>document.fonts.ready);
    const entry = await p.evaluate(()=>{
      const section=document.querySelector('#expansion');
      const q=s=>section.querySelector(s);
      const rect=e=>e.getBoundingClientRect();
      const cards=[...section.querySelectorAll('article')];
      const [left,right]=cards.map(rect);
      const grid=rect(q('.market-paths')), panel=rect(q('.market-validation'));
      const node=rect(q('.market-origin')), fork=rect(q('.market-fork'));
      const centre=r=>(r.left+r.right)/2;
      const desktop=matchMedia('(min-width: 48rem)').matches;
      return {
        title:q('h2').textContent, intro:q('h2 + p').textContent,
        headings:[...section.querySelectorAll('h3')].map(e=>e.textContent.trim()),
        copy:cards.map(e=>e.querySelector('p').textContent),
        validation:q('.market-validation p').textContent,
        labels:[...section.querySelectorAll('.market-label')].map(e=>e.textContent),
        neutral:cards.every(e=>getComputedStyle(e).backgroundColor==='rgb(255, 255, 255)' &&
          e.querySelector('h4').textContent==='What to consider') &&
          !/Dubai|Abu Dhabi|maintenance|crew|local service partner|winner|preferred route/i.test(section.innerHTML),
        static:!q('.route, a, button, input, details, [tabindex], [role=button], progress, meter') &&
          !section.getAnimations({subtree:true}).length &&
          [...section.querySelectorAll('svg')].every(e=>e.getAttribute('aria-hidden')==='true'),
        aligned:grid.left===panel.left && grid.right===panel.right && grid.bottom<panel.top &&
          grid.left===rect(document.querySelector('#investment .campaign-grid')).left &&
          getComputedStyle(q('.market-validation')).backgroundColor==='rgb(20, 33, 61)' &&
          section.querySelectorAll('.market-validation li').length===3,
        branches:q('.market-origin').textContent==='Your business' && q('.market-fork').getAttribute('aria-hidden')==='true' &&
          Math.abs(centre(node)-centre(grid))<1 && (desktop ?
            Math.abs(fork.left-centre(left))<2 && Math.abs(fork.right-centre(right))<2 &&
            fork.bottom===left.top && left.top===right.top && left.height===right.height &&
            Math.abs(left.width-right.width)<.02 && left.right<right.left &&
            Math.abs(fork.top-node.bottom-parseFloat(getComputedStyle(q('.market-fork'),'::before').height))<1 :
            !fork.width && node.bottom<left.top && left.bottom<right.top && right.bottom<panel.top)
      };
    });
    assert.deepEqual(entry,{
      title:"Entering the UAE with a new product or service", intro:"A company new to the UAE faces an earlier question. Who already has access to the buyers you need?",
      headings:['Sell directly','Work with a distributor','Validate before you commit'],
      copy:["Compare the cost of building your own sales operation with the margin you would share with a distributor.","A distributor may have relationships with procurement teams that would take a direct sales hire months to develop. Ask for evidence of recent sales in your category and find out which competing products the distributor represents."],
      validation:"The launch plan sets out which buyer group to approach first, the offer to put in front of them and what would justify committing to stock or extra staff. If customers need to compare the offer in English and Arabic, include the cost of preparing and supporting both versions.",
      labels:['Direct route','Distributor route'],
      neutral:true, static:true, aligned:true, branches:true
    },'Market entry at '+width);
    // Budget meeting toolkit
    const toolkit=await p.evaluate(()=>{
      const section=document.querySelector('#deliverables');
      const q=s=>section.querySelector(s), rect=e=>e.getBoundingClientRect();
      const dash=q('.decision-toolkit'), note=q('.forecast-insight');
      const modules=[...dash.querySelectorAll('article')];
      const desktop=matchMedia('(min-width: 48rem)').matches;
      const ref=rect(document.querySelector('.market-validation'));
      const canvas=document.createElement('canvas').getContext('2d');
      function luminance(color) {
        canvas.fillStyle=color;
        canvas.fillRect(0,0,1,1);
        const [r,g,b]=Array.from(canvas.getImageData(0,0,1,1).data,n=>{
          const v=n/255;
          return v<=.04045 ? v/12.92 : ((v+.055)/1.055)**2.4;
        });
        return .2126*r+.7152*g+.0722*b;
      }
      function readable(surface,selectors) {
        const bg=luminance(getComputedStyle(surface).backgroundColor);
        const elements=selectors===':scope' ? [surface] : [...surface.querySelectorAll(selectors)];
        return elements.length>0 && elements.every(el=>{
          const fg=luminance(getComputedStyle(el).color);
          return (Math.max(fg,bg)+.05)/(Math.min(fg,bg)+.05)>=4.5;
        });
      }
      return {
        anchor:document.querySelector('.consult-index a[href="#deliverables"]').textContent,
        title:q('h2').textContent, intro:q('h2 + p').textContent,
        headings:[...section.querySelectorAll('h3')].map(e=>e.textContent.trim()),
        modules:modules.map(el=>[el.querySelector('.toolkit-category').textContent.trim().replace(/\s+/g,' '),
          el.querySelector('h4').textContent,el.querySelector('p').textContent]),
        outcomes:[...q('.toolkit-outcomes').children].map(e=>e.textContent),
        conclusion:note.querySelector('p').textContent,
        static:!q('a,button,input,select,textarea,details,[tabindex],[role=button],progress,meter') &&
          !section.getAnimations({subtree:true}).length &&
          [...section.querySelectorAll('svg')].every(el=>el.getAttribute('aria-hidden')==='true'),
        surfaces:getComputedStyle(dash).backgroundColor==='rgb(20, 33, 61)' &&
          getComputedStyle(note).backgroundColor==='rgb(245, 245, 245)' &&
          modules.every(el=>getComputedStyle(el).backgroundColor===getComputedStyle(modules[0]).backgroundColor &&
            luminance(getComputedStyle(el).backgroundColor)>luminance(getComputedStyle(dash).backgroundColor)),
        contrast:modules.every(el=>readable(el,'.toolkit-category, span, h4, p')) &&
          readable(note,'h3,p') && readable(dash,'h3,li') &&
          readable(document.querySelector('#delivery .plan-owner'),'h3,p') &&
          [...document.querySelectorAll('#delivery article')].every(row=>readable(row,'h3,p')) &&
          readable(document.querySelector('#delivery .plan-decision'),':scope'),
        aligned:[dash,note].every(el=>rect(el).left===ref.left && rect(el).right===ref.right) &&
          rect(dash).bottom<rect(note).top && modules.every((el,i)=>{
            const r=rect(el);
            if (!desktop) return !i || rect(modules[i-1]).bottom<r.top;
            if (!(i%2)) return !i || rect(modules[i-2]).bottom<r.top;
            const prev=modules[i-1], left=rect(prev);
            return left.right<r.left && left.top===r.top && left.height===r.height &&
              Math.abs(left.width-r.width)<.02 && ['svg','h4','p'].every(sel=>
                rect(prev.querySelector(sel)).top===rect(el.querySelector(sel)).top);
          })
      };
    });
    assert.deepEqual(toolkit,{
      anchor:'Deliverables', title:"What you'll have for the next budget meeting",
      intro:"We deliver the recommendations in a form your team can use to approve, defer or stop an investment.",
      headings:['Your decision toolkit','Reduce uncertainty before spending'],
      modules:[
        ["01 Investment priorities", "Which opportunity goes first?", "A comparison of likely returns and the assumptions behind them"],
        ["02 Budget and resources", "How much should we commit?", "A test budget and the people or systems the work depends on"],
        ["03 Deferred opportunities", "What can wait?", "The options we'd defer and what would change that advice"],
        ["04 Ownership and review", "Who decides whether to continue?", "A named owner, a review date and the result that would justify further spending"]
      ],
      outcomes:['Approve','Defer','Stop'], conclusion:"Where a forecast relies on information you don't yet have, we identify the least expensive way to find out. For a new service, that could be a handful of conversations with existing customers before commissioning a campaign.",
      static:true, surfaces:true, contrast:true, aligned:true
    },'Deliverables at '+width);
    // Implementation partnership
    const partnership=await p.evaluate(()=>{
      const section=document.querySelector('#delivery');
      const q=sel=>section.querySelector(sel), rect=e=>e.getBoundingClientRect();
      const panel=q('.plan-owner'), strip=q('.plan-decision'), support=q('.plan-support');
      const rows=[...support.querySelectorAll('article')];
      const a=rect(panel), b=rect(support), c=rect(strip);
      const ref=rect(document.querySelector('.decision-toolkit'));
      const desktop=matchMedia('(min-width: 56rem)').matches;
      const bg=el=>getComputedStyle(el).backgroundColor;
      const hospitality=document.querySelector('#hospitality');
      return {
        copy:[...section.querySelectorAll('h2,h3,p')].map(e=>e.textContent.trim()),
        related:q('span[data-related]:not([href])').dataset.related,
        static:!q('a,button,input,select,textarea,details,[tabindex],[role=button]') &&
          !section.getAnimations({subtree:true}).length &&
          [...section.querySelectorAll('svg')].every(e=>e.getAttribute('aria-hidden')==='true'),
        layout:a.left===ref.left && Math.abs(b.right-ref.right)<.02 && c.top>b.bottom &&
          c.left===ref.left && c.right===ref.right &&
          (desktop ? a.top===b.top && Math.abs(a.bottom-b.bottom)<.02 && a.right<b.left &&
            Math.abs(a.width/(a.width+b.width)-.4)<.001 : a.bottom<b.top && a.width===b.width) &&
          rows.length===3 && rows.every((e,i)=>rect(e).width===b.width &&
            (!i || rect(e).top>rect(rows[i-1]).bottom)),
        surfaces:bg(panel)==='rgb(20, 33, 61)' && rows.every(e=>bg(e)==='rgb(245, 245, 245)') &&
          bg(strip)===bg(rows[0].querySelector('svg')) && bg(strip)!=='rgba(0, 0, 0, 0)',
        hospitality:hospitality.nextElementSibling===section &&
          hospitality.querySelector('h2').textContent==='How we approached growth for a holiday rental platform' &&
          hospitality.querySelector('.pending-summary[aria-disabled=true]:not([href])').textContent==='See the hospitality project summary'
      };
    });
    assert.deepEqual(partnership,{
      copy:[
        "Who takes the plan forward?",
        "If your sales team is losing buyers between a quote request and a callback, a larger campaign could make the backlog worse.",
        "Your strategy. Your decision.",
        "Your team can carry out the plan.",
        "Separate estimates before approval",
        "Marketing",
        "Our marketing team can check the source of those enquiries.",
        "CRM specialists",
        "Our CRM specialists trace what happened after submission.",
        "Delivery estimates",
        "When a recommendation calls for paid campaign management or a technical change, we can estimate that work separately before you approve it.",
        "That gives you a basis for choosing which change to fund first."
      ],
      related:'/services/performance-marketing/', static:true, layout:true, surfaces:true, hospitality:true
    },'Implementation partnership at '+width);
    const hero = await p.evaluate(()=>{
      const q = selector=>document.querySelector('.consult-hero '+selector);
      const svg=q('.decision'), bounds=svg.getBoundingClientRect();
      const sizes=['h1','.question','.question + p','.btn'].map(s=>parseFloat(getComputedStyle(q(s)).fontSize));
      const labels=[...svg.querySelectorAll('text')];
      const copy=q('h1').textContent==='Growth strategy consulting in Dubai and the UAE' &&
        q('.question').textContent==="An Abu Dhabi customer wants regular visits from your Dubai maintenance team. How many visits would cover the trip and the Dubai work you would have to turn down?" &&
        q('.question + p').textContent==="UAE Growth Agency helps owners and commercial directors decide which customers, markets and sales channels are worth the investment. Bring us a decision like this one. We’ll help you work out what you need to know before you commit." &&
        !q('.offer') && q('.btn').nextElementSibling===null &&
        q('.btn').textContent==='Get my free growth review' && q('.btn').hash==='#get-your-uae-growth-blueprint';
      const accessible=svg.getAttribute('role')==='img' &&
        document.getElementById(svg.getAttribute('aria-labelledby')).textContent.includes('Abu Dhabi') &&
        document.getElementById(svg.getAttribute('aria-describedby')).textContent.includes('local partner');
      return {sizes, copy, accessible, choices:labels.map(t=>t.textContent),
        readable:labels.length===7 && labels.every(label=>{
          const r=label.getBoundingClientRect();
          return r.left>=bounds.left && r.right<=bounds.right && r.top>=bounds.top && r.bottom<=bounds.bottom &&
            parseFloat(getComputedStyle(label).fontSize)*bounds.width/440>=12;
        })};
    });
    console.log('RESULT hero',width,JSON.stringify(hero));
    assert.deepEqual(hero.choices,['Send your own crew','Use a local partner','EVALUATE','Travel costs','Contribution','Capacity','Informed investment decision']);
    assert(hero.readable && hero.copy && hero.accessible && hero.sizes[0]>hero.sizes[1] && hero.sizes[1]>hero.sizes[2]);
    if(width>=1280) {
      assert(hero.sizes[0]>=56 && hero.sizes[0]<=60);
      assert.deepEqual(hero.sizes.slice(1),[20,18,16]);
    }
    // Capture the whole hero without the fixed mobile controls crossing the stitched image.
    const clip = await p.$eval('.consult-hero',e=>({x:0,y:0,width:innerWidth,height:Math.ceil(e.getBoundingClientRect().bottom)}));
    await p.setViewport({width,height:clip.height+180});
    await p.screenshot({path:OUT+'/hero-refined-'+width+'.png',clip});
    await p.setViewport({width,height:850});
    await p.screenshot({path:OUT+'/strategy-'+width+'.png',fullPage:true});
    const review=await p.$eval('.review',section=>{
      const f=section.querySelector('form'), q=s=>section.querySelector(s);
      const r=e=>e.getBoundingClientRect(), card=r(q('.formcard')), offer=r(q('.review-offer'));
      const ref=r(document.querySelector('.faq-panel')), button=q('button');
      const inputs=[...f.querySelectorAll('input,textarea')];
      const paired=button.clientWidth+2>=352;
      return {
        copy:['h2','.review-offer > p','.review-outcome p','#service-name','legend','#review-guidance','button'].map(s=>q(s).textContent),
        fields:inputs.map(e=>[e.name,e.type,e.required,e.labels[0].textContent]),
        links:[...q('.review-offer').querySelectorAll('a')].map(a=>a.getAttribute('href')),
        secure:[q('.review-call'),q('.review-chat')].every(a=>a.target==='_blank' &&
          a.relList.contains('noopener') && a.relList.contains('noreferrer') && r(a).height>=44),
        layout:offer.left===ref.left && card.right===ref.right &&
          (innerWidth>=960 ? Math.abs(offer.width-card.width)<.02 && offer.right<card.left : offer.bottom<card.top) &&
          [0,2].every(i=>paired ? r(inputs[i]).right<r(inputs[i+1]).left && r(inputs[i]).top===r(inputs[i+1]).top :
            r(inputs[i]).bottom<r(inputs[i+1]).top) &&
          [...inputs,button].every(e=>r(e).height>=44) && r(button).width===r(inputs[4]).width,
        colors:getComputedStyle(section).backgroundColor==='rgb(20, 33, 61)' &&
          getComputedStyle(q('.formcard')).backgroundColor==='rgb(255, 255, 255)' &&
          getComputedStyle(button).backgroundColor==='rgb(252, 163, 17)',
        status:!!q('#service-msg[role=status][aria-live=polite][aria-atomic=true]') &&
          !!q('fieldset[aria-describedby=review-guidance]') && !section.textContent.includes('business day')
      };
    });
    assert.deepEqual(review,{
      copy:["Get your UAE Growth Blueprint","Describe the investment you're considering and what you would put on hold to fund it.","The free review identifies the assumption most likely to change your decision.","Growth strategy",
        "Phone/WhatsApp or work email *","Provide at least one contact method.","Get my free growth review"],
      fields:[['name','text',true,'Name *'],['business','text',true,'Business or website *'],
        ['phone','tel',false,'Phone/WhatsApp'],['email','email',false,'Work email'],
        ['investment','textarea',false,'Which investment are you considering, and what is the alternative? (optional)']],
      links:['https://calendly.com/connect-uaegrowthagency/30min?utm_source=uga&utm_medium=website&utm_campaign=growth-strategy','https://wa.me/917859951965?text=Hi%20UAE%20Growth%20Agency%2C%20I%E2%80%99m%20weighing%20up%20two%20growth%20options%20for%20my%20business.%20The%20decision%20is%20about%20','/#final-form'],secure:true,layout:true,colors:true,status:true
    },'Consultation at '+width);
    // FAQ checks
    const faqCopy=[
      ["What's the difference between the free Blueprint and a paid growth strategy?", "The Blueprint identifies one opportunity worth investigating and explains why. A paid engagement compares your options in detail and gives your team a budget and an implementation plan."],
      ["How much does growth strategy consulting cost in Dubai?", "We quote according to the markets, products and sales channels you want to assess. Reviewing one service in Dubai takes less research than planning a launch across several emirates. We agree the fee and delivery date before starting."],
      ["What if we have very little sales data?", "Recent quotations, customer enquiries and a conversation with the person handling sales can give us a starting point. We'll identify what to record next before relying on those figures for a forecast."],
      ["Does the strategy include implementation?", "The plan assigns responsibility and identifies the work to commission. Delivery by UGA needs its own scope and fee."],
      ["How soon will we have a plan?", "The date depends on how many markets you want to compare and whether we need customer interviews. Tell us about any board meeting, lease decision or budget deadline. We can identify which questions must be answered by then."]
    ];
    assert.deepEqual(await p.$eval('#faqs',section=>[
      section.querySelector('h2').textContent,
      ...Array.from(section.querySelectorAll('details'),d=>[
        d.querySelector('summary span:nth-child(2)').textContent,d.querySelector('p').textContent])
    ]),['Questions about growth strategy consulting',...faqCopy]);
    const faqState=async active=>{
      const valid=await p.evaluate(active=>{
        const panel=document.querySelector('.faq-panel'), rect=e=>e.getBoundingClientRect();
        const ref=rect(document.querySelector('.decision-toolkit'));
        const navy='rgb(20, 33, 61)', white='rgb(255, 255, 255)';
        if(rect(panel).left!==ref.left || rect(panel).right!==ref.right ||
           getComputedStyle(panel).backgroundColor!==white || panel.getAnimations({subtree:true}).length ||
           panel.querySelector('a,button,input,[tabindex],[data-related]') ||
           !document.querySelector('.consult-index a[href="#faqs"]')) return false;
        return [...panel.children].every((d,i)=>{
          const open=i===active, s=d.querySelector('summary'), a=d.querySelector('p');
          const [num,label,sign]=s.children, cs=getComputedStyle;
          const accent=open?'rgb(252, 163, 17)':'rgb(159, 99, 2)';
          return d.open===open && d.name==='service-faq' && num.textContent===String(i+1).padStart(2,'0') &&
            [num,sign].every(e=>e.getAttribute('aria-hidden')==='true' && cs(e).color===accent) &&
            cs(sign,'::before').backgroundColor===accent && (cs(sign,'::after').content==='none')===open &&
            cs(d).backgroundColor===(open?navy:'rgba(0, 0, 0, 0)') && cs(s).color===(open?white:navy) &&
            rect(s).height>=44 && rect(s).width===rect(d).width && rect(label).right<rect(sign).left &&
            s.scrollWidth<=s.clientWidth && (!open || (cs(a).color===white && a.scrollWidth<=a.clientWidth &&
              a.scrollHeight<=a.clientHeight+1 && rect(a).bottom<=rect(d).bottom+.02 &&
              rect(a).top>=rect(s).bottom && rect(a).width>0));
        });
      },active);
      assert(valid,'FAQ presentation at '+width+' active '+active);
    };
    await faqState(-1);
    const summaries=await p.$$('#faqs summary');
    const client=await p.createCDPSession();
    const checkDisclosure=async expanded=>{
      const {nodes}=await client.send('Accessibility.getFullAXTree');
      const control=nodes.find(n=>n.name?.value===faqCopy[0][0] && n.properties?.some(x=>x.name==='expanded'));
      assert.equal(control?.properties.find(x=>x.name==='expanded').value.value,expanded);
      assert.equal(nodes.some(n=>n.name?.value===faqCopy[0][1]),expanded);
    };
    await checkDisclosure(false);
    await p.emulateMediaFeatures([{name:'prefers-reduced-motion',value:'reduce'}]);
    await summaries[0].focus();
    await p.keyboard.press('Tab');
    assert(await summaries[1].evaluate(s=>s===document.activeElement));
    await p.keyboard.down('Shift');
    await p.keyboard.press('Tab');
    await p.keyboard.up('Shift');
    const focusVisible=()=>summaries[0].evaluate(s=>s===document.activeElement &&
      s.matches(':focus-visible') && getComputedStyle(s).outlineStyle==='solid' &&
      getComputedStyle(s).outlineColor===(s.parentElement.open?'rgb(252, 163, 17)':'rgb(159, 99, 2)'));
    assert(await focusVisible());
    await p.keyboard.press('Enter');
    await faqState(0);
    await checkDisclosure(true);
    assert(await focusVisible());
    await p.keyboard.press('Space');
    await faqState(-1);
    await p.emulateMediaFeatures([]);
    if(width<=390) await client.send('Emulation.setTouchEmulationEnabled',{enabled:true});
    const activate=async s=>{
      const {x,y}=await s.evaluate(e=>{
        e.scrollIntoView({block:'center',behavior:'instant'});
        const r=e.getBoundingClientRect();
        return {x:r.left+6,y:r.top+r.height/2};
      });
      if(width<=390) await p.touchscreen.tap(x,y);
      else await p.mouse.click(x,y);
    };
    for(const [i,s] of summaries.entries()){
      await activate(s);
      await faqState(i);
      await activate(s);
      await faqState(-1);
      await activate(s);
      await faqState(i);
    }
    await activate(summaries.at(-1));
    await faqState(-1);
    if(width<=390) await client.send('Emulation.setTouchEmulationEnabled',{enabled:false});
    await client.detach();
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
  await p.$eval('#service-form',f=>{
    f.requestSubmit();
    f.requestSubmit();
  });
  assert(await p.$eval('#service-form',f=>f.querySelector('button').disabled && !!f.querySelector('.msg--sending')));
  await p.waitForSelector('#service-msg.msg--err:not(:empty)');
  assert(await p.$eval('#review-name',e=>e.value==='Demo'));
  await p.evaluate(()=>{window.accept=true;document.querySelector('#review-email').value='';});
  await p.type('#review-phone','123456789');
  await submit();
  await p.waitForSelector('#service-msg.msg--ok');
  assert.deepEqual(await p.evaluate(()=>calls),[true,true]);
  assert(await p.$eval('#review-name',e=>!e.value));
  assert(await p.$eval('#service-msg',e=>e.textContent==='Thank you, Demo! Your request has been submitted.'));
  // The same intercepted provider handles retries and optional empty notes.
  await p.evaluate(()=>{
    const f=document.querySelector('#service-form');
    Object.assign(f.elements.name,{value:'Demo'});
    f.elements.business.value='Example';
    f.elements.email.value='demo@example.com';
    f.elements.phone.value='+971 50 123 4567';
  });
  for(const mode of ['network','unexpected','http','malformed','success']){
    await p.evaluate(mode=>window.mode=mode,mode);
    await submit();
    await p.waitForSelector(mode==='success'?'#service-msg.msg--ok':'#service-msg.msg--err');
    assert(await p.$eval('#service-form',(f,ok)=>!f.querySelector('button').disabled &&
      f.elements.business.value===(ok?'':'Example') && !f.querySelector('.msg').textContent.includes('raw provider'),mode==='success'));
  }
  assert.deepEqual(await p.evaluate(()=>calls),Array(7).fill(true));
  // Verify mobile touch activation, tab order and clearance of the fixed contact.
  await p.setViewport({width:320,height:640,hasTouch:true});
  await p.goto(new URL(path,BASE).href,{waitUntil:'networkidle2'});
  await p.focus('.review-call');
  for(const selector of ['.review-chat','.review-fallback a','#review-name','#review-business','#review-phone',
    '#review-email','#investment-note','#service-form button']){
    await p.keyboard.press('Tab');
    assert(await p.$eval(selector,async e=>{
      await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
      const r=e.getBoundingClientRect(), w=document.querySelector('.wa').getBoundingClientRect();
      return document.activeElement===e && e.matches(':focus-visible') && getComputedStyle(e).outlineStyle!=='none' &&
        (r.right<=w.left || r.bottom<=w.top || r.top>=w.bottom);
    }),selector);
  }
  await p.$eval('#service-form button',e=>e.scrollIntoView({behavior:'instant',block:'center'}));
  await p.tap('#service-form button');
  assert(await p.$eval('#review-name',e=>e===document.activeElement && e.getAttribute('aria-describedby')==='service-msg'));
  await p.type('#review-name','Demo');
  await submit();
  assert(await p.$eval('#review-business',e=>e===document.activeElement));
  await p.type('#review-business','Example');
  await p.type('#review-email','demo@example.com');
  await p.evaluate(()=>{window.accept=true;window.mode='email';});
  await p.$eval('#service-form button',e=>e.scrollIntoView({behavior:'instant',block:'center'}));
  await p.tap('#service-form button');
  await p.waitForSelector('#service-msg.msg--ok');
  assert.deepEqual(await p.evaluate(()=>calls),[true]);
  await p.setCacheEnabled(false);
  omitConfig=true;
  await p.goto(new URL(path,BASE).href,{waitUntil:'networkidle2'});
  await p.type('#review-name','Demo');
  await p.type('#review-business','Example');
  await p.type('#review-phone','123456789');
  await submit();
  assert(await p.$eval('#service-form',f=>f.querySelector('.msg--err') && !f.querySelector('button').disabled &&
    f.elements.phone.value==='123456789' && !window.calls.length && !window.WEB3FORMS_ACCESS_KEY));
  omitConfig=false;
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
