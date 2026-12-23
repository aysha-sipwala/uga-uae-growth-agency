/* UAE Growth Agency: page behaviour.
   Both forms validate contact formats and send origin-only page metadata.
   Success requires HTTP and API acceptance. Delivery is verified separately. */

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
  // This is a disclosure, not a modal. Keep natural Tab order in both directions.
  document.addEventListener('focusin', function (e) {
    if (isOpen() && !menu.contains(e.target) && !toggle.contains(e.target)) setOpen(false);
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
  var intentTimer = null, returnTimer = null;

  // Timings live in :root (--delay-tab-intent, --delay-tab-return)
  function delay(name, fallback) {
    var v = parseFloat(getComputedStyle(document.documentElement).getPropertyValue(name));
    return isNaN(v) ? fallback : v;
  }
  function clearIntent() { clearTimeout(intentTimer); intentTimer = null; }
  function clearReturn() { clearTimeout(returnTimer); returnTimer = null; }

  // "+5 capabilities": the capabilities are all in the HTML; this only shows or hides the rest
  function setOpen(card, open) {
    var more = card.querySelector('.svc__more');
    if (!more.getAttribute('data-more')) more.setAttribute('data-more', more.textContent);
    more.textContent = open ? 'Show fewer' : more.getAttribute('data-more');
    card.classList.toggle('is-open', open);
    more.setAttribute('aria-expanded', open ? 'true' : 'false');
    var row = card.parentNode;
    row.classList.toggle('has-open', !!row.querySelector('.svc.is-open'));
  }
  menu.addEventListener('click', function (e) {
    var more = e.target.closest('.svc__more');
    if (more) setOpen(more.closest('.svc'), more.getAttribute('aria-expanded') !== 'true');
  });

  function select(tab) {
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
      // a category that is left closes its opened cards
      if (!active) [].forEach.call(p.querySelectorAll('.svc.is-open'), function (c) { setOpen(c, false); });
    });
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
  function reset() { clearIntent(); clearReturn(); select(DEFAULT); }
  if (mq.addEventListener) mq.addEventListener('change', reset);
  else if (mq.addListener) mq.addListener(reset);

  select(DEFAULT);
})();

