// Services tabs (section 07): aria, keyboard, timers and state contract (hover-to-switch version).
// Pointer position, real fades and layout are covered by the real-browser suite (tools/hovertest.mjs).
window.addEventListener('load', async function () {
  var R = [], ok = function (n, c, x) { R.push((c ? 'PASS ' : 'FAIL ') + n + (x ? '  [' + x + ']' : '')); };
  var $ = function (s) { return document.querySelector(s); };
  var wait = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };
  var menu = $('#svc-menu'), list = $('.tabs-nav');
  var tabs = [].slice.call(document.querySelectorAll('.tab-btn')), panels = [].slice.call(document.querySelectorAll('.tab-panel'));
  var key = function (el, k) { var e = new KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true }); el.dispatchEvent(e); return e; };
  var pe = function (el, type, pt) { el.dispatchEvent(new PointerEvent(type, { pointerType: pt || 'mouse', bubbles: false })); };
  var hovering = matchMedia('(min-width: 48rem) and (hover: hover)').matches;
  function sel() { return tabs.map(function (t) { return t.getAttribute('aria-selected') === 'true' ? 1 : 0; }).join(''); }
  function open() { return panels.map(function (p) { return p.getAttribute('aria-hidden') === 'false' ? 1 : 0; }).join(''); }
  function only(i) { var w = [0, 0, 0]; w[i] = 1; return sel() === w.join('') && open() === w.join(''); }
  ok('hover mode is active in this window', hovering, innerWidth + 'px');

  // structure
  ok('tablist role and label', list.getAttribute('role') === 'tablist' && !!list.getAttribute('aria-label'));
  ok('three tabs and three panels with the original ids', tabs.map(function (t) { return t.id; }).join() === 'tab-grow,tab-design,tab-build' && panels.map(function (p) { return p.id; }).join() === 'panel-grow,panel-design,panel-build');
  ok('each tab: role=tab, aria-controls its panel; each panel: role=tabpanel, aria-labelledby, tabindex=0',
    tabs.every(function (t, i) { return t.getAttribute('role') === 'tab' && t.getAttribute('aria-controls') === panels[i].id && panels[i].getAttribute('role') === 'tabpanel' && panels[i].getAttribute('aria-labelledby') === t.id && panels[i].getAttribute('tabindex') === '0'; }));
  ok('tabs and panels live inside the hover menu', tabs.concat(panels).every(function (e) { return menu.contains(e); }));
  ok('no panel uses the hidden attribute (it would leave the stacked layout)', panels.every(function (p) { return !p.hasAttribute('hidden'); }));

  // default
  ok('Grow selected and open on load', only(0), sel() + ' ' + open());
  ok('roving tabindex: only Grow is a tab stop', tabs.map(function (t) { return t.tabIndex; }).join() === '0,-1,-1');
  ok('inactive panels are not displayed or are visibility hidden', panels.slice(1).every(function (p) { var c = getComputedStyle(p); return c.display === 'none' || c.visibility === 'hidden'; }));
  ok('active tab: navy fill, white text, amber bottom strip', getComputedStyle(tabs[0], '::after').backgroundColor === 'rgb(252, 163, 17)' && getComputedStyle(tabs[0]).backgroundColor === 'rgb(20, 33, 61)' && getComputedStyle(tabs[0]).color === 'rgb(255, 255, 255)');

  // click
  tabs[2].click();
  ok('click Build switches at once (no delay)', only(2) && tabs.map(function (t) { return t.tabIndex; }).join() === '-1,-1,0', sel() + ' ' + open());
  tabs[1].click(); ok('click Design', only(1)); tabs[0].click(); ok('click Grow', only(0));

  // keyboard
  tabs[0].focus();
  var e = key(tabs[0], 'ArrowRight'); ok('ArrowRight selects and focuses Design, default prevented', only(1) && document.activeElement === tabs[1] && e.defaultPrevented);
  key(tabs[1], 'ArrowRight'); ok('ArrowRight again: Build', only(2) && document.activeElement === tabs[2]);
  key(tabs[2], 'ArrowRight'); ok('ArrowRight wraps to Grow', only(0) && document.activeElement === tabs[0]);
  key(tabs[0], 'ArrowLeft'); ok('ArrowLeft wraps to Build', only(2) && document.activeElement === tabs[2]);
  key(tabs[2], 'Home'); ok('Home: Grow', only(0) && document.activeElement === tabs[0]);
  key(tabs[0], 'End'); ok('End: Build', only(2) && document.activeElement === tabs[2]);
  e = key(tabs[2], 'a'); ok('other keys are left alone', !e.defaultPrevented && only(2));
  tabs[1].focus(); ok('focusing a tab selects it', only(1));
  ok('inactive panels are inert at once, the active one is not', panels.map(function (p) { return p.hasAttribute('inert') ? 1 : 0; }).join('') === '101', panels.map(function (p) { return p.hasAttribute('inert') ? 1 : 0; }).join(''));
  await wait(300);
  ok('the active panel is tabbable and a never-active panel is not visible', panels[1].tabIndex === 0 && getComputedStyle(panels[1]).display !== 'none' && (getComputedStyle(panels[2]).display === 'none' || getComputedStyle(panels[2]).visibility === 'hidden'), [getComputedStyle(panels[1]).display, getComputedStyle(panels[1]).visibility, getComputedStyle(panels[2]).display, getComputedStyle(panels[2]).visibility, panels[1].tabIndex].join());

  if (!hovering) { ok('(skipped timer checks: not hover mode)', true); }
  else {
    // hover intent
    document.activeElement.blur(); await wait(500); // grace elapses (nothing hovered in a dump-dom run)
    ok('after focus leaves, falls back to Grow after the grace delay', only(0), sel());
    pe(tabs[1], 'pointerenter'); pe(menu, 'pointerenter');
    await wait(40); ok('hover intent: still Grow 40ms after entering Design', only(0));
    await wait(120); ok('hover intent: Design after ~90ms', only(1), sel());
    pe(tabs[1], 'pointerleave'); pe(tabs[2], 'pointerenter');
    await wait(40); pe(tabs[2], 'pointerleave'); await wait(300);
    ok('leaving a trigger before the delay cancels its switch', only(1), sel());
    pe(tabs[0], 'pointerenter'); await wait(150); ok('hover Grow switches back', only(0));
    pe(tabs[0], 'pointerleave');
    // touch pointers do nothing
    pe(tabs[2], 'pointerenter', 'touch'); await wait(200); ok('a touch pointerenter does not switch', only(0));
    // menu leave: grace, cancel on re-enter, return
    tabs[2].click(); pe(menu, 'pointerleave'); await wait(150); ok('150ms after the pointer leaves the menu Build is still shown', only(2));
    pe(menu, 'pointerenter'); await wait(400); ok('re-entering within the grace delay cancels the return', only(2), sel());
    pe(menu, 'pointerleave'); await wait(250); ok('250ms after leaving: still Build', only(2));
    await wait(150); ok('about 300ms after leaving: back to Grow', only(0), sel());
    ok('roving tabindex follows the reset', tabs.map(function (t) { return t.tabIndex; }).join() === '0,-1,-1');
    // click cancels a pending return
    tabs[1].click(); pe(menu, 'pointerleave'); await wait(100); tabs[2].click(); await wait(500);
    ok('a click during the grace delay cancels the pending return', only(2), sel());
    tabs[0].click();
    // touch pointerleave does not start a return
    tabs[2].click(); pe(menu, 'pointerleave', 'touch'); await wait(500); ok('a touch pointerleave does not return to Grow', only(2));
    tabs[0].click();
  }
  var pre = document.createElement('pre'); pre.id = 'jsresult'; pre.textContent = R.join('\n'); document.body.appendChild(pre);
});
