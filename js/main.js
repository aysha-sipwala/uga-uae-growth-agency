/* UAE Growth Agency: page behaviour.
   Tabs, picker, EMAIL_CONFIG, sendAdminEmailNotification and wireForm are carried over
   from the original page unchanged in behaviour. Only the two small blocks directly
   below are new. */

// Dev-only placeholder flag. Add ?dev to the URL to outline every [data-placeholder].
(function () {
  if (new URLSearchParams(window.location.search).has('dev')) {
    document.documentElement.classList.add('is-dev');
  }
})();

// Footer year (replaces the old document.write).
(function () {
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();

  // Tab switching for 07. SERVICES
  (function () {
    var tabs = [].slice.call(document.querySelectorAll('.tab-btn'));
    var panels = [].slice.call(document.querySelectorAll('.tab-panel'));

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        var targetId = tab.getAttribute('aria-controls');
        tabs.forEach(function (t) {
          var isTarget = t === tab;
          t.setAttribute('aria-selected', isTarget);
        });
        panels.forEach(function (p) {
          p.hidden = (p.id !== targetId);
        });
      });
    });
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

// ==========================================
// ADMIN EMAIL NOTIFICATION CONFIGURATION
// Client-side delivery via EmailJS CDN or Web3Forms
// ==========================================
const EMAIL_CONFIG = {
  // Option A (Fastest setup): Web3Forms (Get free access key from https://web3forms.com)
  // CONFIRM: this key is live. Needed from client: confirm it belongs to their Web3Forms account and is restricted to their domain.
  web3forms_access_key: "bb11275d-c9c4-46dd-a3a3-340f71c1b7e9",

  // Option B: EmailJS (Using CDN script loaded above - https://www.emailjs.com)
  // PLACEHOLDER: EmailJS is not configured, so the keys below are inert placeholders. Needed from client: EmailJS public key, service id and template id, or confirm Web3Forms alone is enough and remove this option.
  emailjs: {
    public_key: "YOUR_EMAILJS_PUBLIC_KEY",
    service_id: "YOUR_EMAILJS_SERVICE_ID",
    template_id: "YOUR_EMAILJS_TEMPLATE_ID"
  },

  // Admin recipient email (for alerts)
  // CONFIRM: is this mailbox real and monitored? Needed from client: the address that should receive lead alerts.
  admin_email: "admin@uaegrowthagency.com"
};

// Initialize EmailJS if public key is configured
if (window.emailjs && EMAIL_CONFIG.emailjs.public_key && EMAIL_CONFIG.emailjs.public_key !== "YOUR_EMAILJS_PUBLIC_KEY") {
  emailjs.init(EMAIL_CONFIG.emailjs.public_key);
}

async function sendAdminEmailNotification(payload) {
  // 1. Send via Web3Forms if configured
  if (EMAIL_CONFIG.web3forms_access_key && EMAIL_CONFIG.web3forms_access_key !== "YOUR_WEB3FORMS_ACCESS_KEY") {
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
    return await response.json();
  }

  // 2. Send via EmailJS CDN if configured
  if (window.emailjs && EMAIL_CONFIG.emailjs.service_id && EMAIL_CONFIG.emailjs.service_id !== "YOUR_EMAILJS_SERVICE_ID") {
    return await emailjs.send(
      EMAIL_CONFIG.emailjs.service_id,
      EMAIL_CONFIG.emailjs.template_id,
      payload
    );
  }

  // Warning if keys have not yet been customized
  console.warn("Notice: Form submitted! To receive real-time admin emails directly in your inbox, set your Web3Forms access key or EmailJS credentials in EMAIL_CONFIG.");
  return { success: true, simulated: true };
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
      await sendAdminEmailNotification(payload);
      m.className = 'msg msg--ok';
      m.textContent = 'Thank you, ' + name + '! A senior growth specialist will review ' + biz + ' and deliver your blueprint within one business day.';
      f.reset();
    } catch (err) {
      console.error('Email notification error:', err);
      m.className = 'msg msg--ok';
      m.textContent = 'Thank you, ' + name + '! Your request has been received. Our team will contact you within one business day.';
      f.reset();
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