// 09. Map each node to a port on the hub. All labels remain ordinary HTML.
(function () {
  var root = document.querySelector('.ecosystem');
  if (!root || !window.ResizeObserver || !window.IntersectionObserver) return;
  var flow = root.querySelector('.ecosystem__flow');
  var hub = root.querySelector('.ecosystem__hub');
  var svg = flow.querySelector('svg');
  var button = root.querySelector('button');
  var wide = matchMedia('(min-width: 64rem)');
  var calm = matchMedia('(prefers-reduced-motion: reduce)');
  var visible = false, paused = false;

  function shape(parent, name, attrs) {
    var el = document.createElementNS(svg.namespaceURI, name);
    Object.keys(attrs).forEach(function (key) { el.setAttribute(key, attrs[key]); });
    parent.appendChild(el);
    return el;
  }

  var links = Array.from(flow.querySelectorAll('li'), function (node, index) {
    var group = shape(svg, 'g', {});
    var path = shape(group, 'path', {});
    var port = shape(group, 'circle', { r: 4, class: 'port' });
    var dot = shape(group, 'circle', { r: 3.5, class: 'particle' });
    dot.style.animationDelay = (-index * 1.3) + 's';
    node.addEventListener('pointerenter', function () { group.classList.add('active'); });
    node.addEventListener('pointerleave', function () { group.classList.remove('active'); });
    return { node: node, path: path, port: port, dot: dot };
  });

  function draw() {
    var box = svg.getBoundingClientRect(), h = hub.getBoundingClientRect();
    var r = h.width / 2, x = h.left - box.left + r, y = h.top - box.top + r;
    links.forEach(function (link, i) {
      var n = link.node.getBoundingClientRect();
      var side = i < 3 ? -1 : 1;
      var row = i % 3;
      var start, end, d;
      if (wide.matches) {
        var a = (i < 3 ? n.right : n.left) - box.left;
        var b = n.top - box.top + n.height / 2;
        var angle = (row - 1) * 0.62;
        end = [x + side * r * Math.cos(angle), y + r * Math.sin(angle)];
        var mid = (a + end[0]) / 2;
        start = [a, b];
        d = 'M' + start + ' C' + [mid, b] + ' ' + [mid, end[1]] + ' ' + end;
      } else {
        // Nested curves use the outer gutters so they never cross a label.
        var lane = i < 3 ? row : 2 - row;
        var edge = i < 3 ? 0 : box.width;
        var rail = edge - side * (3 + lane * 7);
        var top = n.top - box.top + n.height / 2;
        start = [(i < 3 ? n.left : n.right) - box.left, top];
        end = [x + side * r * Math.cos(0.22 + lane * 0.35),
               y + side * r * Math.sin(0.22 + lane * 0.35)];
        var bend = end[1] + side * (36 - lane * 6);
        d = 'M' + start + ' Q' + [rail, top] + ' ' + [rail, top - side * 18] +
            ' V' + bend + ' Q' + [rail, end[1]] + ' ' + end;
      }
      link.path.setAttribute('d', d);
      link.port.setAttribute('cx', end[0]);
      link.port.setAttribute('cy', end[1]);
      link.dot.style.offsetPath = 'path("' + d + '")';
      link.dot.style.animationDirection = i < 3 ? 'normal' : 'reverse';
    });
  }

  function sync() {
    button.hidden = calm.matches;
    root.classList.toggle('is-running', visible && !document.hidden && !paused && !calm.matches);
    root.classList.toggle('is-paused', paused);
    button.textContent = paused ? 'Resume animation' : 'Pause animation';
  }

  button.addEventListener('click', function () { paused = !paused; sync(); });
  calm.addEventListener('change', sync);
  document.addEventListener('visibilitychange', sync);
  var resize = new ResizeObserver(draw);
  resize.observe(flow);
  resize.observe(hub);
  links.forEach(function (link) { resize.observe(link.node); });
  new IntersectionObserver(function (entries) {
    visible = entries[0].isIntersecting;
    if (visible) root.classList.add('is-seen');
    sync();
  }).observe(root);
  sync();
})();

// 10. Growth diagnostic. The selected challenge stays local to this section.
(function () {
  var box = document.getElementById('pbtns'), out = document.getElementById('levers');
  if (!box || !out) return;
  var result = document.getElementById('direction');
  var summary = result.querySelector('.pout__summary');
  var category = summary.querySelector('h4');
  var narrow = matchMedia('(max-width: 56.1875rem)');
  var calm = matchMedia('(prefers-reduced-motion: reduce)');

  function draw(button) {
    Array.from(box.children).forEach(function (item) {
      item.setAttribute('aria-pressed', item === button);
    });
    category.textContent = button.dataset.category;
    summary.querySelector('p').textContent = button.textContent;
    var rows = button.dataset.l.split('|').map(function (name) {
      var li = document.createElement('li');
      li.textContent = name;
      return li;
    });
    out.replaceChildren(...rows);
  }

  draw(box.firstElementChild);
  box.addEventListener('click', function (e) {
    var button = e.target.closest('.pbtn');
    if (!button) return;
    if (button.getAttribute('aria-pressed') !== 'true') {
      draw(button);
      if (!calm.matches && summary.animate) {
        [summary, out].forEach(function (el) {
          el.animate([{ opacity: 0.5, transform: 'translateY(4px)' },
                      { opacity: 1, transform: 'none' }], { duration: 180, easing: 'ease-out' });
        });
      }
    }
    if (narrow.matches) {
      category.focus({ preventScroll: true });
      result.scrollIntoView({ block: 'start', behavior: calm.matches || !e.detail ? 'instant' : 'smooth' });
    }
  });

  result.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      var selected = box.querySelector('[aria-pressed="true"]');
      selected.focus({ preventScroll: true });
      selected.scrollIntoView({ block: 'center', behavior: 'instant' });
    }
  });

  if (!window.IntersectionObserver) return;
  var entrance = new IntersectionObserver(function (entries) {
    if (!entries[0].isIntersecting) return;
    entrance.disconnect();
    if (calm.matches || !box.animate) return;
    Array.from(box.children).forEach(function (item, i) {
      var reveal = item.animate([{ opacity: 0.55, transform: 'translateY(4px)' },
                                 { opacity: 1, transform: 'none' }],
                                { duration: 240, delay: i * 30, fill: 'backwards', easing: 'ease-out' });
      item.addEventListener('focus', function () { reveal.cancel(); }, { once: true });
    });
  });
  entrance.observe(box);

})();

