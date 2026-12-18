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
  var tops = steps.map(function (s) { return Math.round(s.getBoundingClientRect().top); });
  if (wide) ok('process: desktop = all six on one horizontal line', new Set(tops).size === 1, tops.join());
  else if (tablet) ok('process: tablet = 3 + 3', new Set(tops).size === 2 && tops[0] === tops[2] && tops[3] === tops[5], tops.join());
  else ok('process: mobile = stacked vertically', tops.every(function (t, i) { return i === 0 || t > tops[i - 1]; }), tops.join());
  var mk = cs(steps[0], 'backgroundColor', '::before');
  ok('process: amber marker on the first step only', mk === 'rgb(252, 163, 17)' && cs(steps[1], 'content', '::before') === 'none', mk);
  ok('process: line is a 1px hairline-strong', cs(steps[0], 'borderTopWidth') === '1px' && cs(steps[0], 'borderTopStyle') === 'solid');
  ok('process: no cards (no radius, no bg, no shadow)', steps.every(function (s) { return cs(s, 'borderTopLeftRadius') === '0px' && cs(s, 'backgroundColor') === 'rgba(0, 0, 0, 0)' && cs(s, 'boxShadow') === 'none'; }));

  // ---- 14 cta ----
  var cta = $('section.cta'), fc = cta.querySelector('.formcard'), ct = cta.querySelector('.cta__content');
  ok('cta: paper background', cs(cta, 'backgroundColor') === 'rgb(245, 245, 245)');
  ok('cta: form hooks intact (#final-form, #final-msg, names, ids)', !!$('#final-form') && !!$('#final-msg') && $('#final-msg').getAttribute('role') === 'status' && ['name', 'business', 'contact', 'need'].every(function (n) { return $('#final-form [name="' + n + '"]'); }) && ['f-name', 'f-biz', 'f-contact', 'f-need'].every(function (i) { return document.getElementById(i); }));
  ok('cta: same .formcard / .field styling as the hero', cs(fc, 'borderTopLeftRadius') === cs($('#blueprint-form'), 'borderTopLeftRadius') && cs(fc, 'borderTopColor') === cs($('#blueprint-form'), 'borderTopColor') && cs($('#f-name'), 'borderTopLeftRadius') === cs($('#h-name'), 'borderTopLeftRadius') && cs($('#f-name'), 'minHeight') === cs($('#h-name'), 'minHeight'));
  var lis = $$('.cta__list li');
  ok('cta: 13 plain list items, no chips', lis.length === 13 && lis.every(function (l) { return cs(l, 'borderTopLeftRadius') === '0px' && cs(l, 'backgroundColor') === 'rgba(0, 0, 0, 0)'; }));
  ok('cta: list is two columns', new Set(lis.map(function (l) { return Math.round(l.getBoundingClientRect().left); })).size === 2);
  var tel = $('#final-form a[href^="tel:"]');
  ok('cta: phone link text sentence case, no arrow, still a marked placeholder', tel && tel.textContent.trim() === 'Talk to a growth specialist' && tel.hasAttribute('data-placeholder') && tel.getAttribute('href') === 'tel:+97100000000' && !/[→&]rarr|→/.test(tel.innerHTML));
  var fr = fc.getBoundingClientRect(), cr = ct.getBoundingClientRect();
  ok('cta: ' + (mobile || !mq('(min-width: 56.25rem)') ? 'headline above form (stacked)' : 'form left, headline right'), (mobile || !mq('(min-width: 56.25rem)')) ? cr.top < fr.top : fr.right <= cr.left + 1);
  ok('cta: labels in sentence case', $$('#final-form label').map(function (l) { return l.textContent.replace('*', '').trim(); }).join('|') === 'Your name|Business name / domain|Phone, WhatsApp, or email|Primary growth priority');

  // ---- 15 finale ----
  var fin = $('section.finale');
  ok('finale: centered', cs(fin, 'textAlign') === 'center' && cs(fin.querySelector('h2'), 'textAlign') === 'center');
  var centered = $$('main > section').filter(function (s) { return cs(s, 'textAlign') === 'center'; });
  ok('finale: the ONLY centered section', centered.length === 1 && centered[0] === fin, centered.length);
  ok('finale: white background, display headline, amber button with navy text', cs(fin, 'backgroundColor') === 'rgb(255, 255, 255)' && /Urbanist/.test(cs(fin.querySelector('h2'), 'fontFamily')) && cs(fin.querySelector('.btn'), 'backgroundColor') === 'rgb(252, 163, 17)' && cs(fin.querySelector('.btn'), 'color') === 'rgb(20, 33, 61)');
  ok('finale: headline "Get found. Get chosen. Grow." and no grad/eyebrow', fin.querySelector('h2').textContent.replace(/\s+/g, ' ').trim() === 'Get found. Get chosen. Grow.' && !fin.querySelector('.grad,.eyebrow,.eyebrow-badge'));
  ok('finale: desc keeps its two sentences', fin.querySelector('.finale__desc').textContent.replace(/\s+/g, ' ').trim() === 'Strategy, marketing, design and technology connected around one goal: Growing your business.');

  // ---- footer ----
  var ft = $('footer.footer'), img = ft.querySelector('img');
  ok('footer: navy background, white text role, muted text', cs(ft, 'backgroundColor') === 'rgb(20, 33, 61)' && cs(ft.querySelector('.footer__where'), 'color') === 'rgba(255, 255, 255, 0.72)');
  ok('footer: double rule above (3px double navy), background stops at padding box', cs(ft, 'borderTopStyle') === 'double' && cs(ft, 'borderTopWidth') === '3px' && cs(ft, 'borderTopColor') === 'rgb(20, 33, 61)' && cs(ft, 'backgroundClip') === 'padding-box');
  ok('footer: PNG logo with explicit width/height and no distortion', img.getAttribute('width') === '240' && img.getAttribute('height') === '121' && Math.abs(img.getBoundingClientRect().width / img.getBoundingClientRect().height - 240 / 121) < 0.02, img.getBoundingClientRect().width.toFixed(0) + 'x' + img.getBoundingClientRect().height.toFixed(0));
  ok('footer: year span is the current year', $('#year').textContent === String(new Date().getFullYear()));
  ok('footer: location line and copyright present', /Dubai & Abu Dhabi, United Arab Emirates/.test(ft.querySelector('.footer__where').textContent) && /All rights reserved/.test(ft.querySelector('.footer__legal').textContent));
  ok('footer: legal rule spans the full width', Math.abs(ft.querySelector('.footer__legal').getBoundingClientRect().width - ft.querySelector('.wrap').clientWidth + 2 * parseFloat(cs(ft.querySelector('.wrap'), 'paddingLeft'))) < 2);

  // ---- WhatsApp button ----
  var wa = $('#whatsapp-btn'), wr = wa.getBoundingClientRect(), txt = wa.querySelector('.wa__text');
  ok('whatsapp: navy bg, white text, white icon, 6px radius, no shadow', cs(wa, 'backgroundColor') === 'rgb(20, 33, 61)' && cs(wa, 'color') === 'rgb(255, 255, 255)' && cs(wa.querySelector('svg'), 'fill') === 'rgb(255, 255, 255)' && cs(wa, 'borderTopLeftRadius') === '6px' && cs(wa, 'boxShadow') === 'none');
  ok('whatsapp: no pulse element, no animation or transform loop', !wa.querySelector('.whatsapp-float__pulse,[class*=pulse]') && [wa].concat($$('#whatsapp-btn *')).every(function (e) { return cs(e, 'animationName') === 'none'; }));
  var rgbOf = function (v) { var q = v.match(/color\(srgb ([\d.]+) ([\d.]+) ([\d.]+)/); return q ? [q[1], q[2], q[3]].map(function (x) { return Math.round(x * 255); }) : (v.match(/\d+/g) || []); };  // color-mix() computes to color(srgb ...)
  var green = $$('*').filter(function (e) { var m = rgbOf(cs(e, 'backgroundColor')); var c = rgbOf(cs(e, 'color')); var g = function (a) { return a.length >= 3 && +a[1] > +a[0] + 40 && +a[1] > +a[2] + 40; }; return g(m) || g(c); });
  ok('whatsapp: no green anywhere on the page', green.length === 0, green.length);
  ok('whatsapp: link still the marked placeholder', wa.hasAttribute('data-placeholder') && /^https:\/\/wa\.me\/971000000000\?text=/.test(wa.getAttribute('href')) && wa.getAttribute('target') === '_blank' && /noopener/.test(wa.rel));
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
    ok('mobile: with no form on screen (process section) the bar and button are visible again', !document.documentElement.classList.contains('in-form') && cs(bar, 'visibility') === 'visible' && cs(wa, 'visibility') === 'visible', document.documentElement.className);
    $('#blueprint-form').scrollIntoView({ block: 'center', behavior: 'instant' }); await wait(700);
    ok('mobile: hero form on screen also hides them', document.documentElement.classList.contains('in-form') && cs(bar, 'visibility') === 'hidden');
  } else {
    fc.scrollIntoView({ block: 'center', behavior: 'instant' }); await wait(700);
    ok('desktop: whatsapp stays visible while the form is on screen', cs(wa, 'visibility') === 'visible' && cs(wa, 'opacity') === '1');
  }

  // ---- page-wide ----
  var els = $$('#process *, section.cta *, section.finale *, footer *, .sticky *, .wa').filter(function (e) { return !(e instanceof SVGElement); });
  ok('no gradients, shadows or text-shadows in 13-15 / footer / bars', els.every(function (e) { return cs(e, 'backgroundImage') === 'none' && cs(e, 'textShadow') === 'none' && (cs(e, 'boxShadow') === 'none'); }));
  var rad = new Set(); els.forEach(function (e) { rad.add(cs(e, 'borderTopLeftRadius')); });
  ok('radius only 0 or 6px', [].slice.call(rad).every(function (r) { return r === '0px' || r === '6px'; }), [].slice.call(rad).join());
  ok('no horizontal overflow', document.documentElement.scrollWidth <= innerWidth, document.documentElement.scrollWidth + '/' + innerWidth);
  ok('no eyebrow / arrow / chips / grad / thin leftovers anywhere in the document', !/eyebrow|&rarr;|→|class="[^"]*\b(chips|grad|thin|center|measure|cta-band|process-card|bento|ind-card)\b/.test(document.body.innerHTML.replace(/<script[\s\S]*?<\/script>/g, '')));
  ok('8 placeholders still marked in the DOM (13 while the 5 trust logos existed)', $$('[data-placeholder]').length === 8, $$('[data-placeholder]').length);
  ok('no duplicate ids', (function () { var ids = $$('[id]').map(function (e) { return e.id; }); return ids.length === new Set(ids).size; })());

  var pre = document.createElement('pre'); pre.id = 'jsresult'; pre.textContent = R.join('\n'); document.body.appendChild(pre);
});
