window.addEventListener('load', async function () {
  var R = [], ok = function (n, c, x) { R.push((c ? 'PASS ' : 'FAIL ') + n + (x ? '  [' + x + ']' : '')); };
  var $ = function (s) { return document.querySelector(s); };
  var wait = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
  // services dropdowns (replaces the old tabs)
  $('#svc-trigger-design').click();
  ok('services: design panel shown, grow+build hidden', !$('#svc-panel-design').hidden && $('#svc-panel-grow').hidden && $('#svc-panel-build').hidden);
  ok('services: aria-expanded updated', $('#svc-trigger-design').getAttribute('aria-expanded') === 'true' && $('#svc-trigger-grow').getAttribute('aria-expanded') === 'false');
  $('#svc-trigger-design').click();
  await wait(260);
  ok('services: clicking the open trigger closes it', $('#svc-panel-design').hidden && $('#svc-trigger-design').getAttribute('aria-expanded') === 'false');
  // picker
  var first = document.querySelectorAll('#levers li').length;
  document.querySelectorAll('#pbtns .pbtn')[2].click();
  var lis = [].map.call(document.querySelectorAll('#levers li'), function (l) { return l.textContent; });
  ok('picker: initial render has levers', first === 4, first + ' items');
  ok('picker: click renders 5 levers into #levers', lis.length === 5 && lis[0] === 'UX', lis.join(','));
  ok('picker: aria-pressed moves', document.querySelectorAll('#pbtns [aria-pressed="true"]').length === 1 && document.querySelectorAll('#pbtns .pbtn')[2].getAttribute('aria-pressed') === 'true');
  // year + dev flag
  ok('footer year written by JS', $('#year').textContent === String(new Date().getFullYear()), $('#year').textContent);
  ok('dev flag matches URL', document.documentElement.classList.contains('is-dev') === /[?&]dev\b/.test(location.search), 'is-dev=' + document.documentElement.classList.contains('is-dev'));
  // forms
  var sent = [];
  window.fetch = function (u, o) { sent.push(u); return Promise.resolve({ json: function () { return Promise.resolve({ success: true }); } }); };
  // hero: empty submit -> error, no network
  $('#hero-form').dispatchEvent(new Event('submit', { cancelable: true }));
  await wait(50);
  ok('hero empty -> msg--err, visible', $('#hero-msg').className === 'msg msg--err' && !$('#hero-msg').hidden, $('#hero-msg').textContent);
  ok('hero empty -> nothing sent', sent.length === 0);
  // hero: name+business but no contact
  $('#h-name').value = 'Test'; $('#h-biz').value = 'Acme';
  $('#hero-form').dispatchEvent(new Event('submit', { cancelable: true })); await wait(50);
  ok('hero no phone/email -> contact error', /phone number or email/.test($('#hero-msg').textContent), $('#hero-msg').textContent);
  // hero: valid
  $('#h-phone').value = '+971 50 000 0000';
  var btn = $('#hero-form button[type=submit]'), label = btn.innerHTML;
  $('#hero-form').dispatchEvent(new Event('submit', { cancelable: true }));
  var during = btn.disabled; await wait(80);
  ok('hero valid -> button disabled while sending', during === true);
  ok('hero valid -> msg--ok', $('#hero-msg').className === 'msg msg--ok', $('#hero-msg').textContent.slice(0, 40));
  ok('hero valid -> web3forms called, button restored', sent[0] === 'https://api.web3forms.com/submit' && btn.innerHTML === label && !btn.disabled);
  ok('hero valid -> form reset', $('#h-name').value === '');
  // final form via contact field + select
  $('#f-name').value = 'Test'; $('#f-biz').value = 'Acme'; $('#f-contact').value = 'a@b.co';
  $('#final-form').dispatchEvent(new Event('submit', { cancelable: true })); await wait(80);
  ok('final valid -> msg--ok in #final-msg', $('#final-msg').className === 'msg msg--ok');
  ok('final form sent 2nd request', sent.length === 2);
  // known issue 3 (preserved on purpose): network failure still shows success
  window.fetch = function () { return Promise.reject(new Error('offline')); };
  $('#f-name').value = 'Test'; $('#f-biz').value = 'Acme'; $('#f-contact').value = 'a@b.co';
  $('#final-form').dispatchEvent(new Event('submit', { cancelable: true })); await wait(80);
  ok('KNOWN ISSUE 3 preserved: failed send still shows msg--ok', $('#final-msg').className === 'msg msg--ok', 'unchanged by design, awaiting your decision');
  var p = document.createElement('pre'); p.id = 'jsresult'; p.textContent = 'JSRESULT\n' + R.join('\n') + '\nJSEND'; document.body.appendChild(p);
});