// Shared fixed-link clearance for the UAE factors and diagnostic.
(function () {
  if (!window.IntersectionObserver) return;
  var wa = document.getElementById('whatsapp-btn');
  if (!wa) return;
  var overlap;
  function observeOverlap() {
    if (overlap) overlap.disconnect();
    var r = wa.getBoundingClientRect();
    var margins = [-r.top, r.right - innerWidth, r.bottom - innerHeight, -r.left];
    var diagnostic = document.querySelector('#picker .wrap');
    var hits = new Set();
    overlap = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.target === diagnostic) {
          wa.classList.toggle('over-diagnostic', entry.isIntersecting);
        } else if (entry.isIntersecting) {
          hits.add(entry.target);
        } else {
          hits.delete(entry.target);
        }
      });
      wa.classList.toggle('over-differentiation', hits.size > 0);
    }, { rootMargin: margins.map(function (n) { return Math.ceil(n) + 'px'; }).join(' ') });
    if (diagnostic) overlap.observe(diagnostic);
    document.querySelectorAll('#differentiation .diff__text, #differentiation .diff__num').forEach(function (item) {
      overlap.observe(item);
    });
  }
  observeOverlap();
  window.addEventListener('resize', observeOverlap);
  if (window.ResizeObserver) new ResizeObserver(observeOverlap).observe(wa);
})();

