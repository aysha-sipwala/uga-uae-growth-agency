/* UAE Growth Agency: page behaviour.
   Tabs and picker are carried over from the original page unchanged. The form handler
   keeps the original validation, payload and loading state; since Ticket 2 it reports
   real success or failure (a failed send or success:false shows an error, never a
   success message). EmailJS was removed. */

// Dev-only placeholder flag. Add ?dev to the URL to outline every [data-placeholder].
(function () {
  if (new URLSearchParams(window.location.search).has('dev')) {
    document.documentElement.classList.add('is-dev');
  }
})();

// Mobile menu. Below 70rem the nav links and phone sit in a dropdown opened by the
// menu button. Focus moves into the menu on open and back to the button on Escape.
(function () {
  var toggle = document.querySelector('.nav__toggle');
  var menu = document.getElementById('site-menu');
  if (!toggle || !menu) return;
  var desktop = window.matchMedia('(min-width: 70rem)');

  function isOpen() {
    return menu.classList.contains('is-open');
  }
  function setOpen(open, focusTarget) {
    menu.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (focusTarget) focusTarget.focus();
  }

  toggle.addEventListener('click', function () {
    var open = !isOpen();
    setOpen(open, open ? menu.querySelector('a') : null);
  });
  menu.addEventListener('click', function (e) {
    if (e.target.closest('a')) setOpen(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && isOpen()) setOpen(false, toggle);
  });
  document.addEventListener('click', function (e) {
    if (isOpen() && !menu.contains(e.target) && !toggle.contains(e.target)) setOpen(false);
  });
  desktop.addEventListener('change', function (e) {
    if (e.matches) setOpen(false);
  });
})();

// Footer year (replaces the old document.write).
(function () {
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();

// 06. CORE MESSAGE: the six-stage accordion (Find to Scale).
// One card is open at a time and the first is open in the markup, so this script only moves the
// state: .is-active on the card, aria-expanded on its button, and the progress line. Nothing
// switches by itself. From 72rem with a hover-capable pointer, resting on a card for a moment
// (90ms, cancelled if the pointer leaves first) opens it; leaving the row keeps the last card
// open. Click, tap, Enter and Space always open a card at once; Arrow keys, Home and End move
// between the buttons, and focusing one by keyboard opens it. The illustrations animate only
// while their card is open, and pause while the row is off screen.
(function () {
  var list = document.querySelector('[data-journey]');
  if (!list) return;
  var cards = Array.prototype.slice.call(list.querySelectorAll('.journey__card'));
  var btns = cards.map(function (c) { return c.querySelector('.journey__btn'); });
  var steps = Array.prototype.slice.call(document.querySelectorAll('.journey__steps i'));
  var hoverable = window.matchMedia('(min-width: 72rem) and (hover: hover) and (pointer: fine)');
  var current = 0;
  var timer = null;

  function activate(i) {
    if (i === current) return;
    current = i;
    cards.forEach(function (c, k) {
      c.classList.toggle('is-active', k === i);
      btns[k].setAttribute('aria-expanded', k === i ? 'true' : 'false');
    });
    steps.forEach(function (s, k) {
      s.classList.toggle('is-on', k === i);
      s.classList.toggle('is-done', k < i);
    });
  }

  cards.forEach(function (card, i) {
    var btn = btns[i];
    btn.addEventListener('click', function () { activate(i); });
    btn.addEventListener('focus', function () {
      if (btn.matches(':focus-visible')) activate(i);
    });
    card.addEventListener('pointerenter', function (e) {
      if (e.pointerType !== 'mouse' || !hoverable.matches) return;
      clearTimeout(timer);
      timer = setTimeout(function () { activate(i); }, 90);
    });
    card.addEventListener('pointerleave', function () { clearTimeout(timer); });
    btn.addEventListener('keydown', function (e) {
      var to = -1;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') to = (i + 1) % cards.length;
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') to = (i + cards.length - 1) % cards.length;
      else if (e.key === 'Home') to = 0;
      else if (e.key === 'End') to = cards.length - 1;
      if (to < 0) return;
      e.preventDefault();
      btns[to].focus();
    });
  });

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      list.classList.toggle('is-paused', !entries[0].isIntersecting);
    }).observe(list);
  }
})();

