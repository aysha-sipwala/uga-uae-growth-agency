window.addEventListener('load', async function () {
  var R = [], ok = function (n, c, x) { R.push((c ? 'PASS ' : 'FAIL ') + n + (x !== undefined ? '  [' + x + ']' : '')); };
  var $ = function (s) { return document.querySelector(s); }, $$ = function (s) { return [].slice.call(document.querySelectorAll(s)); };
  var cs = function (el, p, pseudo) { return getComputedStyle(el, pseudo || null)[p]; };
  var narrow = window.matchMedia('(max-width: 56.1875rem)').matches;
  R.push('-- context: ' + (narrow ? 'NARROW' : 'WIDE') + ' (' + innerWidth + 'px)');

  // ---- picker hooks ----
  var box = $('#pbtns'), btns = [].slice.call(box.children), out = $('#levers');
  ok('picker: #pbtns has 10 children, all .pbtn buttons', btns.length === 10 && btns.every(function (b) { return b.classList.contains('pbtn') && b.tagName === 'BUTTON'; }));
  ok('picker: first pressed at load, others not', btns[0].getAttribute('aria-pressed') === 'true' && btns.slice(1).every(function (b) { return b.getAttribute('aria-pressed') === 'false'; }));
  ok('picker: .pout has aria-live=polite and contains #levers', $('.pout').getAttribute('aria-live') === 'polite' && $('.pout').contains(out));
  ok('picker: #levers filled at load from data-l', out.children.length === btns[0].dataset.l.split('|').length);
  var calls = 0, orig = Element.prototype.scrollIntoView;
  Element.prototype.scrollIntoView = function () { calls++; };
  var allOk = true, why = '';
  btns.forEach(function (b, i) {
    b.click();
    var want = b.dataset.l.split('|');
    var got = [].map.call(out.children, function (li) { return li.textContent; });
    var pressed = btns.filter(function (x) { return x.getAttribute('aria-pressed') === 'true'; });
    var plain = [].every.call(out.children, function (li) { return li.tagName === 'LI' && li.children.length === 0; });
    if (got.join('|') !== want.join('|') || pressed.length !== 1 || pressed[0] !== b || !plain) { allOk = false; why += ' #' + i; }
  });
  ok('picker: all 10 buttons render exactly their data-l as plain <li>, one pressed', allOk, why);
  ok('picker: scrollIntoView ' + (narrow ? 'called on every choice (narrow)' : 'not called (wide)'), narrow ? calls === 10 : calls === 0, calls);
  Element.prototype.scrollIntoView = orig;
  btns[2].click(); await new Promise(function (r) { setTimeout(r, 400); });
  ok('picker: selected = navy fill, white text', cs(btns[2], 'backgroundColor') === 'rgb(20, 33, 61)' && cs(btns[2], 'color') === 'rgb(255, 255, 255)');
  ok('picker: unselected = white, navy text, 6px radius, 1px border', cs(btns[0], 'backgroundColor') === 'rgb(255, 255, 255)' && cs(btns[0], 'borderTopLeftRadius') === '6px' && cs(btns[0], 'borderTopWidth') === '1px');
  var li = out.children[0];
  ok('picker: result bullet is an amber square', cs(li, 'backgroundColor', '::before') === 'rgb(252, 163, 17)' && cs(li, 'borderTopLeftRadius', '::before') === '0px', cs(li, 'backgroundColor', '::before'));
  ok('picker: buttons single column (all share one left edge)', new Set(btns.map(function (b) { return Math.round(b.getBoundingClientRect().left); })).size === 1);
  ok('picker: touch targets >= 44px', btns.every(function (b) { return b.getBoundingClientRect().height >= 44; }));
  var pr = $('.pout').getBoundingClientRect(), br = box.getBoundingClientRect();
  ok('picker: result ' + (narrow ? 'below' : 'beside') + ' the buttons', narrow ? pr.top >= br.bottom - 1 : pr.left > br.right);
  ok('picker: CTA link intact', $('.pout a.btn--primary').getAttribute('href') === '#blueprint-form');

  // ---- cases ----
  var cases = $$('#cases .case');
  ok('cases: 3 articles (1 lead + 2)', cases.length === 3 && cases[0].classList.contains('case--lead'));
  ok('cases: no <img> and no Unsplash anywhere in the section', $$('#cases img').length === 0 && $('#cases').innerHTML.indexOf('unsplash') < 0);
  ok('cases: each has an inline svg with role=img and a real aria-label', cases.every(function (c) { var s = c.querySelector('svg'); return s && s.getAttribute('role') === 'img' && s.getAttribute('aria-label').length > 40; }));
  ok('cases: box = white, 1px hairline, 6px radius, no shadow', cases.every(function (c) { return cs(c, 'backgroundColor') === 'rgb(255, 255, 255)' && cs(c, 'borderTopWidth') === '1px' && cs(c, 'borderTopLeftRadius') === '6px' && cs(c, 'boxShadow') === 'none'; }));
  ok('cases: tags are plain text (no background, no border, no radius)', $$('.case__tag').every(function (t) { return cs(t, 'backgroundColor') === 'rgba(0, 0, 0, 0)' && cs(t, 'borderTopWidth') === '0px' && cs(t, 'borderTopLeftRadius') === '0px'; }));
  var links = $$('.case__link');
  ok('cases: 3 links, text "Read the case study", no arrow, placeholder-marked', links.length === 3 && links.every(function (a) { return a.textContent.trim() === 'Read the case study' && a.hasAttribute('data-placeholder') && !/[→➜➔►▶]/.test(a.innerHTML) && a.innerHTML.indexOf('&rarr;') < 0 && a.querySelector('span') === null; }));
  ok('cases: link aria-label starts with the visible text (WCAG 2.5.3)', links.every(function (a) { return a.getAttribute('aria-label').indexOf('Read the case study') === 0; }));
  ok('cases: exactly one amber node per diagram', $$('#cases svg').every(function (s) { return s.querySelectorAll('.dg-key').length === 1; }));
  ok('cases: diagram strokes are navy, node fill amber', $$('#cases .dg-line').every(function (l) { return cs(l, 'stroke') === 'rgb(20, 33, 61)'; }) && cs($('#cases .dg-key'), 'fill') === 'rgb(252, 163, 17)');
  ok('cases: small-card diagrams are the same height (text rows align)', Math.abs(cases[1].querySelector('.case__fig').getBoundingClientRect().height - cases[2].querySelector('.case__fig').getBoundingClientRect().height) < 1 || narrow);
  ok('cases: diagram label size > 11px rendered (>11 at 360 and up)', $$('#cases .dg-txt').every(function (t) { var s = t.ownerSVGElement; return parseFloat(cs(t, 'fontSize')) * (s.getBoundingClientRect().width / s.viewBox.baseVal.width) > 11; }), $$('#cases .dg-txt').map(function (t) { var s = t.ownerSVGElement; return (parseFloat(cs(t, 'fontSize')) * (s.getBoundingClientRect().width / s.viewBox.baseVal.width)).toFixed(1); }).filter(function (v, i, a) { return a.indexOf(v) === i; }).join('/'));

  // ---- industries ----
  var rows = $$('#industries .ind__table tr');
  ok('industries: real table, 7 rows, row headers', rows.length === 7 && rows.every(function (r) { return r.children[0].tagName === 'TH' && r.children[0].getAttribute('scope') === 'row'; }));
  ok('industries: offering counts 6,5,5,4,5,5,6', rows.map(function (r) { return r.querySelectorAll('li').length; }).join() === '6,5,5,4,5,5,6', rows.map(function (r) { return r.querySelectorAll('li').length; }).join());
  ok('industries: table labelled by the h2', $('.ind__table').getAttribute('aria-labelledby') === 'industries-title' && !!$('#industries-title'));
  ok('industries (Ticket 8): exactly one plain 20px icon per row, no img, no pill backgrounds', $$('#industries img').length === 0 && $$('#industries svg').length === 7 && $$('#industries svg').every(function (s) { return cs(s, 'width') === '20px' && cs(s, 'backgroundColor') === 'rgba(0, 0, 0, 0)'; }) && $$('#industries li').every(function (l) { return cs(l, 'backgroundColor') === 'rgba(0, 0, 0, 0)' && cs(l, 'borderTopWidth') === '0px'; }));
  ok('industries: table fits its container (no overflow)', $('.ind__table').getBoundingClientRect().right <= innerWidth + 0.5 && document.documentElement.scrollWidth <= innerWidth);

  // ---- section-wide compliance ----
  var els = $$('#picker *, #cases *, #industries *').filter(function (e) { return !(e instanceof SVGElement); });
  ok('no gradients or background images in 10-12', els.every(function (e) { return cs(e, 'backgroundImage') === 'none'; }));
  var rad = new Set(); els.forEach(function (e) { ['borderTopLeftRadius', 'borderBottomRightRadius'].forEach(function (k) { rad.add(cs(e, k)); }); });
  ok('radius is only 0 or 6px in 10-12', [].slice.call(rad).every(function (r) { return r === '0px' || r === '6px'; }), [].slice.call(rad).join());
  ok('no box-shadow or text-shadow in 10-12', els.every(function (e) { return cs(e, 'boxShadow') === 'none' && cs(e, 'textShadow') === 'none'; }));
  ok('no pure black text/background in 10-12', els.every(function (e) { return cs(e, 'color') !== 'rgb(0, 0, 0)' && cs(e, 'backgroundColor') !== 'rgb(0, 0, 0)'; }));
  ok('no horizontal page overflow', document.documentElement.scrollWidth <= innerWidth, document.documentElement.scrollWidth + '/' + innerWidth);
  ok('no leftover eyebrow / center / thin / grad classes in 10-12', !/eyebrow|class="[^"]*\b(center|measure|thin|grad)\b/.test($('#picker').outerHTML + $('#cases').outerHTML + $('#industries').outerHTML));
  ok('sections have exactly one h2 each, ids kept', ['picker', 'cases', 'industries'].every(function (id) { return document.getElementById(id).querySelectorAll('h2').length === 1; }));
  ok('headings in 11 go h2 > h3 (no skipped level)', $$('#cases h1,#cases h2,#cases h3,#cases h4').map(function (h) { return h.tagName; }).join() === 'H2,H3,H3,H3');

  var pre = document.createElement('pre'); pre.id = 'jsresult'; pre.textContent = R.join('\n'); document.body.appendChild(pre);
});