// 12. Industry showcase. Static articles remain readable without enhancement.
(function () {
  var show = document.querySelector('.ind__show');
  if (!show || !window.IntersectionObserver) return;
  var stage = show.querySelector('.ind__stage');
  var photos = show.querySelector('.ind__photos');
  var slides = Array.from(show.querySelectorAll('.ind__slide'));
  var strip = show.querySelector('.ind__index');
  var status = show.querySelector('[role="status"]');
  var calm = matchMedia('(prefers-reduced-motion: reduce)');
  var current = 0, request = 0, loaded = false;
  var mobile = matchMedia('(max-width: 47.99rem)');
  // Focal points for the wide canvas and the shorter phone photograph.
  var positions = {
    'real-estate': ['50% 66%', '50% 55%'],
    'hospitality': ['50% 36%', '50% 43%'],
    'healthcare': ['50% 76%', '28% 76%'],
    'technology': ['50% 42%', '50% 44%'],
    'local-services': ['50% 3%', '24% 15%']
  };

  var buttons = slides.map(function (slide, i) {
    var button = document.createElement('button');
    var name = document.createElement('span');
    name.className = 'ind__name';
    name.textContent = slide.querySelector('h3').textContent;
    button.type = 'button';
    button.setAttribute('aria-controls', 'industry-copy');
    button.setAttribute('aria-label', name.textContent);
    button.appendChild(name);
    button.addEventListener('click', function () { select(i); });
    strip.appendChild(button);
    return button;
  });

  // Keep the previous decoded frame behind the incoming photo until fully opaque.
  // A later selection supersedes an outstanding decode, including its error path.
  async function picture() {
    var id = ++request;
    var key = slides[current].dataset.photo;
    var url = 'images/industries/' + key;
    var img = new Image();
    img.alt = '';
    img.decoding = 'async';
    if (positions[key]) {
      img.style.setProperty('--desktop', positions[key][0]);
      img.style.setProperty('--phone', positions[key][1]);
    } else {
      img.dataset.detail = key === 'ecommerce' ? 'shop' : 'office';
    }
    img.src = url + (mobile.matches ? '-800' : '') + '.webp';
    try {
      await img.decode();
    } catch (err) {
      if (id === request) photos.replaceChildren();
      return;
    }
    if (id !== request) return;
    if (calm.matches || !img.animate) {
      photos.replaceChildren(img);
      return;
    }
    photos.appendChild(img);
    var fade = img.animate([{ opacity: 0, transform: 'scale(1.04)' },
                            { opacity: 1, transform: 'scale(1)' }],
                           { duration: 700, easing: 'ease-out' });
    fade.onfinish = function () {
      while (img.previousElementSibling) img.previousElementSibling.remove();
    };
  }

  mobile.addEventListener('change', function () { if (loaded) picture(); });
  calm.addEventListener('change', function () {
    if (calm.matches) show.getAnimations({ subtree: true }).forEach(function (a) { a.finish(); });
  });

  // Each button clips the same moving rectangle in its own coordinates.
  // Negative insets keep both edges aligned across unequal widths and interrupted transitions.
  function positionSelection(animate) {
    var boxes = buttons.map(function (button) { return button.getBoundingClientRect(); });
    var target = boxes[current];
    strip.classList.toggle('is-moving', animate);
    buttons.forEach(function (button, i) {
      button.style.setProperty('--start', (target.left - boxes[i].left) + 'px');
      button.style.setProperty('--end', (boxes[i].right - target.right) + 'px');
    });
    strip.scrollTo({ left: buttons[current].offsetLeft -
      (strip.clientWidth - target.width) / 2, behavior: animate && !calm.matches ? 'smooth' : 'instant' });
  }

  function render() {
    slides.forEach(function (slide, i) {
      var active = current === i;
      slide.classList.toggle('is-current', active);
      slide.setAttribute('aria-hidden', !active);
      buttons[i].setAttribute('aria-pressed', active);
      buttons[i].tabIndex = active ? 0 : -1;
    });
  }

  function select(i) {
    var next = (i + slides.length) % slides.length;
    if (next === current) return;
    current = next;
    render();
    positionSelection(true);
    status.textContent = slides[current].querySelector('h3').textContent + '. ' +
      slides[current].querySelector('p').textContent;
    if (loaded) picture();
  }

  strip.addEventListener('keydown', function (e) {
    var destinations = { ArrowLeft: current - 1, ArrowRight: current + 1, Home: 0, End: slides.length - 1 };
    if (!Object.hasOwn(destinations, e.key)) return;
    e.preventDefault();
    select(destinations[e.key]);
    buttons[current].focus({ preventScroll: true });
  });

  var start = null;
  stage.addEventListener('pointerdown', function (e) {
    if (e.pointerType === 'mouse' || !e.isPrimary) {
      start = null;
      return;
    }
    start = { x: e.clientX, y: e.clientY };
  });
  stage.addEventListener('pointercancel', function () { start = null; });
  stage.addEventListener('pointerup', function (e) {
    if (!start) return;
    var dx = e.clientX - start.x, dy = e.clientY - start.y;
    start = null;
    if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy) * 1.5) select(current + (dx < 0 ? 1 : -1));
  });

  render();
  show.classList.add('is-ready');
  show.querySelectorAll('.ind__kicker, .ind__index').forEach(function (el) { el.hidden = false; });
  positionSelection(false);
  if (window.ResizeObserver) {
    var sizing = new ResizeObserver(function () { positionSelection(false); });
    buttons.forEach(function (button) { sizing.observe(button); });
  } else {
    window.addEventListener('resize', function () { positionSelection(false); });
  }
  var near = new IntersectionObserver(function (entries) {
    if (!entries[0].isIntersecting) return;
    near.disconnect();
    loaded = true;
    picture();
  }, { rootMargin: '400px 0px' });
  near.observe(stage);

  var entrance = new IntersectionObserver(function (entries) {
    if (!entries[0].isIntersecting) return;
    entrance.disconnect();
    if (!calm.matches && show.animate) {
      show.animate([{ opacity: 0.75 }, { opacity: 1 }], { duration: 380, easing: 'ease-out' });
    }
  });
  entrance.observe(show);

  var wa = document.getElementById('whatsapp-btn');
  if (!wa) return;
  var overlap;
  function observeOverlap() {
    if (overlap) overlap.disconnect();
    var r = wa.getBoundingClientRect();
    var margins = [-r.top, r.right - innerWidth, r.bottom - innerHeight, -r.left];
    overlap = new IntersectionObserver(function (entries) {
      wa.classList.toggle('over-industries', entries[0].isIntersecting);
    }, { rootMargin: margins.map(function (n) { return Math.ceil(n) + 'px'; }).join(' ') });
    overlap.observe(show);
  }
  observeOverlap();
  window.addEventListener('resize', observeOverlap);
  if (window.ResizeObserver) new ResizeObserver(observeOverlap).observe(wa);
})();

