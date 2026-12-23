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
  ok('picker: amber checkmark', cs(li, 'borderRightColor', '::before') === 'rgb(252, 163, 17)' && cs(li, 'borderBottomWidth', '::before') === '2px' && cs(li, 'transform', '::before') !== 'none');
  ok('picker: buttons single column (all share one left edge)', new Set(btns.map(function (b) { return Math.round(b.getBoundingClientRect().left); })).size === 1);
  ok('picker: touch targets >= 44px', btns.every(function (b) { return b.getBoundingClientRect().height >= 44; }));
  var pr = $('.pout').getBoundingClientRect(), br = box.getBoundingClientRect();
  ok('picker: result ' + (narrow ? 'below' : 'beside') + ' the buttons', narrow ? pr.top >= br.bottom - 1 : pr.left > br.right);
  ok('picker: CTA link intact', $('.pout a.btn--primary').getAttribute('href') === '#blueprint');

  ok('no case section, articles or old links', !$('#cases, .case, .case__link, a[href="#cases"]'));
  ok('industries directly follows diagnostic with a divider', $('#picker').nextElementSibling === $('#industries') && cs($('#industries'), 'borderTopWidth') === '1px');
  var portfolio = $('#site-menu .nav__portfolio');
  ok('Portfolio is disabled and outside Tab order', portfolio && portfolio.getAttribute('aria-disabled') === 'true' && !portfolio.hasAttribute('href') && portfolio.tabIndex < 0);

  // ---- industries ----
  var slides = $$('#industries .ind__slide'), index = $$('.ind__index button');
  ok('industries: seven articles and matching selectors', slides.length === 7 && index.length === 7 &&
    slides.every(function (slide, i) { return slide.querySelector('h3').textContent === index[i].querySelector('.ind__name').textContent; }));
  ok('industries: offering counts 6,5,5,4,5,5,6', slides.map(function (slide) { return slide.querySelector('p').textContent.split(', ').length; }).join() === '6,5,5,4,5,5,6');
  ok('industries: region labelled by the h2', $('.ind__show').getAttribute('aria-labelledby') === 'industries-title' && !!$('#industries-title'));
  ok('industries: name-only selectors, decorative photos', index.every(function (button) {
    return !button.querySelector('svg') && button.textContent === button.getAttribute('aria-label');
  }) && $('.ind__photos').getAttribute('aria-hidden') === 'true');
  ok('industries: canvas and index fit the page', ['.ind__stage', '.ind__index'].every(function (sel) {
    return $(sel).getBoundingClientRect().right <= innerWidth + 0.5;
  }) && document.documentElement.scrollWidth <= innerWidth);

  // Narrow diagnostic activation moves focus to the result. Check its ring
  // before auditing resting styles so the shared focus shadow is not decoration.
  if (narrow) {
    var resultHeading = $('.pout__summary h4');
    ok('result receives visible keyboard focus', document.activeElement === resultHeading && cs(resultHeading, 'outlineStyle') !== 'none');
    resultHeading.blur();
  }
  // ---- section-wide compliance ----
  var els = $$('#picker *, #industries *').filter(function (e) { return !(e instanceof SVGElement); });
  ok('no gradients or background images in 10-12', els.every(function (e) { return cs(e, 'backgroundImage') === 'none'; }));
  var rad = new Set(); els.forEach(function (e) { ['borderTopLeftRadius', 'borderBottomRightRadius'].forEach(function (k) { rad.add(cs(e, k)); }); });
  ok('radius is only 0 or 6px in 10-12', [].slice.call(rad).every(function (r) { return r === '0px' || r === '6px'; }), [].slice.call(rad).join());
  ok('no box-shadow or text-shadow in 10-12', els.every(function (e) { return cs(e, 'boxShadow') === 'none' && cs(e, 'textShadow') === 'none'; }));
  ok('no pure black text/background in 10-12', els.every(function (e) { return cs(e, 'color') !== 'rgb(0, 0, 0)' && cs(e, 'backgroundColor') !== 'rgb(0, 0, 0)'; }));
  ok('no horizontal page overflow', document.documentElement.scrollWidth <= innerWidth, document.documentElement.scrollWidth + '/' + innerWidth);
  ok('no leftover eyebrow / center / thin / grad classes in 10-12', !/eyebrow|class="[^"]*\b(center|measure|thin|grad)\b/.test($('#picker').outerHTML + $('#industries').outerHTML));
  ok('sections have exactly one h2 each, ids kept', ['picker', 'industries'].every(function (id) { return document.getElementById(id).querySelectorAll('h2').length === 1; }));

  var pre = document.createElement('pre'); pre.id = 'jsresult'; pre.textContent = R.join('\n'); document.body.appendChild(pre);
});