// 07. SERVICES: tabs (Grow, Design, Build).
// aria-hidden on each panel is the only state the page reads; the CSS turns it into a
// crossfade in a shared grid cell (desktop) or plain in-flow switching (phones, touch).
//
// Hover is an enhancement for a hover-capable pointer at 48rem and up (same query as the
// CSS): a short hover-intent delay before a trigger switches the panel, and a grace delay
// before the whole menu falls back to Grow once the pointer and focus have both left.
// Clicking, tapping and the keyboard always work and switch immediately. Everywhere else
// (touch, narrow) there is no hover logic and the selection stays where the user put it.
(function () {
  var menu = document.getElementById('svc-menu');
  if (!menu) return;
  var list = menu.querySelector('.tabs-nav');
  var tabs = [].slice.call(list.querySelectorAll('.tab-btn'));
  var panels = [].slice.call(menu.querySelectorAll('.tab-panel'));
  var DEFAULT = tabs[0]; // Grow
  var mq = window.matchMedia('(min-width: 48rem) and (hover: hover)');
  var intentTimer = null, returnTimer = null, animTimer = null;

  // Timings live in :root (--delay-tab-intent, --delay-tab-return)
  function delay(name, fallback) {
    var v = parseFloat(getComputedStyle(document.documentElement).getPropertyValue(name));
    return isNaN(v) ? fallback : v;
  }
  function clearIntent() { clearTimeout(intentTimer); intentTimer = null; }
  function clearReturn() { clearTimeout(returnTimer); returnTimer = null; }

  // Desktop only: the card behind the tabs ends at the bottom of the active panel. The CSS
  // keeps the three panels in one grid cell (so the frame, and everything below it, never
  // changes height); this only sets how tall the visible card is, as --card-h. With
  // animate true the height transition runs for this change; resizes and the first
  // measurement set it instantly.
  function updateCard(animate) {
    if (!mq.matches) { menu.style.removeProperty('--card-h'); menu.classList.remove('is-animating'); return; }
    var active = menu.querySelector('.tab-panel[aria-hidden="false"]');
    if (!active) return;
    // card = from the top of the frame to the bottom of the panel plus its bottom margin
    var h = active.getBoundingClientRect().bottom - menu.getBoundingClientRect().top +
      parseFloat(getComputedStyle(active).marginBottom);
    if (animate) {
      menu.classList.add('is-animating');
      clearTimeout(animTimer);
      animTimer = setTimeout(function () { menu.classList.remove('is-animating'); }, delay('--dur-tab-fade', 200) + 80);
    }
    menu.style.setProperty('--card-h', h + 'px');
  }

  function select(tab) {
    var changed = tab.getAttribute('aria-selected') !== 'true';
    clearIntent();
    var targetId = tab.getAttribute('aria-controls');
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1; // roving tabindex: only the selected tab is a tab stop
    });
    panels.forEach(function (p) {
      var active = p.id === targetId;
      p.setAttribute('aria-hidden', active ? 'false' : 'true');
      // inert takes effect at once, so a fading-out panel can never take focus or clicks
      if (active) p.removeAttribute('inert'); else p.setAttribute('inert', '');
    });
    updateCard(changed);
  }

  function returnToDefault() {
    returnTimer = null;
    if (!mq.matches) return;
    if (menu.matches(':hover')) return;            // pointer came back in
    var a = document.activeElement;
    if (a && menu.contains(a)) {
      if (a.matches(':focus-visible')) return;     // a keyboard user is working in here
      a.blur();                                    // focus left over from a mouse click
    }
    select(DEFAULT);
  }
  function scheduleReturn() {
    clearReturn();
    if (!mq.matches) return;
    returnTimer = setTimeout(returnToDefault, delay('--delay-tab-return', 300));
  }
  function isTouch(e) { return e.pointerType === 'touch'; }

  // Click (and tap) switches immediately
  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () { clearReturn(); select(tab); });

    // Hover intent: switch only if the pointer rests on the trigger for a moment
    tab.addEventListener('pointerenter', function (e) {
      if (!mq.matches || isTouch(e)) return;
      clearIntent();
      if (tab.getAttribute('aria-selected') === 'true') return;
      intentTimer = setTimeout(function () { select(tab); }, delay('--delay-tab-intent', 90));
    });
    tab.addEventListener('pointerleave', clearIntent);
  });

  // Pointer in or out of the whole menu (trigger row plus panels)
  menu.addEventListener('pointerenter', function (e) {
    if (!mq.matches || isTouch(e)) return;
    clearReturn();
  });
  menu.addEventListener('pointerleave', function (e) {
    if (!mq.matches || isTouch(e)) return;
    clearIntent();
    scheduleReturn();
  });

  // Keyboard focus selects a tab; focus leaving the whole menu starts the same grace delay
  menu.addEventListener('focusin', function (e) {
    clearReturn();
    var i = tabs.indexOf(e.target);
    if (i > -1) select(tabs[i]);
  });
  menu.addEventListener('focusout', function (e) {
    if (!mq.matches) return;
    if (e.relatedTarget && menu.contains(e.relatedTarget)) return;
    if (!document.hasFocus()) return;              // the window lost focus, not the menu
    scheduleReturn();
  });

  // Arrow keys (wrapping), Home and End move focus, which selects
  list.addEventListener('keydown', function (e) {
    var i = tabs.indexOf(document.activeElement);
    if (i < 0) return;
    var next;
    if (e.key === 'ArrowRight') next = (i + 1) % tabs.length;
    else if (e.key === 'ArrowLeft') next = (i - 1 + tabs.length) % tabs.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = tabs.length - 1;
    else return;
    e.preventDefault();
    tabs[next].focus();
    select(tabs[next]);
  });

  // Crossing the 48rem or hover boundary resets cleanly to Grow
  function reset() { clearIntent(); clearReturn(); clearTimeout(animTimer); select(DEFAULT); menu.classList.remove('is-animating'); updateCard(false); }
  if (mq.addEventListener) mq.addEventListener('change', reset);
  else if (mq.addListener) mq.addListener(reset);

  select(DEFAULT);

  // Keep the card in step when the panel's height changes by itself (window width, web
  // font arriving): re-measure without animating.
  if (window.ResizeObserver) {
    var ro = new ResizeObserver(function () { updateCard(false); });
    panels.forEach(function (p) { ro.observe(p); });
  }
})();