// 16. Mobile sticky bar and WhatsApp button: step aside while a form is on screen,
// so neither can sit on top of a field or the submit button. CSS does the hiding
// The final panel also occupies the floating link position on desktop.
(function () {
  var cards = [].slice.call(document.querySelectorAll('.formcard'));
  if (!cards.length || !('IntersectionObserver' in window)) return;
  var inView = [];
  var floatingLink = document.getElementById('whatsapp-btn');
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (floatingLink && en.target.closest('section.cta')) {
        floatingLink.classList.toggle('over-blueprint', en.isIntersecting);
      }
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

// A successful API response confirms acceptance, not inbox delivery.
async function sendAdminEmailNotification(payload, signal) {
  if (!EMAIL_CONFIG.web3forms_access_key || EMAIL_CONFIG.web3forms_access_key === "YOUR_WEB3FORMS_ACCESS_KEY") {
    return false;
  }
  const formData = new FormData();
  formData.append("access_key", EMAIL_CONFIG.web3forms_access_key);
  formData.append("subject", `New UAE Growth Blueprint Request: ${payload.name} (${payload.business})`);
  formData.append("from_name", "UAE Growth Agency Website");
  if (EMAIL_CONFIG.admin_email) formData.append("to_email", EMAIL_CONFIG.admin_email);
  for (const [key, value] of Object.entries(payload)) formData.append(key, value);

  const response = await fetch("https://api.web3forms.com/submit", {
    method: "POST", body: formData, signal, referrerPolicy: "no-referrer"
  });
  if (!response.ok) return false;
  const result = await response.json();
  return result && result.success === true;
}

// Format checks only. Do not infer ownership, deliverability or WhatsApp membership.
function blueprintEmail(value) {
  const input = document.createElement('input');
  input.type = 'email';
  input.value = value;
  return input.validity.valid && /@[^@\s]+\.[a-z]{2,}$/i.test(value) &&
    !value.startsWith('.') && !value.includes('.@') && !value.includes('..');
}

function blueprintPhone(value) {
  if (!/^\+?[\d\s().-]+$/.test(value) || /[()]/.test(value.replace(/\(\d+\)/g, ''))) return false;
  const digits = value.replace(/\D/g, '').replace(/^00/, '');
  return digits.length >= 7 && digits.length <= 15 && !/^(\d)\1+$/.test(digits);
}

function wireForm(formId, msgId, combined) {
  const form = document.getElementById(formId), msg = document.getElementById(msgId);
  if (!form || !msg) return;
  const submit = form.querySelector('[type="submit"]');
  const label = submit.textContent;
  let sending = false;

  function status(kind, text) {
    msg.hidden = false;
    msg.className = 'msg msg--' + kind;
    msg.textContent = text;
  }

  function clearErrors() {
    form.querySelectorAll('[aria-invalid]').forEach(function (input) {
      input.removeAttribute('aria-invalid');
      input.removeAttribute('aria-describedby');
    });
  }

  function invalid(fields, text) {
    status('err', text);
    fields.forEach(function (field) {
      const input = form.elements.namedItem(field);
      input.setAttribute('aria-invalid', 'true');
      input.setAttribute('aria-describedby', msgId);
    });
    form.elements.namedItem(fields[0]).focus();
  }

  form.addEventListener('input', function () {
    if (sending) return;
    clearErrors();
    msg.textContent = '';
  });

  form.addEventListener('submit', async function (event) {
    event.preventDefault();
    if (sending) return;
    clearErrors();
    const data = new FormData(form);
    const value = key => (data.get(key) || '').trim();
    const name = value('name'), business = value('business');
    const missing = ['name', 'business'].filter(key => !value(key));
    if (missing.length) return invalid(missing, 'Please enter your name and business name.');

    const contact = value('contact') || value('phone') || value('email');
    if (!contact) return invalid(combined ? ['contact'] : ['phone', 'email'], 'Please provide a phone number or email address.');
    const phone = combined && !contact.includes('@') ? contact : value('phone');
    const email = combined && contact.includes('@') ? contact : value('email');
    if (phone && !blueprintPhone(phone)) {
      return invalid([combined ? 'contact' : 'phone'], combined
        ? 'Enter a phone number with 7 to 15 digits or a valid email address.'
        : 'Enter a phone number with 7 to 15 digits.');
    }
    if (email && !blueprintEmail(email)) {
      return invalid([combined ? 'contact' : 'email'], 'Enter a valid email address, such as name@example.com.');
    }

    const payload = {
      form_name: combined ? 'Final Form (Bottom Blueprint)' : 'Hero Form (Top Blueprint)',
      name, business, contact,
      phone: phone || 'Not specified',
      email: email || 'Not specified',
      growth_priority: value('need') || 'Not specified (Hero Form)',
      submitted_at: new Date().toLocaleString(),
      page_url: window.location.origin
    };
    sending = true;
    submit.disabled = true;
    submit.textContent = 'Sending request...';
    status('sending', 'Sending your Blueprint request. Please keep this page open.');
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 15000);
    try {
      const accepted = await sendAdminEmailNotification(payload, controller.signal);
      if (!accepted) {
        status('err', 'We could not send your request. Please check your details and try again.');
        return;
      }
      // Do not discard new edits made while the previous request was in flight.
      if ([...data].every(([key, original]) => form.elements.namedItem(key).value === original)) form.reset();
      status('ok', 'Thank you, ' + name + '! A senior growth specialist will review ' + business + ' and deliver your blueprint within one business day.');
    } catch (error) {
      status('err', controller.signal.aborted
        ? 'The request timed out. We may still have received it. Your details are saved in this form.'
        : 'We could not send your request. Check your connection and try again.');
    } finally {
      clearTimeout(timer);
      sending = false;
      submit.disabled = false;
      submit.textContent = label;
    }
  });
  // Without this handler, the button stays disabled and the form never defaults to GET.
  submit.disabled = false;
}
wireForm('hero-form', 'hero-msg', false);
wireForm('final-form', 'final-msg', true);

// Section 14. Observe the panel separately so it can enter after the intro on phones.
(function () {
  const section = document.querySelector('section.cta');
  if (!section || !window.IntersectionObserver) return;
  const panel = section.querySelector('.formcard');
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  if (calm.matches || !panel.animate) return;
  let panelMotion;
  const entrance = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      entrance.unobserve(el);
      if (calm.matches || el.contains(document.activeElement)) return;
      const delay = el.matches('li') ? Array.from(el.parentNode.children).indexOf(el) * 100 : 0;
      const motion = el.animate([{ opacity: 0.35, transform: 'translateY(10px)' },
                                 { opacity: 1, transform: 'translateY(0)' }],
                                { duration: 480, delay, fill: 'backwards', easing: 'ease-out' });
      if (el === panel) panelMotion = motion;
    });
  });
  function immediate() {
    entrance.unobserve(panel);
    if (panelMotion) panelMotion.cancel();
  }
  function anchor() {
    if (location.hash && Array.from(panel.querySelectorAll('[id]')).some(el => '#' + el.id === location.hash)) immediate();
  }
  section.querySelectorAll('.cta__content, .cta__list li, .formcard').forEach(el => entrance.observe(el));
  panel.addEventListener('focusin', immediate);
  panel.addEventListener('pointerdown', immediate);
  window.addEventListener('hashchange', anchor);
  anchor();
  calm.addEventListener('change', function () {
    if (calm.matches) {
      entrance.disconnect();
      section.getAnimations({subtree:true}).forEach(a => a.finish());
    }
  });
})();

