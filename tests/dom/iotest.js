window.addEventListener('load', async function () {
  var wait = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
  var R = [], ok = function (n, c, x) { R.push((c ? 'PASS ' : 'FAIL ') + n + (x !== undefined ? '  [' + x + ']' : '')); };
  var $ = function (s) { return document.querySelector(s); }, cs = function (e, p) { return getComputedStyle(e)[p]; };
  var html = document.documentElement, io = window.__io, bar = $('.sticky'), wa = $('#whatsapp-btn');
  var mobile = !matchMedia('(min-width: 48rem)').matches;
  R.push('-- ' + innerWidth + 'px ' + (mobile ? 'MOBILE' : 'WIDE'));
  ok('observer created and watching both form cards', !!io && io.targets.length === 2 && io.targets.every(function (t) { return t.classList.contains('formcard'); }));
  var hero = $('#blueprint-form'), fin = $('#final-form').closest('.formcard');
  var fire = function (t, v) { io.cb([{ target: t, isIntersecting: v }]); };
  ok('initial: class not set, bar and button visible', !html.classList.contains('in-form') && cs(bar, 'visibility') === 'visible' || !mobile);
  fire(fin, true);
  ok('final form enters view -> html.in-form set', html.classList.contains('in-form'));
  await wait(500);
  if (mobile) { ok('  -> bar hidden (visibility:hidden, translated down)', cs(bar, 'visibility') === 'hidden' && cs(bar, 'transform') !== 'none'); ok('  -> WhatsApp button hidden', cs(wa, 'visibility') === 'hidden' && cs(wa, 'opacity') === '0'); }
  else ok('  -> desktop: bar not shown anyway, WhatsApp still visible', cs(bar, 'display') === 'none' && cs(wa, 'visibility') === 'visible');
  fire(hero, true);
  fire(fin, false);
  ok('both in view then one leaves -> still in-form (the other form is still on screen)', html.classList.contains('in-form'));
  fire(hero, false);
  ok('last form leaves -> in-form cleared', !html.classList.contains('in-form'));
  await wait(500);
  if (mobile) ok('  -> bar and button visible again', cs(bar, 'visibility') === 'visible' && cs(wa, 'visibility') === 'visible' && cs(wa, 'opacity') === '1', cs(bar, 'visibility') + '/' + cs(bar, 'transform') + ' wa:' + cs(wa, 'visibility') + '/' + cs(wa, 'opacity'));
  fire(fin, true); fire(fin, true); fire(fin, false);
  ok('duplicate enter events do not double count', !html.classList.contains('in-form'));
  var pre = document.createElement('pre'); pre.id = 'jsresult'; pre.textContent = R.join('\n'); document.body.appendChild(pre);
});