// 10. PAIN TO SERVICE MATCHING (Picker)
(function () {
  var box = document.getElementById('pbtns'), out = document.getElementById('levers');
  if (!box || !out) return;
  function draw(b) {
    [].forEach.call(box.children, function (x) { x.setAttribute('aria-pressed', x === b); });
    out.innerHTML = '';
    var raw = b.getAttribute('data-l') || '';
    raw.split('|').forEach(function (v) {
      if (!v) return;
      var li = document.createElement('li');
      li.textContent = v;
      out.appendChild(li);
    });
  }
  box.addEventListener('click', function (e) {
    var b = e.target.closest('.pbtn');
    if (b) draw(b);
  });
  var first = box.querySelector('.pbtn');
  if (first) draw(first);
})();

// 10b. Picker on narrow screens: the result sits below the ten buttons, so after a
// choice bring it into view (scrolls only as far as needed). A separate listener:
// the picker logic above is untouched and runs first.
(function () {
  var box = document.getElementById('pbtns'), result = document.querySelector('.pout');
  if (!box || !result || !window.matchMedia) return;
  var narrow = window.matchMedia('(max-width: 56.1875rem)');
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  box.addEventListener('click', function (e) {
    if (!narrow.matches || !e.target.closest('.pbtn')) return;
    result.scrollIntoView({ block: 'nearest', behavior: calm.matches ? 'auto' : 'smooth' });
  });
})();