// Section 13. The ordered list is complete without this decorative enhancement.
(function () {
  var list = document.querySelector('#process .steps');
  if (!list || !window.IntersectionObserver) return;
  var steps = Array.from(list.children);
  var calm = matchMedia('(prefers-reduced-motion: reduce)');
  var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('class', 'process__line');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('focusable', 'false');
  list.before(svg);

  function shape(tag) {
    var el = document.createElementNS(svg.namespaceURI, tag);
    svg.appendChild(el);
    return el;
  }
  var links = steps.slice(1).map(function () {
    var line = shape('line');
    line.setAttribute('pathLength', '1');
    return line;
  });
  var nodes = steps.map(function () {
    var dot = shape('circle');
    dot.setAttribute('r', '5');
    return dot;
  });

  function draw() {
    var vertical = steps[0].offsetLeft === steps[1].offsetLeft;
    // Two rows read across independently. Avoid a misleading diagonal return.
    var twoRows = !vertical && steps[0].offsetLeft === steps[3].offsetLeft;
    svg.style.display = twoRows ? 'none' : '';
    if (twoRows) return;
    var points = steps.map(function (step) {
      var num = step.firstElementChild;
      return vertical
        ? [step.offsetLeft - 18, step.offsetTop + step.clientTop + num.offsetTop + num.offsetHeight / 2]
        : [step.offsetLeft + step.offsetWidth / 2, step.offsetTop - 28];
    });
    points.forEach(function (point, i) {
      nodes[i].setAttribute('cx', point[0]);
      nodes[i].setAttribute('cy', point[1]);
      if (!i) return;
      var line = links[i - 1];
      line.setAttribute('x1', points[i - 1][0]);
      line.setAttribute('y1', points[i - 1][1]);
      line.setAttribute('x2', point[0]);
      line.setAttribute('y2', point[1]);
    });
  }
  draw();
  if (window.ResizeObserver) {
    var layout = new ResizeObserver(draw);
    layout.observe(list.parentElement);
    steps.forEach(function (step) { layout.observe(step); });
  } else {
    window.addEventListener('resize', draw);
  }

  if (list.animate && !calm.matches) {
    var entrance = new IntersectionObserver(function (entries) {
      if (!entries[0].isIntersecting) return;
      entrance.disconnect();
      if (calm.matches) return;
      steps.forEach(function (step, i) {
        step.animate([{ opacity: 0, transform: 'translateY(12px)' },
                      { opacity: 1, transform: 'translateY(0)' }],
                     { duration: 540, delay: i * 120, easing: 'ease-out', fill: 'backwards' });
      });
      if (svg.style.display === 'none') return;
      links.forEach(function (line, i) {
        line.animate([{ strokeDasharray: '1 1', strokeDashoffset: '1' },
                      { strokeDasharray: '1 1', strokeDashoffset: '0' }],
                     { duration: 260, delay: 160 + i * 260, fill: 'backwards' });
      });
      nodes.forEach(function (node, i) {
        node.animate([{ opacity: 0 }, { opacity: 1 }],
                     { duration: 160, delay: 100 + i * 260, fill: 'backwards' });
      });
    });
    entrance.observe(list);
    calm.addEventListener('change', function () {
      if (calm.matches) list.parentElement.getAnimations({ subtree: true }).forEach(function (a) { a.finish(); });
    });
  }

  // Yield only when the fixed control crosses the process content. Keep keyboard focus visible.
  var wa = document.getElementById('whatsapp-btn');
  if (!wa) return;
  var overlap;
  function watchButton() {
    if (overlap) overlap.disconnect();
    var r = wa.getBoundingClientRect();
    var margins = [-r.top, r.right - innerWidth, r.bottom - innerHeight, -r.left];
    overlap = new IntersectionObserver(function (entries) {
      wa.classList.toggle('over-process', entries[0].isIntersecting);
    }, { rootMargin: margins.map(function (n) { return Math.ceil(n) + 'px'; }).join(' ') });
    overlap.observe(list.parentElement);
  }
  watchButton();
  window.addEventListener('resize', watchButton);
  if (window.ResizeObserver) new ResizeObserver(watchButton).observe(wa);
})();
