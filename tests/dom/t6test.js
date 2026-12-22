window.addEventListener('load', async function () {
  var R = [], ok = function (n, c, x) { R.push((c ? 'PASS ' : 'FAIL ') + n + (x !== undefined ? '  [' + x + ']' : '')); };
  var $ = function (s) { return document.querySelector(s); }, $$ = function (s) { return [].slice.call(document.querySelectorAll(s)); };
  var cs = function (el, p, ps) { return getComputedStyle(el, ps || null)[p]; };
  var wait = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
  var mq = function (q) { return window.matchMedia(q).matches; };
  var mobile = !mq('(min-width: 48rem)'), wide = mq('(min-width: 75rem)'), tablet = !mobile && !wide;
  R.push('-- context: ' + innerWidth + 'px ' + (mobile ? 'MOBILE' : tablet ? 'TABLET' : 'DESKTOP'));

  // ---- 13 process ----
  var steps = $$('#process .step');
  ok('process: 6 steps in an <ol>, numbers 01..06', steps.length === 6 && $('#process ol.steps') && steps.map(function (s) { return s.querySelector('.step__num').textContent; }).join() === '01,02,03,04,05,06');
  ok('process: titles in sentence case', steps.map(function (s) { return s.querySelector('h3').textContent; }).join('|') === 'Understand the business|Find the growth constraint|Build the roadmap|Execute as one team|Measure commercial progress|Keep improving');
  var tops = steps.map(function (s) { return s.offsetTop; });
  if (wide) ok('process: ascending desktop steps share a baseline', steps.every(function (s, i) {
    return (!i || tops[i] < tops[i-1]) && Math.abs(tops[i] + s.offsetHeight - tops[0] - steps[0].offsetHeight) <= 1;
  }), tops.join());
  else if (tablet) ok('process: tablet = 3 + 3', new Set(tops).size === 2 && tops[0] === tops[2] && tops[3] === tops[5], tops.join());
  else ok('process: mobile = stacked vertically', tops.every(function (t, i) { return i === 0 || t > tops[i - 1]; }), tops.join());
  ok('process: six amber top edges', steps.every(function (s) { return cs(s, 'borderTopColor') === 'rgb(252, 163, 17)' && cs(s, 'borderTopWidth') === '3px'; }));
  ok('process: navy final stage', cs(steps[5], 'backgroundColor') === 'rgb(20, 33, 61)');
  ok('process: no shadows or extra tab stops', steps.every(function (s) { return cs(s, 'boxShadow') === 'none' && s.tabIndex === -1; }));

  // ---- 14 cta ----
  var cta = $('section.cta'), fc = cta.querySelector('.formcard'), ct = cta.querySelector('.cta__content');
  ok('cta: navy background', cs(cta, 'backgroundColor') === 'rgb(20, 33, 61)');
  ok('cta: form hooks intact (#final-form, #final-msg, names, ids)', !!$('#final-form') && !!$('#final-msg') && $('#final-msg').getAttribute('role') === 'status' && ['name', 'business', 'contact', 'need'].every(function (n) { return $('#final-form [name="' + n + '"]'); }) && ['f-name', 'f-biz', 'f-contact', 'f-need'].every(function (i) { return document.getElementById(i); }));
  ok('cta: borderless white form with 50px inputs', cs(fc, 'backgroundColor') === 'rgb(255, 255, 255)' && cs(fc, 'borderTopWidth') === '0px' && cs($('#f-name'), 'minHeight') === '50px');
  var lis = $$('.cta__list li');
  ok('cta: all 13 areas grouped 4/4/5', lis.map(function (l) { return l.querySelector('p').textContent.split(', ').length; }).join() === '4,4,5');
  ok('cta: three vertically aligned categories', lis.length === 3 && new Set(lis.map(function (l) { return l.offsetLeft; })).size === 1);
  var phone = $('.nav__phone');
  ok('nav: official telephone in the shared menu', phone && phone.textContent.trim() === 'Contact us' && phone.getAttribute('aria-label') === 'Contact us by phone at UAE Growth Agency' && phone.querySelector('use[href="#i-phone"]') && phone.href === 'tel:+917859951965' && !phone.hasAttribute('data-placeholder'));
  var tel = $('#final-form a[href^="tel:"]');
  ok('cta: phone link text sentence case, no arrow, official telephone', tel && tel.textContent.trim() === 'Talk to a growth specialist' && !tel.hasAttribute('data-placeholder') && tel.getAttribute('href') === 'tel:+917859951965' && !/[→&]rarr|→/.test(tel.innerHTML));
  var fr = fc.getBoundingClientRect(), cr = ct.getBoundingClientRect();
  ok('cta: value proposition left, panel right or stacked before groups', mq('(min-width: 60rem)') ? cr.right <= fr.left : cr.bottom <= fr.top && fr.bottom <= $('.cta__assessment').getBoundingClientRect().top + 1);
  ok('cta: labels in sentence case', $$('#final-form label').map(function (l) { return l.textContent.replace('*', '').trim(); }).join('|') === 'Your name|Business name / domain|Phone, WhatsApp, or email|Primary growth priority');

  // ---- 15 finale ----
  var fin = $('section.finale');
  ok('finale: left aligned, not centred', cs(fin, 'textAlign') !== 'center' && cs(fin.querySelector('h2'), 'textAlign') !== 'center');
  var centered = $$('main > section').filter(function (s) { return cs(s, 'textAlign') === 'center'; });
  ok('finale: no section on the page is centred any more', centered.length === 0, centered.length);
  var ftx = fin.querySelector('.finale__text'), fcard = fin.querySelector('.finale__card'), tr0 = ftx.getBoundingClientRect(), cr0 = fcard.getBoundingClientRect();
  ok('finale: ' + (innerWidth >= 900 ? 'two columns, text left, card right' : 'one column, text first, card second'), innerWidth >= 900 ? (cr0.left >= tr0.right && Math.abs((tr0.top + tr0.height / 2) - (cr0.top + cr0.height / 2)) < 40) : (tr0.bottom <= cr0.top + 1 && Math.abs(tr0.left - cr0.left) < 2), tr0.right.toFixed(0) + '/' + cr0.left.toFixed(0));
  ok('finale: paper background, display headline, amber button with navy text', cs(fin, 'backgroundColor') === 'rgb(245, 245, 245)' && /Urbanist/.test(cs(fin.querySelector('h2'), 'fontFamily')) && cs(fin.querySelector('.btn'), 'backgroundColor') === 'rgb(252, 163, 17)' && cs(fin.querySelector('.btn'), 'color') === 'rgb(20, 33, 61)');
  ok('finale: headline "Get found. Get chosen. Grow." and no grad/eyebrow', fin.querySelector('h2').textContent.replace(/\s+/g, ' ').trim() === 'Get found. Get chosen. Grow.' && !fin.querySelector('.grad,.eyebrow,.eyebrow-badge'));
  ok('finale: "Grow." and the left kicker use --amber-text (rgb 159, 99, 2), kicker uppercase by CSS only', cs(fin.querySelector('.finale__grow'), 'color') === 'rgb(159, 99, 2)' && cs(fin.querySelector('.finale__kicker'), 'color') === 'rgb(159, 99, 2)' && cs(fin.querySelector('.finale__kicker'), 'textTransform') === 'uppercase' && fin.querySelector('.finale__kicker').textContent === 'Your next move');
  ok('finale: desc text', fin.querySelector('.finale__desc').textContent.replace(/\s+/g, ' ').trim() === 'Strategy, marketing, design and technology. Connected around one goal: your growth.');
  ok('finale: navy card, 6px radius, kicker, h3, three list items, button to #blueprint', cs(fcard, 'backgroundColor') === 'rgb(20, 33, 61)' && cs(fcard, 'borderTopLeftRadius') === '6px' && fcard.querySelector('.finale__card-kicker').textContent === 'Built for your business' && cs(fcard.querySelector('.finale__card-kicker'), 'color') === 'rgb(252, 163, 17)' && fcard.querySelector('h3').textContent.replace(/\s+/g, ' ').trim() === 'Your UAE Growth Blueprint.' && $$('.finale__list li').map(function (l) { return l.textContent; }).join('|') === 'Identify growth opportunities|Discover gaps in your digital presence|Build a clear roadmap for growth' && fcard.querySelector('.btn').getAttribute('href') === '#blueprint' && fcard.querySelector('.btn').textContent.trim() === 'Get your growth blueprint' && fcard.querySelector('.btn').getBoundingClientRect().height >= 44);
  var fl = fcard.querySelector('.finale__lines');
  ok('finale: diagonal lines are decorative (aria-hidden, no pointer events) and sit behind the text', fl.getAttribute('aria-hidden') === 'true' && cs(fl, 'pointerEvents') === 'none' && cs(fl, 'position') === 'absolute' && cs(fcard.querySelector('h3'), 'position') === 'relative' && cs(fcard, 'overflow') === 'hidden');

  // ---- footer ----
  var ft = $('footer.footer'), img = ft.querySelector('img');
  ok('footer: navy background, white text, muted copyright', cs(ft, 'backgroundColor') === 'rgb(20, 33, 61)' && cs(ft.querySelector('.footer__where'), 'color') === 'rgb(255, 255, 255)' && cs(ft.querySelector('.footer__legal'), 'color') === 'rgba(255, 255, 255, 0.72)');
  ok('footer: no rule above it (border-top 0, style none), plain navy background', cs(ft, 'borderTopWidth') === '0px' && cs(ft, 'borderTopStyle') === 'none' && cs(ft, 'backgroundColor') === 'rgb(20, 33, 61)')
  ok('finale: each check mark sits in a thin amber ring (1px, 50% radius, 22px)', $$('.finale__list li').length === 3 && $$('.finale__list li').every(function (l) { return cs(l, 'borderTopLeftRadius', '::before') === '50%' && cs(l, 'borderTopWidth', '::before') === '1px' && cs(l, 'borderTopColor', '::before') === 'rgb(252, 163, 17)' && cs(l, 'width', '::before') === '22px' && cs(l, 'height', '::before') === '22px'; }));
  ok('footer: PNG logo with explicit width/height and no distortion', img.src.endsWith('/assets/brand/logo-light-600.png') && img.getAttribute('width') === '600' && img.getAttribute('height') === '200' && Math.abs(img.getBoundingClientRect().width / img.getBoundingClientRect().height - 3) < 0.02, img.getBoundingClientRect().width.toFixed(0) + 'x' + img.getBoundingClientRect().height.toFixed(0));
  ok('footer: year span is the current year', $('#year').textContent === String(new Date().getFullYear()));
  ok('footer: location line and copyright present', /Strategy.{1,4}Marketing.{1,4}Design.{1,4}Technology/.test(ft.querySelector('.footer__where').textContent) && /Dubai & Abu Dhabi, UAE$/.test(ft.querySelector('.footer__where').textContent.trim()) && /All rights reserved/.test(ft.querySelector('.footer__legal').textContent));
  ok('footer: legal rule spans the full width', Math.abs(ft.querySelector('.footer__legal').getBoundingClientRect().width - ft.querySelector('.wrap').clientWidth + 2 * parseFloat(cs(ft.querySelector('.wrap'), 'paddingLeft'))) < 2);

  // ---- WhatsApp button ----
  var wa = $('#whatsapp-btn'), wr = wa.getBoundingClientRect(), txt = wa.querySelector('.wa__text');
  ok('whatsapp: navy bg, white text, white icon, 6px radius, no shadow', cs(wa, 'backgroundColor') === 'rgb(20, 33, 61)' && cs(wa, 'color') === 'rgb(255, 255, 255)' && cs(wa.querySelector('svg'), 'fill') === 'rgb(255, 255, 255)' && cs(wa, 'borderTopLeftRadius') === '6px' && cs(wa, 'boxShadow') === 'none');
  ok('whatsapp: no pulse element, no animation or transform loop', !wa.querySelector('.whatsapp-float__pulse,[class*=pulse]') && [wa].concat($$('#whatsapp-btn *')).every(function (e) { return cs(e, 'animationName') === 'none'; }));
  var rgbOf = function (v) { var q = v.match(/color\(srgb ([\d.]+) ([\d.]+) ([\d.]+)/); return q ? [q[1], q[2], q[3]].map(function (x) { return Math.round(x * 255); }) : (v.match(/\d+/g) || []); };  // color-mix() computes to color(srgb ...)
  var green = $$('*').filter(function (e) { var m = rgbOf(cs(e, 'backgroundColor')); var c = rgbOf(cs(e, 'color')); var g = function (a) { return a.length >= 3 && +a[1] > +a[0] + 40 && +a[1] > +a[2] + 40; }; return g(m) || g(c); });
  ok('whatsapp: no green anywhere on the page', green.length === 0, green.length);
  ok('whatsapp: official destination and encoded message', !wa.hasAttribute('data-placeholder') && wa.getAttribute('href') === 'https://wa.me/917859951965?text=Hi%20UAE%20Growth%20Agency%2C%20I%20would%20like%20to%20learn%20more%20about%20growing%20my%20business.' && wa.getAttribute('target') === '_blank' && /noopener/.test(wa.rel));
  ok('whatsapp: touch target >= 44px', wr.width >= 44 && wr.height >= 44, wr.width.toFixed(0) + 'x' + wr.height.toFixed(0));
  var tr = txt.getBoundingClientRect();
  ok('whatsapp: ' + (mobile ? 'icon only (label visually hidden but in the accessible name)' : 'icon and visible label'), mobile ? (tr.width <= 1 && wa.textContent.trim() === 'WhatsApp us' && wr.width <= 56) : (tr.width > 40 && wa.textContent.trim() === 'WhatsApp us'), 'label w=' + tr.width.toFixed(0));

  // ---- sticky bar ----
  var bar = $('.sticky'), br = bar.getBoundingClientRect();
  if (mobile) {
    ok('sticky: fixed to the bottom, white, hairline top, >= 72px', cs(bar, 'position') === 'fixed' && Math.abs(br.bottom - innerHeight) < 1 && cs(bar, 'backgroundColor') === 'rgb(255, 255, 255)' && cs(bar, 'borderTopWidth') === '1px' && br.height >= 72, br.height.toFixed(0));
    var sb = bar.querySelector('.btn');
    ok('sticky: amber button with navy text, "Get mine"', cs(sb, 'backgroundColor') === 'rgb(252, 163, 17)' && cs(sb, 'color') === 'rgb(20, 33, 61)' && sb.textContent.trim() === 'Get mine' && sb.getBoundingClientRect().height >= 44);
    ok('whatsapp: sits above the sticky bar with a gap', wr.bottom <= br.top - 8, 'gap=' + (br.top - wr.bottom).toFixed(0));
  } else ok('sticky: not displayed on tablet/desktop', cs(bar, 'display') === 'none');

  // mobile: nothing covers the footer's last line, nothing covers a form when it is in view
  if (mobile) {
    window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' }); await wait(500);
    var lg = $('.footer__legal').getBoundingClientRect(), b2 = bar.getBoundingClientRect();
    var rects = function (el) { var r = document.createRange(); r.selectNodeContents(el); return [].slice.call(r.getClientRects()); };
    var hit = function (a, b) { return !(a.right <= b.left - 4 || a.left >= b.right + 4 || a.bottom <= b.top - 4 || a.top >= b.bottom + 4); };
    var wrc = wa.getBoundingClientRect();
    var overlapWA = rects($('.footer__legal')).concat(rects($('.footer__where'))).filter(function (r) { return r.width > 0 && hit(r, wrc); }).length;
    ok('mobile: at page bottom no footer text touches the WhatsApp button', overlapWA === 0, overlapWA + ' overlapping line boxes');
    ok('mobile: at page bottom the copyright line is clear of the bar', lg.bottom <= b2.top - 4, 'legal.bottom=' + lg.bottom.toFixed(0) + ' bar.top=' + b2.top.toFixed(0));
    ok('mobile: page bottom is the navy footer (no white strip under it)', ft.getBoundingClientRect().bottom >= innerHeight - 1);
    var vis = function (e) { return cs(e, 'visibility') === 'visible'; };
    ok('mobile: at page bottom bar and button are visible', vis(bar) && vis(wa) && !document.documentElement.classList.contains('in-form'));
    fc.scrollIntoView({ block: 'center', behavior: 'instant' }); await wait(700);
    ok('mobile: with the final form on screen, html.in-form is set', document.documentElement.classList.contains('in-form'));
    ok('mobile: ...and the bar and the WhatsApp button are hidden (visibility:hidden, so not focusable either)', cs(bar, 'visibility') === 'hidden' && cs(wa, 'visibility') === 'hidden', cs(bar, 'visibility') + '/' + cs(wa, 'visibility'));
    $('#process').scrollIntoView({ block: 'start', behavior: 'instant' }); await wait(700);
    ok('mobile: bar returns while WhatsApp yields to the process list', !document.documentElement.classList.contains('in-form') && cs(bar, 'visibility') === 'visible' && wa.classList.contains('over-process') && !vis(wa), document.documentElement.className);
    $('#blueprint-form').scrollIntoView({ block: 'center', behavior: 'instant' }); await wait(700);
    ok('mobile: hero form on screen also hides them', document.documentElement.classList.contains('in-form') && cs(bar, 'visibility') === 'hidden');
  } else {
    fc.scrollIntoView({ block: 'center', behavior: 'instant' }); await wait(700);
    ok('desktop: whatsapp yields to the final form', cs(wa, 'visibility') === 'hidden');
  }

  // ---- page-wide ----
  var els = $$('#process *, section.cta *, section.finale *, footer *, .sticky *, .wa').filter(function (e) { return !(e instanceof SVGElement); });
  ok('no gradients, shadows or text-shadows in 13-15 / footer / bars', els.every(function (e) { return cs(e, 'backgroundImage') === 'none' && cs(e, 'textShadow') === 'none' && (cs(e, 'boxShadow') === 'none'); }));
  var rad = new Set(); els.forEach(function (e) { rad.add(cs(e, 'borderTopLeftRadius')); });
  ok('radius only 0 or 6px', [].slice.call(rad).every(function (r) { return r === '0px' || r === '6px'; }), [].slice.call(rad).join());
  ok('no horizontal overflow', document.documentElement.scrollWidth <= innerWidth, document.documentElement.scrollWidth + '/' + innerWidth);
  ok('no eyebrow / arrow / chips / grad / thin leftovers anywhere in the document', !/eyebrow|&rarr;|→|class="[^"]*\b(chips|grad|thin|center|measure|cta-band|process-card|bento|ind-card)\b/.test(document.body.innerHTML.replace(/<script[\s\S]*?<\/script>/g, '')));
  ok('only three case links remain marked', $$('[data-placeholder]').length === 3 && $$('.case__link[data-placeholder]').length === 3, $$('[data-placeholder]').length);
  ok('no duplicate ids', (function () { var ids = $$('[id]').map(function (e) { return e.id; }); return ids.length === new Set(ids).size; })());

  var pre = document.createElement('pre'); pre.id = 'jsresult'; pre.textContent = R.join('\n'); document.body.appendChild(pre);
});