// 16. Mobile sticky bar and WhatsApp button: step aside while a form is on screen,
// so neither can sit on top of a field or the submit button. CSS does the hiding
// (html.in-form, mobile only); this only reports whether a form card is in view.
(function () {
  var cards = [].slice.call(document.querySelectorAll('.formcard'));
  if (!cards.length || !('IntersectionObserver' in window)) return;
  var inView = [];
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      var i = inView.indexOf(en.target);
      if (en.isIntersecting && i < 0) inView.push(en.target);
      if (!en.isIntersecting && i >= 0) inView.splice(i, 1);
    });
    document.documentElement.classList.toggle('in-form', inView.length > 0);
  });
  cards.forEach(function (c) { io.observe(c); });
})();

// 17. Trust band: stats count up from 0 once, the first time the row is 40% on screen.
// The numbers stay in the HTML as real text ("165+"); this reads them, counts, and puts
// the original text back at the end. While counting, a hidden copy of the final value is
// read by screen readers and the moving digits are aria-hidden, so nobody hears
// intermediate numbers. With no JS, no IntersectionObserver or reduced motion, none of
// this runs and the final numbers are simply there.
(function () {
  var row = document.querySelector('.trust__stats');
  var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!row || !('IntersectionObserver' in window) || !window.requestAnimationFrame || (calm && calm.matches)) return;

  var DURATION = 1600;   // ms per number
  var STAGGER = 100;     // ms between one number starting and the next
  var items = [];

  [].forEach.call(row.querySelectorAll('.stat__num'), function (el) {
    var m = /^(\d+)(\D*)$/.exec(el.textContent.trim());
    if (!m) return;
    var item = { el: el, text: el.textContent, target: parseInt(m[1], 10), now: null };
    var spoken = document.createElement('span');
    spoken.className = 'visually-hidden';
    spoken.textContent = item.text;
    var shown = document.createElement('span');
    shown.setAttribute('aria-hidden', 'true');
    var count = document.createElement('span');
    count.className = 'stat__count';
    var sizer = document.createElement('span');
    sizer.className = 'stat__sizer';
    sizer.textContent = m[1];
    item.now = document.createElement('span');
    item.now.className = 'stat__now';
    item.now.textContent = '0';
    count.appendChild(sizer);
    count.appendChild(item.now);
    shown.appendChild(count);
    shown.appendChild(document.createTextNode(m[2]));
    el.textContent = '';
    el.appendChild(spoken);
    el.appendChild(shown);
    items.push(item);
  });
  if (!items.length) return;

  function finish(item) { item.el.textContent = item.text; }

  function run() {
    var t0 = performance.now();
    var left = items.length;
    function frame(t) {
      items.forEach(function (item) {
        if (item.done) return;
        var p = Math.min(Math.max((t - t0 - item.delay) / DURATION, 0), 1);
        if (p >= 1) { item.done = true; finish(item); left--; return; }
        item.now.textContent = String(Math.round(item.target * (1 - Math.pow(1 - p, 3))));
      });
      if (left > 0) requestAnimationFrame(frame);
    }
    items.forEach(function (item, i) { item.delay = i * STAGGER; });
    requestAnimationFrame(frame);
  }

  var io = new IntersectionObserver(function (entries) {
    var en = entries[entries.length - 1];
    if (en.intersectionRatio >= 0.4) {
      io.disconnect();
      run();
    } else if (en.boundingClientRect.top < 0) {
      // Already scrolled past (a link or reload landed further down): show the totals
      io.disconnect();
      items.forEach(finish);
    }
  }, { threshold: [0, 0.4] });
  io.observe(row);
})();

// ==========================================
// ADMIN EMAIL NOTIFICATION CONFIGURATION
// Client-side delivery via Web3Forms
// ==========================================
const EMAIL_CONFIG = {
  // Web3Forms (get a free access key from https://web3forms.com)
  // CONFIRM: this key is live. Needed from client: confirm it belongs to their Web3Forms account and is restricted to their domain.
  web3forms_access_key: "bb11275d-c9c4-46dd-a3a3-340f71c1b7e9",

  // Admin recipient email (for alerts)
  // CONFIRM: is this mailbox real and monitored? Needed from client: the address that should receive lead alerts.
  admin_email: "admin@uaegrowthagency.com"
};

