window.addEventListener('load', async function () {
  var R = [], ok = function (n, c, x) { R.push((c ? 'PASS ' : 'FAIL ') + n + (x ? '  [' + x + ']' : '')); };
  var $ = function (s) { return document.querySelector(s); };
  var wait = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
  var cs = function (el, p) { return getComputedStyle(el)[p]; };
  var submit = function (id) { $(id).dispatchEvent(new Event('submit', { cancelable: true })); };
  var resp = function (okFlag, status, body, jsonFails) { return Promise.resolve({ ok: okFlag, status: status, json: function () { return jsonFails ? Promise.reject(new Error('not json')) : Promise.resolve(body); } }); };

  // ---- menu (iframe is 360px wide, so the mobile layout is live) ----
  var t = $('.nav__toggle'), m = $('#site-menu');
  ok('menu: closed at load', !m.classList.contains('is-open') && t.getAttribute('aria-expanded') === 'false' && cs(m, 'display') === 'none');
  t.click();
  ok('menu: click opens (class, aria-expanded, visible)', m.classList.contains('is-open') && t.getAttribute('aria-expanded') === 'true' && cs(m, 'display') === 'flex');
  ok('menu: focus moves to first link', document.activeElement === m.querySelector('a'), document.activeElement.textContent.trim());
  ok('menu: phone link is inside the menu', !!m.querySelector('a[href^="tel:"]'));
  document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
  ok('menu: Escape closes and returns focus to the button', !m.classList.contains('is-open') && document.activeElement === t);
  t.click(); m.querySelector('.directory-toggle').click(); m.querySelector('a[href="#services"]').click();
  ok('menu: choosing a link closes it', !m.classList.contains('is-open') && t.getAttribute('aria-expanded') === 'false');
  t.click(); document.body.click();
  ok('menu: click outside closes it', !m.classList.contains('is-open'));
  ok('nav CTA visible with menu closed', cs($('.nav__cta'), 'display') !== 'none' && $('.nav__cta').getBoundingClientRect().width > 0);

  // ---- services dropdowns and picker still fine ----
  $('#tab-build').click();
  ok('services tabs still switch on click', $('#panel-build').getAttribute('aria-hidden') === 'false' && $('#panel-grow').getAttribute('aria-hidden') === 'true' && $('#tab-build').getAttribute('aria-selected') === 'true');
  document.querySelectorAll('#pbtns .pbtn')[1].click();
  ok('picker still renders', document.querySelectorAll('#levers li').length === 5);

  // ---- form handler: honest outcomes ----
  var sent = 0, fill = function () { $('#h-name').value = 'Aisha'; $('#h-biz').value = 'Acme'; $('#h-phone').value = '+971 00 000 0000'; };
  var btn = $('#hero-form button[type=submit]'), label = btn.innerHTML, msg = $('#hero-msg');
  var cases = [
    ['success:true (HTTP 200)', function () { return resp(true, 200, { success: true }); }, 'ok', true],
    ['success:false in JSON (HTTP 200)', function () { return resp(true, 200, { success: false, message: 'Invalid key' }); }, 'err', false],
    ['success:false with HTTP 400', function () { return resp(false, 400, { success: false, message: 'Bad request' }); }, 'err', false],
    ['HTTP 500 with a non-JSON body', function () { return resp(false, 500, null, true); }, 'err', false],
    ['HTTP 200 but empty/unparseable body', function () { return resp(true, 200, null, true); }, 'err', false],
    ['network failure (fetch rejects)', function () { return Promise.reject(new TypeError('Failed to fetch')); }, 'err', false]
  ];
  for (var i = 0; i < cases.length; i++) {
    var c = cases[i]; window.fetch = function () { sent++; return c[1](); };
    fill(); submit('#hero-form'); await wait(80);
    var cls = msg.className;
    ok(c[0] + ' -> ' + (c[2] === 'ok' ? 'success message' : 'ERROR message, never success'), cls === (c[2] === 'ok' ? 'msg msg--ok' : 'msg msg--err'), cls + ' | ' + msg.textContent.slice(0, 48));
    ok('   form ' + (c[3] ? 'is cleared' : 'KEEPS what the visitor typed'), c[3] ? $('#h-name').value === '' : ($('#h-name').value === 'Aisha' && $('#h-phone').value !== ''));
    ok('   button re-enabled with original label', !btn.disabled && btn.innerHTML === label);
    $('#h-name').value = ''; $('#h-biz').value = ''; $('#h-phone').value = '';
  }
  // not configured
  var key = EMAIL_CONFIG.web3forms_access_key; EMAIL_CONFIG.web3forms_access_key = ''; var before = sent;
  fill(); submit('#hero-form'); await wait(80);
  ok('key not configured -> error, nothing sent', msg.className === 'msg msg--err' && sent === before, msg.className);
  EMAIL_CONFIG.web3forms_access_key = key;
  // final form uses the same path
  window.fetch = function () { return resp(true, 200, { success: false }); };
  $('#f-name').value = 'A'; $('#f-biz').value = 'B'; $('#f-contact').value = 'a@b.co'; $('#f-need').selectedIndex = 1; $('#f-details').value = 'Example'; submit('#final-form'); await wait(80);
  ok('final form: success:false -> error in #final-msg', $('#final-msg').className === 'msg msg--err');
  // styling of the error state
  ok('error state uses #B42318 text and border', cs($('#final-msg'), 'color') === 'rgb(180, 35, 24)' && cs($('#final-msg'), 'borderTopColor') === 'rgb(180, 35, 24)', cs($('#final-msg'), 'color'));
  // validation messages unchanged
  msg.hidden = true; $('#h-name').value = ''; submit('#hero-form'); await wait(30);
  ok('validation message unchanged', msg.textContent === 'Please enter your name and business name.');
  var p = document.createElement('pre'); p.id = 'jsresult'; p.textContent = 'JSRESULT\n' + R.join('\n') + '\nJSEND'; document.body.appendChild(p);
});