// Resolves to { success: true } only when Web3Forms confirms the send.
// Any other outcome resolves to { success: false, message } so the caller never
// shows a success message for a lead that was not actually delivered.
async function sendAdminEmailNotification(payload) {
  if (!EMAIL_CONFIG.web3forms_access_key || EMAIL_CONFIG.web3forms_access_key === "YOUR_WEB3FORMS_ACCESS_KEY") {
    return { success: false, message: 'Web3Forms access key is not configured.' };
  }

  const formData = new FormData();
  formData.append("access_key", EMAIL_CONFIG.web3forms_access_key);
  formData.append("subject", `New UAE Growth Blueprint Request: ${payload.name} (${payload.business})`);
  formData.append("from_name", "UAE Growth Agency Website");
  if (EMAIL_CONFIG.admin_email) {
    formData.append("to_email", EMAIL_CONFIG.admin_email);
  }
  for (const [key, value] of Object.entries(payload)) {
    formData.append(key, value);
  }
  const response = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    body: formData
  });

  var result = null;
  try {
    result = await response.json();
  } catch (e) {
    result = null;
  }
  if (!response.ok || !result || result.success !== true) {
    return { success: false, message: (result && result.message) || ('HTTP ' + response.status) };
  }
  return result;
}

// Form submission handlers
function wireForm(formId, msgId, needsContact) {
  var f = document.getElementById(formId), m = document.getElementById(msgId);
  if (!f || !m) return;
  var submitBtn = f.querySelector('button[type="submit"]');
  var originalBtnText = submitBtn ? submitBtn.innerHTML : 'Submit';

  f.addEventListener('submit', async function (e) {
    e.preventDefault();
    var d = new FormData(f);
    var name = (d.get('name') || '').trim();
    var biz = (d.get('business') || '').trim();
    var phone = (d.get('phone') || '').trim();
    var email = (d.get('email') || '').trim();
    var contact = (d.get('contact') || '').trim();
    var need = (d.get('need') || '').trim();
    var reach = needsContact ? contact : (phone || email);

    m.hidden = false;
    if (!name || !biz) {
      m.className = 'msg msg--err';
      m.textContent = 'Please enter your name and business name.';
      return;
    }
    if (!reach) {
      m.className = 'msg msg--err';
      m.textContent = 'Please provide a phone number or email address.';
      return;
    }

    // Set button to loading state
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = 'Sending Blueprint Request...';
    }

    var payload = {
      form_name: formId === 'hero-form' ? 'Hero Form (Top Blueprint)' : 'Final Form (Bottom Blueprint)',
      name: name,
      business: biz,
      contact: reach,
      phone: phone || (contact.match(/^[+0-9\s-]+$/) ? contact : 'Not specified'),
      email: email || (contact.includes('@') ? contact : 'Not specified'),
      growth_priority: need || 'Not specified (Hero Form)',
      submitted_at: new Date().toLocaleString(),
      page_url: window.location.href
    };

    try {
      var result = await sendAdminEmailNotification(payload);
      if (!result || result.success !== true) {
        throw new Error((result && result.message) || 'Send was not confirmed');
      }
      m.className = 'msg msg--ok';
      m.textContent = 'Thank you, ' + name + '! A senior growth specialist will review ' + biz + ' and deliver your blueprint within one business day.';
      f.reset();
    } catch (err) {
      // Honest failure: show an error and keep what the visitor typed so nothing is lost.
      console.error('Email notification error:', err);
      m.className = 'msg msg--err';
      m.textContent = 'Sorry, we could not send your request just now. Your details are still in the form. Please try again in a moment.';
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnText;
      }
    }
  });
}
wireForm('hero-form', 'hero-msg', false);
wireForm('final-form', 'final-msg', true);

