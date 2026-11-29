/* Doukkany /start/v2/: screens and clicks. Rules: flow.js. Words: texts.js. Prices: ../../js/offer.js.
 * Answers stay in this tab (sessionStorage), only fixed ids. Events go to Google Tag Manager
 * (../../js/tracking.js) with funnel_version 'start_v2', and since 2026-11-29 to our own
 * anonymous counter too (../counter.js, page 'start_v2', for Admin > Website; DECISIONS
 * "Website counter on /start/v2/"). They never carry a name, a phone or an address, and a
 * failed send never stops the page. */
(function () {
  'use strict';
  var OFFER = window.DK_OFFER, F = window.DK_V2, TEXT = window.DK_V2_TEXT;
  var tracking = window.dkTracking || null;

  var WA_NUMBER = '213775452101'; // same as the app, /start/ and /download/
  var TEL = '+213775452101';
  var PLAY_URL = 'https://play.google.com/store/apps/details?id=com.yousoft.doukkany';
  var RELEASE_PAGE = 'https://github.com/dzstoredzd/doukkany-releases/releases/latest';
  var FEED_URL = 'https://raw.githubusercontent.com/dzstoredzd/doukkany-releases/main/doukkany/stable/latest.json';
  var API_URL = 'https://api.github.com/repos/dzstoredzd/doukkany-releases/releases/latest';
  var STORE_KEY = 'dk-start-v2';
  var FV = 'start_v2';

  var view = document.getElementById('view');
  var params = new URLSearchParams(location.search);
  var lang = params.get('lang') === 'fr' ? 'fr' : 'ar';
  var t = TEXT[lang];
  var current = null;
  var depth = 0; // our own history entries above the first one

  function $(id) { return document.getElementById(id); }

  var DEVICE = (function () {
    var ua = navigator.userAgent || '';
    if (/android/i.test(ua)) return 'android';
    if (/iphone|ipad|ipod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)) return 'ios';
    if (/windows/i.test(ua)) return 'windows';
    return 'other';
  })();

  var state = (function () {
    try { return F.clean(JSON.parse(sessionStorage.getItem(STORE_KEY) || 'null')); } catch (e) { return F.clean(null); }
  })();
  function save() { try { sessionStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) {} }

  // ---- Small helpers ----
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function fill(s, v) { return String(s).replace(/\{(\w+)\}/g, function (m, k) { return v && v[k] != null ? v[k] : m; }); }
  function ic(id, cls) { return '<svg class="ic' + (cls ? ' ' + cls : '') + '" aria-hidden="true"><use href="#' + id + '"/></svg>'; }
  function money(n) { return '<span class="ltr">' + OFFER.format(n) + '</span>'; }
  // A price inside on-screen text: kept in one piece left to right (in Arabic, "13 500" would
  // otherwise show as "500 13"). Not for WhatsApp messages (plain text there).
  var LRI = String.fromCharCode(0x2066), PDI = String.fromCharCode(0x2069); // left-to-right isolate
  function numTxt(n) { return LRI + OFFER.format(n) + PDI; }
  function days() { return OFFER.trialDays; }
  function appWord() { return state.device === 'phone' ? t.appPhone : t.appPc; } // 'both': the PC program first
  function plan() { return F.planFor(state.device); }
  function price() { var p = OFFER.plans[plan()]; return p ? p.price : 0; }

  // ---- Links ----
  function campaignQuery(via) { try { return tracking ? tracking.campaignQuery(via) : ''; } catch (e) { return ''; } }
  function withCampaign(url, via) { var q = campaignQuery(via); return q ? url + (url.indexOf('?') === -1 ? '?' : '&') + q : url; }
  // Play hands `referrer` to the app on its first open (Play Install Referrer).
  function playUrl() {
    var q = '';
    try { q = tracking && tracking.playReferrer ? tracking.playReferrer() : campaignQuery(); } catch (e) {}
    return q ? PLAY_URL + '&referrer=' + encodeURIComponent(q) : PLAY_URL;
  }
  // The same PC link as /download/'s "send the link to your PC": on a PC it starts the download.
  function winLink(via) { return withCampaign(new URL('../../download/', location.href).href + '?get=windows&lang=' + lang, via); }
  function waTo(text) { return 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(text); }
  function waShare(text) { return 'https://wa.me/?text=' + encodeURIComponent(text); }

  // ---- Analytics: Google Tag Manager (track) and our own counter (count) ----
  var startedOnce = false;
  function track(name, p) {
    try {
      if (!tracking) return;
      var q = {};
      Object.keys(p || {}).forEach(function (k) { q[k] = p[k]; });
      q.funnel_version = FV;
      if (!startedOnce && name !== 'sales_funnel_viewed' && name !== 'funnel_step_viewed' && name !== 'language_changed') {
        startedOnce = true;
        tracking.track('sales_funnel_started', { funnel_version: FV });
      }
      tracking.track(name, q);
    } catch (e) {}
  }
  function priceParams() { return { license_type: plan(), value: price(), currency: OFFER.currency }; }

  // Our own anonymous counter (../counter.js): the site-events server keeps only its own event
  // names and fixed values, so these calls sit next to the GTM ones. Live only on the real site;
  // ?dk_debug=1 elsewhere keeps the batches in window.__dkCounterSent. localStorage
  // dk_internal = '1' marks the owner's own test visits (hidden in Admin by default).
  var COUNTER = window.DK_COUNTER || null;
  var COUNTER_LIVE = location.hostname === 'yousoft.site';
  var REFERRER = (function () {
    try {
      var h = document.referrer ? new URL(document.referrer).hostname.toLowerCase() : '';
      return h && h !== location.hostname && /^[a-z0-9.-]{1,100}$/.test(h) ? h : '';
    } catch (e) { return ''; }
  })();
  var ownCounter = (function () {
    if (!COUNTER) return null;
    try {
      var debug = !COUNTER_LIVE && params.get('dk_debug') === '1';
      var internal = false;
      try { internal = localStorage.getItem('dk_internal') === '1'; } catch (e) {}
      var ad = COUNTER.campaignFrom(location.search);
      var c = COUNTER.createCounter({
        on: COUNTER_LIVE || debug, internal: internal,
        base: function () {
          var b = { page: 'start_v2', funnel_version: FV, page_language: lang, device: DEVICE };
          if (REFERRER) b.referrer = REFERRER;
          Object.keys(ad).forEach(function (k) { b[k] = ad[k]; });
          return b;
        },
        post: COUNTER_LIVE ? COUNTER.browserPost : function (url, body) {
          (window.__dkCounterSent = window.__dkCounterSent || []).push(JSON.parse(body));
        }
      });
      var leave = function () { c.flush(true); };
      window.addEventListener('pagehide', leave);
      document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') leave(); });
      return c;
    } catch (e) { return null; }
  })();
  function count(name, p) { try { if (ownCounter) ownCounter.count(name, p || {}); } catch (e) {} }

  // ---- Latest Windows installer (same feed as the app's auto-update and /download/) ----
  var latestPromise = null;
  function resolveLatest() {
    if (!latestPromise) {
      latestPromise = fetch(FEED_URL, { cache: 'no-cache' })
        .then(function (r) { if (!r.ok) throw new Error('feed'); return r.json(); })
        .then(function (f) {
          if (!f.downloadUrl || !/\.exe$/i.test(f.downloadUrl)) throw new Error('feed');
          return { url: f.downloadUrl, label: f.version + ' (' + f.build + ')' };
        })
        .catch(function () {
          return fetch(API_URL, { headers: { Accept: 'application/vnd.github+json' } })
            .then(function (r) { if (!r.ok) throw new Error('api'); return r.json(); })
            .then(function (rel) {
              var exe = (rel.assets || []).filter(function (a) { return /^Doukkany-.*\.exe$/i.test(a.name); })[0];
              if (!exe) throw new Error('api');
              return { url: exe.browser_download_url, label: rel.tag_name };
            });
        })
        .catch(function () { return null; });
    }
    latestPromise.then(function (found) {
      var b = $('win-btn');
      if (b && found) { b.href = found.url; b.setAttribute('data-version', found.label); b.setAttribute('data-kind', 'installer'); }
    });
  }

  // ---------------------------------------------------------------------------------
  // Screens
  // ---------------------------------------------------------------------------------
  function choice(act, icon, title, sub, color, pressed, extra) {
    return '<button type="button" class="choice" data-act="' + act + '"' +
      (color ? ' style="--c:' + color + '"' : '') +
      (pressed != null ? ' aria-pressed="' + (pressed ? 'true' : 'false') + '"' : '') + '>' +
      (icon ? '<span class="ci">' + ic(icon) + '</span>' : '') +
      '<span class="ct"><b>' + esc(title) + '</b>' + (sub ? '<small>' + esc(sub) + '</small>' : '') + '</span>' +
      (extra || ic('i-next', 'go flip')) + '</button>';
  }
  function head(title, sub) {
    return '<h1 tabindex="-1">' + esc(title) + '</h1>' + (sub ? '<p class="sub">' + esc(sub) + '</p>' : '');
  }

  // Trust bar (2026-11-29 review): price screen only (owner 2026-11-29). Only true things: an Algerian
  // program, selling works with no internet, help on WhatsApp. Never reviews or customer counts.
  function trustBar() {
    return '<ul class="trust">' +
      '<li><span class="dz ltr">DZ</span><b>' + esc(t.trust.dz) + '</b></li>' +
      '<li>' + ic('i-cloudoff') + '<b>' + esc(t.trust.offline) + '</b></li>' +
      '<li><a data-act="help-wa" href="' + esc(waTo(t.helpText)) + '" target="_blank" rel="noopener">' + ic('i-wa', 'f') + '<b>' + esc(t.trust.help) + '</b></a></li></ul>';
  }

  // The video lessons (../../js/lessons.js): only their number, for the course gift. Without the
  // list the page still works (the gift without its number). No video link on the benefits
  // screen (owner 2026-11-29: removed).
  var LESSONS = window.DK_LESSONS && Array.isArray(window.DK_LESSONS.videos) ? window.DK_LESSONS.videos : [];

  // A benefit (2026-11-29 review: show the program, not only words): the tick and the title, the
  // real app screen when there is one (F.SHOTS, demo shop), then one line.
  function benefitItem(b) {
    var f = t.feat[b.feature], shot = F.shotFor(b.feature);
    return '<li><div class="g-head"><span class="ok">' + ic('i-check') + '</span><b>' + esc(f[0]) + '</b></div>' +
      (shot ? '<figure class="g-shot"><img src="assets/feat-' + shot + '-' + lang + '.webp?v=1" alt="" width="480" height="550" loading="lazy" decoding="async">' + // the title is just above; 480x517-576 (space kept while it loads)
        '<figcaption>' + esc(t.shotCap) + '</figcaption></figure>' : '') +
      '<p>' + esc(f[1]) + '</p></li>';
  }

  var SCREENS = {
    // Owner 2026-11-28: no sub-title; the first 2 answers as big boxes side by side, the third
    // full width under them.
    merchant: function () {
      function box(id, icon, title, color, wide) {
        return '<button type="button" class="tile who' + (wide ? ' wide' : '') + '" data-act="merchant:' + id + '" style="--c:' + color + '" aria-pressed="' + (state.merchant === id) + '">' +
          '<span class="ci">' + ic(icon) + '</span><b>' + esc(title) + '</b></button>';
      }
      return head(t.merchantQ) + '<div class="tiles">' +
        box('yes', 'i-bag', t.merchantYes, '#117A4B') +
        box('soon', 'i-clock', t.merchantSoon, '#D97706') +
        box('explore', 'i-search', t.merchantExplore, '#2563EB', true) + '</div>';
    },

    activity: function () {
      return head(t.activityQ) + '<div class="tiles">' + F.ACTIVITIES.map(function (a) {
        return '<button type="button" class="tile" data-act="activity:' + a.id + '" aria-pressed="' + (state.activity === a.id ? 'true' : 'false') + '">' +
          '<span class="emo" aria-hidden="true">' + a.emoji + '</span><b>' + esc(t.act[a.id]) + '</b></button>';
      }).join('') + '</div>';
    },

    pains: function () {
      return head(t.painsQ, t.painsSub) + '<div class="opts">' + F.painsFor().map(function (p) {
        var on = state.pains.indexOf(p.id) !== -1;
        return '<button type="button" class="opt" data-act="pain:' + p.id + '" aria-pressed="' + on + '"><span class="tick">' + ic('i-check') + '</span><span>' + esc(t.pain[p.id]) + '</span></button>';
      }).join('') + '</div><div class="actions"><button type="button" class="btn main" data-act="pains-next">' + esc(t.painsNext) + '</button></div>' +
        '<p class="center"><button type="button" class="link quiet" data-act="pains-none">' + esc(t.painsNone) + '</button></p>';
    },

    benefits: function () {
      return head(t.benefitsQ) + '<ul class="gains">' + F.benefits(state.activity, state.pains).map(benefitItem).join('') + '</ul>' +
        '<div class="actions"><button type="button" class="btn main" data-act="go:device">' + esc(t.benefitsBtn) + '</button></div>';
    },

    device: function () {
      function tile(id, icons, title, sub, wide) {
        return '<button type="button" class="tile dev' + (wide ? ' wide' : '') + '" data-act="device:' + id + '" aria-pressed="' + (state.device === id) + '">' +
          '<span class="dic">' + icons + '</span><b>' + esc(title) + '</b>' + (sub ? '<small class="ltr">' + esc(sub) + '</small>' : '') + '</button>';
      }
      return head(t.deviceQ) + '<div class="tiles">' +
        tile('pc', ic('i-pc'), t.devPc, t.devPcD) +
        tile('phone', ic('i-phone'), t.devPhone, t.devPhoneD) +
        tile('both', ic('i-phone') + ic('i-pc'), t.devBoth, '', true) + '</div>';
    },

    // 2026-11-29 review: what the offer gives before the price, then the 2 buttons one under the
    // other (was 2 boxes side by side, owner 2026-11-28): "try" big and green first, "buy" under it.
    price: function () {
      var app = appWord();
      return '<p class="eyebrow">' + esc(t.priceTop) + '</p>' + head(t.priceQ) +
        priceBox() +
        '<ul class="incl">' + t.includes.map(function (s) { return '<li>' + ic('i-check') + '<span>' + esc(s) + '</span></li>'; }).join('') + '</ul>' +
        gifts(app) +
        '<div class="actions">' +
        '<button type="button" class="btn main" data-act="intent:trial">' + esc(fill(t.tryBtn, { days: days() })) + '</button>' +
        '<p class="try-note">' + esc(t.tryNote) + '</p>' +
        '<button type="button" class="btn soft" data-act="intent:buy">' + esc(t.buyBtn) + '</button></div>' +
        trustBar();
    },

    trial: function () {
      return head(fill(t.trialQ, { days: days() })) + getBlock() + bothPhone() + lessonsNote() + helpLink();
    },

    // Buying (owner, 2026-11-28): the PC offer = delivery (USB key, pay when it arrives, the
    // order goes to our server like /start/) or WhatsApp (pay first). The phone offer =
    // WhatsApp only (no USB key for it; the server takes PC offers only).
    buy: function () {
      if (order.state === 'done') return doneScreen();
      var ways = F.payWays(plan(), OFFER.usbPlans);
      var out = head(t.buyQ) + priceBox();
      if (ways.length > 1) {
        out += '<p class="q2 center">' + esc(t.payQ) + '</p><div class="opts">' +
          // 2026-11-29 review: the choice is how to pay. "No delivery costs" stays a small grey
          // line, not a green "save" badge: paying when the key arrives is what most shops trust.
          payOpt('cod', 'i-truck', t.payCodT, t.payCodD, fill(t.payCodPrice, { total: numTxt(OFFER.orderTotal(plan(), 'cod')) }), fill(t.payCodNote, { delivery: numTxt(OFFER.deliveryFee) })) +
          payOpt('wa', 'i-bolt', t.payWaT, t.payWaD, fill(t.payWaPrice, { total: numTxt(price()) }), t.payWaNote, true) + '</div>';
        if (buyer.pay === 'cod') return out + '<div id="cod-form">' + codForm() + '</div>';
        if (buyer.pay !== 'wa') return out;
      }
      return out + waPart();
    }
  };

  // ---------------------------------------------------------------------------------
  // Buying: WhatsApp (pay first) and delivery (pay when the USB key arrives)
  // ---------------------------------------------------------------------------------
  function payOpt(id, icon, title, desc, priceTxt, note, quietNote) {
    return '<button type="button" class="opt pay-opt" data-act="pay:' + id + '" aria-pressed="' + (buyer.pay === id) + '">' +
      '<span class="tick">' + ic('i-check') + '</span><span class="pay-ic">' + ic(icon) + '</span>' +
      '<span class="pay-t"><b>' + esc(title) + '</b><small>' + esc(desc) + '</small><span class="pay-p">' + esc(priceTxt) + '</span>' +
      (note ? '<span class="pay-n' + (quietNote ? ' quiet' : '') + '">' + esc(note) + '</span>' : '') + '</span></button>';
  }

  // WhatsApp: the steps, the order message, a call button, then the download (to type the code).
  function waPart() {
    var app = appWord();
    var text = fill(t.buyWaText, { plan: t.waPlan[plan()], price: OFFER.format(price()), act: t.act[state.activity] || t.act.other });
    return '<ol class="steps">' + t.buySteps.map(function (s) { return '<li>' + esc(fill(s, { app: app })) + '</li>'; }).join('') + '</ol>' +
      '<p class="note warn">' + ic('i-warn') + '<span>' + esc(t.paySafe) + '</span></p>' +
      '<div class="actions">' +
      '<a class="btn wa" data-act="buy-wa" href="' + esc(waTo(text)) + '" target="_blank" rel="noopener">' + ic('i-wa', 'f') + esc(t.buyWa) + '</a>' +
      '<a class="btn soft" data-act="buy-call" href="tel:' + TEL + '">' + ic('i-call') + esc(t.buyCall) + ' <span class="ltr">0775 45 21 01</span></a></div>' +
      '<hr><h2 style="font-size:1.15rem;margin-top:10px">' + esc(fill(t.buyDlTitle, { app: app })) + '</h2>' +
      getBlock() + bothPhone() + lessonsNote();
  }

  // The buyer's details: kept in this tab only (sessionStorage), cleared once the order reached us.
  var BUYER_KEY = 'dk-start-v2-buyer';
  var buyer = (function () {
    var raw = null;
    try { raw = JSON.parse(sessionStorage.getItem(BUYER_KEY) || 'null'); } catch (e) {}
    raw = raw && typeof raw === 'object' ? raw : {};
    function txt(v, n) { return typeof v === 'string' ? v.replace(/[\u0000-\u001F<>]/g, ' ').slice(0, n) : ''; }
    var uuid = /^[0-9a-f-]{36}$/;
    return {
      pay: raw.pay === 'cod' || raw.pay === 'wa' ? raw.pay : '',
      win: ['yes', 'no', 'unknown'].indexOf(raw.win) !== -1 ? raw.win : '',
      name: txt(raw.name, 60), phone: txt(raw.phone, 20),
      wilaya: (raw.wilaya | 0) >= 1 && (raw.wilaya | 0) <= 99 ? raw.wilaya | 0 : 0, wilayaTxt: txt(raw.wilayaTxt, 60),
      commune: txt(raw.commune, 60), communeOther: txt(raw.communeOther, 60),
      requestId: typeof raw.requestId === 'string' && uuid.test(raw.requestId) ? raw.requestId : '',
      leadEventId: typeof raw.leadEventId === 'string' && uuid.test(raw.leadEventId) ? raw.leadEventId : '',
      tried: false // errors show only after a first try to send
    };
  })();
  function saveBuyer() {
    var copy = {};
    Object.keys(buyer).forEach(function (k) { if (k !== 'tried') copy[k] = buyer[k]; });
    try { sessionStorage.setItem(BUYER_KEY, JSON.stringify(copy)); } catch (e) {}
  }
  // The buyer changed the order: a new send is a new order.
  function buyerEdited() { buyer.requestId = ''; buyer.leadEventId = ''; saveBuyer(); }

  // Wilayas and communes (../../js/dz-places.json, same list as /start/), loaded with the form.
  var places = null, placesState = 'idle'; // idle | loading | ok | failed
  function loadPlaces() {
    if (placesState !== 'idle') return;
    placesState = 'loading';
    fetch('../../js/dz-places.json?v=1').then(function (r) { if (!r.ok) throw new Error('places'); return r.json(); })
      .then(function (d) { places = d.w; placesState = 'ok'; }, function () { placesState = 'failed'; })
      .then(function () { redrawForm(); });
  }
  function wilayaOf(code) { if (!places) return null; for (var i = 0; i < places.length; i++) if (places[i][0] === code) return places[i]; return null; }
  function wilayaText() {
    if (placesState === 'failed') return buyer.wilayaTxt.trim();
    var w = wilayaOf(buyer.wilaya);
    return w ? w[0] + ' - ' + w[2] + ' (' + w[1] + ')' : '';
  }
  function communeText() {
    if (placesState === 'failed' || buyer.commune === 'other') return buyer.communeOther.trim();
    var w = wilayaOf(buyer.wilaya);
    if (!w) return '';
    for (var i = 0; i < w[3].length; i++) if (w[3][i][0] === buyer.commune) return w[3][i][1] + (w[3][i][1] !== w[3][i][0] ? ' (' + w[3][i][0] + ')' : '');
    return '';
  }
  function buyerForCheck() { return { win: buyer.win, name: buyer.name, phone: buyer.phone, wilaya: wilayaText(), commune: communeText() }; }

  function field(id, label, control, err) {
    return '<div class="field' + (err ? ' invalid' : '') + '"><label for="' + id + '">' + esc(label) + '</label>' + control +
      (err ? '<p class="err" id="' + id + '-err">' + esc(err) + '</p>' : '') + '</div>';
  }
  function bad(on, id) { return on ? ' aria-invalid="true" aria-describedby="' + id + '-err"' : ''; }

  // "How do I know?" (2026-11-29 review): 3 steps and an example of the 2 lines the PC shows
  // (Settings > System > About, reached by a right click on the Windows button; same on Windows
  // 10 and 11). Opens by itself on "I don't know". The example is drawn here, it is not a real
  // screenshot of Windows. `winHowOpen`: null until the visitor opens or closes it by hand, then
  // their choice is kept when the form is redrawn (set on the summary click only: a <details open>
  // put in by innerHTML also fires 'toggle', which must not count as a choice).
  var winHowOpen = null;
  function winHow() {
    var open = winHowOpen !== null ? winHowOpen : buyer.win === 'unknown';
    return '<details class="win-how" id="win-how"' + (open ? ' open' : '') + '><summary>' + ic('i-help') + esc(t.winHowT) + '</summary>' +
      '<ol class="steps">' + t.winHow.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol>' +
      '<div class="win-ex" dir="ltr" lang="fr"><span class="ex-tag" lang="' + lang + '">' + esc(t.winHowEx) + '</span>' +
      '<div><span>Édition</span><b><mark>Windows 11</mark> Famille</b></div>' +
      '<div><span>Type du système</span><b>Système d’exploitation <mark>64 bits</mark></b></div></div>' +
      '<p class="small">' + esc(t.winHowOk) + '</p></details>';
  }

  function codForm() {
    loadPlaces();
    var probs = buyer.tried ? F.orderProblems(buyerForCheck()) : [];
    function errOf(f) { for (var i = 0; i < probs.length; i++) if (probs[i][0] === f) return probs[i][1]; return null; }
    var nameErr = errOf('name') && t.errName;
    var phoneErr = errOf('phone') && (errOf('phone') === 'bad' ? t.errPhoneBad : t.errPhone);
    var total = OFFER.orderTotal(plan(), 'cod');
    var sending = order.state === 'sending';
    var winErr = errOf('win') === 'missing';
    var win = '<div class="box' + (winErr ? ' invalid' : '') + '" id="win-box"><h2>' + esc(t.winQ) + '</h2><div class="pills" role="group" aria-label="' + esc(t.winQ) + '">' +
      ['yes', 'no', 'unknown'].map(function (v, i) {
        return '<button type="button" class="pill-btn" data-act="win:' + v + '" aria-pressed="' + (buyer.win === v) + '"' + (i === 0 ? ' id="win-first"' : '') + '>' + esc(t['win_' + v]) + '</button>';
      }).join('') + '</div>' +
      (winErr ? '<p class="err">' + esc(t.errWin) + '</p>' : '') +
      (buyer.win === 'unknown' ? '<p class="small">' + esc(t.winUnknownOk) + '</p>' : '') + winHow() + '</div>';
    if (buyer.win === 'no') {
      return win + '<p class="note warn">' + ic('i-warn') + '<span>' + esc(t.winNoText) + '</span></p>' +
        '<div class="actions"><button type="button" class="btn main" data-act="tophone">' + esc(t.toPhoneOffer) + '</button></div>';
    }
    return win + '<div class="box"><h2>' + esc(t.detailsTitle) + '</h2>' +
      // A trap for robots: people never see this field (CSS .hp), robots fill it.
      '<input id="b-website" class="hp" type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">' +
      field('b-name', t.fName, '<input id="b-name" type="text" maxlength="60" autocomplete="name" enterkeyhint="next" value="' + esc(buyer.name) + '"' + bad(nameErr, 'b-name') + '>', nameErr) +
      field('b-phone', t.fPhone, '<input id="b-phone" type="tel" inputmode="tel" maxlength="20" autocomplete="tel" enterkeyhint="next" dir="ltr" placeholder="' + esc(t.fPhonePh) + '" value="' + esc(buyer.phone) + '"' + bad(phoneErr, 'b-phone') + '>', phoneErr) +
      placeFields(errOf('wilaya'), errOf('commune')) + '</div>' +
      '<details class="box tip"><summary>' + esc(t.codNextTitle) + '</summary><ol class="steps">' + t.codNext.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol></details>' +
      (probs.length ? '<p class="msg bad" role="alert">' + esc(fill(t.fixMissing, { fields: probs.map(function (p) { return t.fieldName[p[0]]; }).join(t.sep) })) + '</p>' : '') +
      '<div class="actions"><button type="button" class="btn main" id="cod-btn" data-act="cod-send"' + (sending ? ' disabled aria-busy="true"' : '') + '>' +
      esc(sending ? t.codSending : fill(t.codBtn, { total: numTxt(total) })) + '</button></div>' +
      (order.state === 'failed' ? '<p class="msg bad" role="alert">' + esc(t.codFail) + ' <a class="link" data-act="buy-wa" href="' + esc(waTo(codWaText())) + '" target="_blank" rel="noopener">' + esc(t.codFailWa) + '</a></p>' : '');
  }

  function placeFields(wErr, cErr) {
    var wMsg = wErr && t.errWilaya, cMsg = cErr && t.errCommune;
    if (placesState === 'failed') {
      return field('b-wilaya-txt', t.fWilaya, '<input id="b-wilaya-txt" type="text" maxlength="60" autocomplete="address-level1" value="' + esc(buyer.wilayaTxt) + '"' + bad(wMsg, 'b-wilaya-txt') + '>', wMsg) +
        field('b-commune-txt', t.fCommune, '<input id="b-commune-txt" type="text" maxlength="60" autocomplete="address-level2" value="' + esc(buyer.communeOther) + '"' + bad(cMsg, 'b-commune-txt') + '>', cMsg);
    }
    // The commune box shows from the start (owner 2026-11-28), waiting for the wilaya.
    var communeWait = function (msg) {
      return field('b-commune', t.fCommune, '<select id="b-commune" disabled' + bad(msg, 'b-commune') + '><option>' + esc(t.fWilayaFirst) + '</option></select>', msg);
    };
    if (placesState !== 'ok') return field('b-wilaya', t.fWilaya, '<select id="b-wilaya" disabled><option>' + esc(t.fLoading) + '</option></select>') + communeWait(null);
    var nameAt = lang === 'ar' ? 2 : 1;
    var out = field('b-wilaya', t.fWilaya, '<select id="b-wilaya" autocomplete="address-level1"' + bad(wMsg, 'b-wilaya') + '><option value="">' + esc(t.fChoose) + '</option>' +
      places.map(function (w) { return '<option value="' + w[0] + '"' + (w[0] === buyer.wilaya ? ' selected' : '') + '>' + w[0] + ' - ' + esc(w[nameAt]) + '</option>'; }).join('') + '</select>', wMsg);
    var w = wilayaOf(buyer.wilaya);
    if (w) {
      var cAt = lang === 'ar' ? 1 : 0;
      var otherBad = cMsg && buyer.commune === 'other' ? cMsg : null; // the message, or nothing
      out += field('b-commune', t.fCommune, '<select id="b-commune" autocomplete="address-level2"' + bad(cMsg && !otherBad, 'b-commune') + '><option value="">' + esc(t.fChoose) + '</option>' +
        w[3].map(function (c) { return '<option value="' + esc(c[0]) + '"' + (c[0] === buyer.commune ? ' selected' : '') + '>' + esc(c[cAt]) + '</option>'; }).join('') +
        '<option value="other"' + (buyer.commune === 'other' ? ' selected' : '') + '>' + esc(t.fOtherCommune) + '</option></select>', otherBad ? null : cMsg);
      if (buyer.commune === 'other') out += field('b-commune-txt', t.fOtherPh, '<input id="b-commune-txt" type="text" maxlength="60" value="' + esc(buyer.communeOther) + '"' + bad(otherBad, 'b-commune-txt') + '>', otherBad);
    } else {
      out += communeWait(cMsg);
    }
    return out;
  }

  // Redraw only the form (never while typing in a text box: that would lose the focus).
  function redrawForm(focusId) {
    var box = $('cod-form');
    if (!box) return;
    box.innerHTML = codForm();
    var el = focusId && $(focusId);
    if (el) { try { el.focus({ preventScroll: true }); } catch (e) { el.focus(); } }
  }

  // The same order as a WhatsApp message (when sending to our server failed).
  function codWaText() {
    return fill(t.codWaText, {
      plan: t.waPlan[plan()], total: OFFER.format(OFFER.orderTotal(plan(), 'cod')), delivery: OFFER.format(OFFER.deliveryFee),
      act: t.act[state.activity] || t.act.other, win: t['win_' + buyer.win] || t.win_unknown, name: buyer.name.trim(), phone: buyer.phone.trim(), wilaya: wilayaText(), commune: communeText()
    });
  }

  // ---- Sending a delivery order: the Doukkany server (Edge Function site-order), which adds
  // it to the Admin CRM. Same request as /start/. Only on the real site; elsewhere nothing is
  // sent: the body is kept in window.__dkOrderSent, and ?dk_order=fail shows the error. ----
  var ORDER_URL = 'https://clseghjxpmlutwrrvmrf.supabase.co/functions/v1/site-order';
  var ORDER_LIVE = location.hostname === 'yousoft.site';
  var order = { state: 'idle', phone: '', ref: '' }; // idle | sending | failed | done
  function newRequestId() {
    if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
    var b = new Uint8Array(16);
    window.crypto.getRandomValues(b);
    b[6] = (b[6] & 0x0f) | 0x40; b[8] = (b[8] & 0x3f) | 0x80;
    var h = Array.prototype.map.call(b, function (x) { return ('0' + x.toString(16)).slice(-2); }).join('');
    return h.slice(0, 8) + '-' + h.slice(8, 12) + '-' + h.slice(12, 16) + '-' + h.slice(16, 20) + '-' + h.slice(20);
  }
  function postOnce(body) {
    if (!ORDER_LIVE) {
      (window.__dkOrderSent = window.__dkOrderSent || []).push(body);
      var res = params.get('dk_order') === 'fail' ? { ok: false, error: 'network' } : { ok: true };
      return new Promise(function (done) { setTimeout(function () { done(res); }, 400); });
    }
    return fetch(ORDER_URL, { method: 'POST', headers: { 'content-type': 'text/plain;charset=UTF-8' }, body: JSON.stringify(body) })
      .then(function (r) { return r.json().then(function (j) { return { ok: r.ok && j && j.ok === true, error: j && j.error }; }, function () { return { ok: false }; }); },
        function () { return { ok: false, error: 'network' }; });
  }
  // A site-order that refuses the attribution (422 invalid_order): the same order once more
  // without it, so an order is never lost. `lead` = the server got the Lead event id.
  function postOrder(body) {
    return postOnce(body).then(function (res) {
      if (res.ok || res.error !== 'invalid_order' || !(body.event_id || body.attribution)) { res.lead = !!body.event_id; return res; }
      var plain = {};
      Object.keys(body).forEach(function (k) { if (k !== 'event_id' && k !== 'attribution') plain[k] = body[k]; });
      return postOnce(plain).then(function (res2) { res2.lead = false; return res2; });
    });
  }
  // The order must stay under the server's size limit: drop the least useful attribution first.
  function fitOrder(body) {
    function size() { var s = JSON.stringify(body); return window.TextEncoder ? new TextEncoder().encode(s).length : s.length * 3; }
    var a = body.attribution;
    if (!a || size() <= 3800) return;
    a.fbclid = null;
    if (size() <= 3800) return;
    a.first_touch = null;
    if (size() <= 3800) return;
    delete body.attribution;
  }
  function orderAttribution() {
    try {
      var a = tracking && tracking.attribution ? tracking.attribution() : null;
      if (a) a.journey = 'buy';
      return a;
    } catch (e) { return null; }
  }
  var FIELD_EL = { win: 'win-first', name: 'b-name', phone: 'b-phone', wilaya: 'b-wilaya', commune: 'b-commune' };
  function sendCodOrder() {
    if (order.state === 'sending') return; // a double tap sends once
    var probs = F.orderProblems(buyerForCheck());
    if (probs.length) {
      count('checkout_validation_failed', { pay: 'cod', field: probs[0][0], field_count: probs.length, license_type: plan() });
      buyer.tried = true;
      redrawForm();
      var f = probs[0][0];
      var el = (f === 'wilaya' && placesState === 'failed') ? $('b-wilaya-txt') :
        (f === 'commune' && (placesState === 'failed' || buyer.commune === 'other')) ? $('b-commune-txt') : $(FIELD_EL[f]);
      if (el) { el.scrollIntoView({ block: 'center' }); try { el.focus({ preventScroll: true }); } catch (e) { el.focus(); } }
      return;
    }
    var firstTry = !buyer.requestId;
    if (!buyer.requestId) {
      buyer.requestId = newRequestId();
      buyer.leadEventId = tracking && tracking.newEventId ? tracking.newEventId() : newRequestId();
      if (!/^[0-9a-f-]{36}$/.test(buyer.leadEventId)) buyer.leadEventId = newRequestId();
      saveBuyer();
    }
    var trap = $('b-website');
    var total = OFFER.orderTotal(plan(), 'cod');
    var body = {
      request_id: buyer.requestId, name: buyer.name.trim(), phone: buyer.phone.trim(),
      shop_type: TEXT.ar.act[state.activity] || TEXT.ar.act.other, // the CRM reads Arabic
      offer: plan(), devices: F.orderDevices(state.device), pay: 'cod', total_dzd: total,
      wilaya: wilayaText(), commune: communeText(), language: lang, website: trap ? trap.value : ''
    };
    if (buyer.leadEventId) body.event_id = buyer.leadEventId;
    var attr = orderAttribution();
    if (attr) body.attribution = attr;
    fitOrder(body);
    var leadId = buyer.leadEventId;
    if (firstTry) track('purchase_requested', { method: 'site_order', pay: 'cod', license_type: plan(), value: price(), currency: OFFER.currency });
    order.state = 'sending';
    redrawForm('cod-btn');
    postOrder(body).then(function (res) {
      if (!res.ok) {
        count('order_submission_failed', { pay: 'cod', license_type: plan() });
        order.state = 'failed'; if (current === 'buy') redrawForm('cod-btn'); return;
      }
      count('order_submitted', { pay: 'cod', license_type: plan() });
      // Success only once the server said ok. Only now the Meta Lead (contact_form_submitted),
      // with the event id the server got (when it got one).
      try {
        if (tracking) tracking.track('contact_form_submitted', { funnel_version: FV, journey: 'buy', pay: 'cod', method: 'site_order', license_type: plan(), value: price(), currency: OFFER.currency }, res.lead ? { eventId: leadId } : null);
      } catch (e) {}
      track('funnel_completed', { method: 'site_order', pay: 'cod', license_type: plan() });
      order.state = 'done';
      order.phone = body.phone;
      order.ref = F.orderRef(body.request_id);
      // The order is with us now: forget the buyer's details in this tab.
      buyer.name = ''; buyer.phone = ''; buyer.wilaya = 0; buyer.wilayaTxt = ''; buyer.commune = '';
      buyer.communeOther = ''; buyer.requestId = ''; buyer.leadEventId = ''; buyer.tried = false; saveBuyer();
      if (current === 'buy') render('buy');
    });
  }

  // "We got your order": the reference, what happens next, and try the app while the key comes.
  function doneScreen() {
    return head(t.codDoneT, fill(t.codDoneD, { phone: order.phone })) +
      (order.ref ? '<p class="ref center">' + esc(t.refLabel) + ' <bdi class="ltr">' + esc(order.ref) + '</bdi></p>' : '') +
      '<div class="box"><h2>' + esc(t.codNextTitle) + '</h2><ol class="steps">' + t.codNext.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol></div>' +
      '<hr><h2 style="font-size:1.15rem;margin-top:10px">' + esc(t.codWaitTry) + '</h2>' +
      getBlock() + bothPhone() + lessonsNote() +
      '<p class="center"><a class="link" data-act="help-wa" href="' + esc(waTo(fill(t.afterOrder, { ref: order.ref }))) + '" target="_blank" rel="noopener">' + esc(t.help) + '</a></p>';
  }

  // The price box (price and buy screens), 2026-11-29 review: the device icon and "PC version" /
  // "Phone version", the price big, then "you pay once" and "lifetime for one PC, no subscription".
  // The number and "DA" stay together on one line, in the reading order of the language.
  function priceBox() {
    var p = plan();
    return '<div class="price"><span class="p-ic">' + ic(p === 'phone' ? 'i-phone' : 'i-pc') + '</span>' +
      '<b class="p-name">' + esc(t.version[p]) + '</b>' +
      '<div class="amount"><span class="num ltr">' + OFFER.format(price()) + '</span><span class="cur">' + esc(t.da) + '</span></div>' +
      '<div class="once"><b>' + esc(t.payOnce) + '</b><span>' + esc(p === 'phone' ? t.oncePhone : t.once) + '</span></div></div>';
  }

  // The offer's gifts (owner, 2026-11-28). Gift 1, the companion phone app, only with the PC
  // offer: it is the phone app free with the PC licence (`pc_phone`). The phone-only offer IS the
  // app, so it gets the course alone, without a number.
  function gifts(app) {
    var list = [];
    // Owner 2026-11-29: the phone app gift has no line under it; the course says what it is for,
    // with "the program" (PC offer) or "the app" (phone offer).
    if (plan() === 'pc') list.push(['i-phone', t.giftApp, '']);
    // The number of lessons only with the PC offer: the playlist is "Doukkany on PC" (js/lessons.js).
    var course = plan() === 'pc' && LESSONS.length ? fill(t.giftCourseN, { n: LESSONS.length }) : t.giftCourse;
    list.push(['i-play-c', course, fill(t.giftD, { app: app })]);
    return list.map(function (g, i) {
      var label = list.length > 1 ? fill(t.giftN, { n: i + 1 }) : t.giftOne;
      return '<div class="gift">' + ic(g[0]) + '<div><b>' + esc(label + ' ' + g[1]) + '</b>' + (g[2] ? '<p>' + esc(g[2]) + '</p>' : '') + '</div></div>';
    }).join('');
  }

  // The download part: by the device chosen and the device the visitor is on now.
  function getBlock() {
    var kind = F.getPlan(state.device, DEVICE);
    if (kind === 'win_here') {
      resolveLatest();
      return '<div class="actions"><a class="btn main" id="win-btn" data-act="dl-win" data-kind="release_page" href="' + esc(RELEASE_PAGE) + '" target="_blank" rel="noopener">' +
        ic('i-win', 'f') + '<span class="two">' + esc(t.winHere) + '<small>' + esc(t.winHereD) + '</small></span></a></div>' +
        '<p class="small">' + esc(t.winHelp) + '</p>';
    }
    if (kind === 'win_send') {
      var link = winLink('copy');
      return '<div class="box"><h2>' + esc(t.winSendT) + '</h2><p class="sub">' + esc(t.winSendD) + '</p>' +
        '<div class="linkbox">' + esc(link) + '</div><div class="actions">' +
        '<button type="button" class="btn main" data-act="copy-pc">' + ic('i-copy') + esc(t.copy) + '</button>' +
        '<a class="btn wa" data-act="share-pc" href="' + esc(waShare(fill(t.winShareText, { url: winLink('share') }))) + '" target="_blank" rel="noopener">' + ic('i-wa', 'f') + esc(t.sendWa) + '</a>' +
        '<a class="btn soft" data-act="mail-pc" href="' + esc('mailto:?subject=' + encodeURIComponent(t.mailSubject) + '&body=' + encodeURIComponent(fill(t.mailBody, { url: winLink('email') }))) + '">' + ic('i-mail') + esc(t.sendMail) + '</a>' +
        '</div><p class="msg" id="copy-msg" role="status"></p></div>';
    }
    if (kind === 'play_here') {
      return '<div class="actions"><a class="btn main" id="play-btn" data-act="dl-play" href="' + esc(playUrl()) + '" target="_blank" rel="noopener">' +
        ic('i-play', 'f') + esc(t.playHere) + '</a></div>';
    }
    // play_ios or play_send: the link goes to an Android phone.
    var ios = kind === 'play_ios';
    return '<div class="box"><h2>' + esc(ios ? t.playIosT : t.playSendT) + '</h2>' + (ios ? '<p class="sub">' + esc(t.playIosD) + '</p>' : '') +
      '<div class="linkbox">' + esc(playUrl()) + '</div><div class="actions">' +
      '<button type="button" class="btn main" data-act="copy-play">' + ic('i-copy') + esc(t.copy) + '</button>' +
      '<a class="btn wa" data-act="share-play" href="' + esc(waShare(fill(t.playShareText, { url: playUrl() }))) + '" target="_blank" rel="noopener">' + ic('i-wa', 'f') + esc(t.sendWa) + '</a>' +
      (ios ? '' : '<a class="btn soft" id="play-btn" data-act="dl-play" href="' + esc(playUrl()) + '" target="_blank" rel="noopener">' + ic('i-play', 'f') + esc(t.openPlay) + '</a>') +
      '</div><p class="msg" id="copy-msg" role="status"></p></div>';
  }
  // "Computer and phone together": after the PC program, the phone app (free with the PC licence).
  function bothPhone() {
    if (state.device !== 'both') return '';
    return '<div class="box"><h2>' + esc(t.bothPhoneT) + '</h2><p class="sub">' + esc(t.bothPhoneD) + '</p><div class="actions">' +
      '<a class="btn soft" id="play-btn" data-act="dl-play" href="' + esc(playUrl()) + '" target="_blank" rel="noopener">' + ic('i-play', 'f') + esc(t.openPlay) + '</a></div></div>';
  }
  // Screenshots that exist, per device and page language (assets/lessons-<device>-<lang>.png).
  // Phone: Doukkany 1.8.0 (11) on the Android emulator (fr = the icons only, no words).
  // PC: the owner's screenshot of 1.8.0 in Arabic, cropped to the title and the button (no shop
  // data); no French one yet, so the French page shows the PC words only.
  var LESSON_SHOTS = { phone: { ar: 1, fr: 1 }, pc: { ar: 1 } };

  // Where the quick lessons are in the app (owner 2026-11-28): the top bar, the red YouTube
  // icon (app 1.8.0, commit ec1ccdfb: LearnCourseTopBarLink). One line per device chosen.
  function lessonsNote() {
    // Each line can have a small real screenshot of the app's top bar (assets/lessons-<dev>-<lang>.png,
    // the YouTube icon ringed in green). A device without its picture yet shows the words only.
    var lines = [];
    if (state.device !== 'phone') lines.push([t.lessonsPc, 'pc']);
    if (state.device !== 'pc') lines.push([t.lessonsPhone, 'phone']);
    return '<div class="note lessons">' + ic('i-play-c') + '<div><b>' + esc(t.lessonsTitle) + '</b>' +
      lines.map(function (l) {
        var shot = LESSON_SHOTS[l[1]][lang];
        return '<p>' + esc(l[0]) + '</p>' + (shot ? '<img class="shot shot-' + l[1] + '" src="assets/lessons-' + l[1] + '-' + lang + '.png?v=1" alt="' + esc(l[0]) + '" loading="lazy">' : '');
      }).join('') + '</div></div>';
  }
  function helpLink() {
    return '<p class="center"><a class="link" data-act="help-wa" href="' + esc(waTo(t.helpText)) + '" target="_blank" rel="noopener">' + esc(t.help) + '</a></p>';
  }

  // ---------------------------------------------------------------------------------
  // Navigation: one history entry per screen, so the phone's Back button works.
  // ---------------------------------------------------------------------------------
  var PREV = { activity: 'merchant', pains: 'activity', benefits: 'pains', device: 'benefits',
    price: 'device', trial: 'price', buy: 'price' };

  function render(step) {
    current = step;
    view.innerHTML = '<section class="step" data-step="' + step + '">' + SCREENS[step]() + '</section>';
    var total = F.BAR.length, n = F.barIndex(step);
    $('prog').hidden = false;
    $('back').hidden = step === 'merchant';
    $('back-txt').textContent = t.back;
    $('bar-fill').style.width = Math.round(n / total * 100) + '%';
    $('prog-txt').textContent = fill(t.stepOf, { n: n, t: total });
    var h = view.querySelector('h1');
    if (h) { try { h.focus({ preventScroll: true }); } catch (e) {} }
    window.scrollTo(0, 0);
    track('funnel_step_viewed', { funnel_step: step, step_number: n });
    count('step_viewed', { funnel_step: step, step_number: n });
    if (step === 'price') { track('pricing_viewed', priceParams()); count('offer_viewed', { license_type: plan() }); }
  }

  function go(step, replace) {
    step = F.allowed(step, state);
    var url = '#' + step;
    try {
      if (replace) history.replaceState({ s: step }, '', url);
      else { history.pushState({ s: step }, '', url); depth++; }
    } catch (e) {}
    render(step);
  }

  window.addEventListener('popstate', function (e) {
    if (depth > 0) depth--;
    var s = e.state && e.state.s ? e.state.s : (location.hash || '').replace(/^#/, '');
    render(F.allowed(s || 'merchant', state));
  });

  $('back').addEventListener('click', function () {
    if (depth > 0) history.back();
    else go(PREV[current] || 'merchant', true);
  });

  // ---------------------------------------------------------------------------------
  // Clicks (one handler for the whole page)
  // ---------------------------------------------------------------------------------
  function copy(text) {
    function done() { var m = $('copy-msg'); if (m) m.textContent = t.copied; }
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done, fallback);
    else fallback();
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { if (document.execCommand('copy')) done(); } catch (e) {}
      document.body.removeChild(ta);
    }
  }

  view.addEventListener('click', function (e) {
    var el = e.target.closest('[data-act]');
    if (!el) return;
    var parts = el.getAttribute('data-act').split(':'), act = parts[0], v = parts[1];
    switch (act) {
      case 'go': go(v); break;
      case 'merchant':
        state.merchant = v; save();
        count('merchant_selected', { merchant: v });
        go('activity');
        break;
      case 'activity':
        state.activity = v;
        state.pains = state.pains.filter(function (p) { return F.painsFor(v).some(function (x) { return x.id === p; }); });
        save();
        track('activity_selected', { activity: v });
        count('activity_selected', { activity: v });
        go('pains');
        break;
      case 'pain': {
        var i = state.pains.indexOf(v);
        if (i === -1) state.pains.push(v); else state.pains.splice(i, 1);
        save();
        el.setAttribute('aria-pressed', i === -1 ? 'true' : 'false');
        break;
      }
      case 'pains-next':
        state.pains.forEach(function (p) {
          track('pain_selected', { pain: p, selected: true, activity: state.activity, pain_count: state.pains.length });
          count('pain_selected', { pain: p, selected: true, activity: state.activity, pain_count: state.pains.length });
        });
        if (state.pains.length) count('challenges_selected', { pain_count: state.pains.length, activity: state.activity });
        else count('challenges_skipped', { activity: state.activity });
        go('benefits');
        break;
      case 'pains-none': state.pains = []; save(); count('challenges_skipped', { activity: state.activity }); go('benefits'); break;
      case 'device':
        state.device = v; save();
        if (order.state !== 'sending') order.state = 'idle'; // another offer = a new order
        track('device_selected', { platform: v });
        count('device_selected', { platform: v });
        go('price');
        break;
      case 'pay':
        if (buyer.pay === v) break;
        buyer.pay = v; saveBuyer();
        if (v === 'cod') track('purchase_form_started', { pay: 'cod', license_type: plan() });
        count('payment_method_selected', { pay: v === 'cod' ? 'cod' : 'prepaid', license_type: plan() });
        var y = window.scrollY;
        render('buy');
        window.scrollTo(0, y); // stay where the choice was made
        break;
      case 'cod-send': sendCodOrder(); break;
      case 'win': buyer.win = v; buyerEdited(); redrawForm(); break;
      case 'tophone': // the PC is not Windows 10+ 64-bit: the phone offer instead
        state.device = 'phone'; save(); buyer.win = ''; saveBuyer();
        count('device_selected', { platform: 'phone' });
        if (order.state !== 'sending') order.state = 'idle';
        go('price');
        break;
      case 'intent':
        track('intention_selected', { intention: v, license_type: plan() });
        count(v === 'buy' ? 'purchase_journey_selected' : 'trial_journey_selected', { journey: v, intention: v, license_type: plan() });
        go(v);
        break;
      case 'dl-win':
        track('windows_download_clicked', { platform: 'windows', link_type: el.getAttribute('data-kind') || 'release_page', app_version: el.getAttribute('data-version') || undefined, download_trigger: 'button', funnel_step: current, journey: current === 'buy' ? 'buy' : 'trial' });
        count('download_clicked', { platform: 'windows', link_type: el.getAttribute('data-kind') || 'release_page', app_version: el.getAttribute('data-version') || undefined, download_trigger: 'button', funnel_step: current, journey: current === 'buy' ? 'buy' : 'trial' });
        break;
      case 'dl-play':
        track('google_play_clicked', { platform: 'android', link_type: 'play_store', download_trigger: 'button', funnel_step: current, journey: current === 'buy' ? 'buy' : 'trial' });
        count('download_clicked', { platform: 'android', link_type: 'play_store', download_trigger: 'button', funnel_step: current, journey: current === 'buy' ? 'buy' : 'trial' });
        break;
      case 'copy-pc': copy(winLink('copy')); track('download_link_copied', { method: 'clipboard', platform: 'windows' }); count('download_link_copied', { method: 'clipboard', platform: 'windows' }); break;
      case 'copy-play': copy(playUrl()); track('download_link_copied', { method: 'clipboard', platform: 'android' }); count('download_link_copied', { method: 'clipboard', platform: 'android' }); break;
      case 'share-pc': track('download_link_shared', { method: 'whatsapp', platform: 'windows' }); count('download_link_shared', { method: 'whatsapp', platform: 'windows' }); break;
      case 'share-play': track('download_link_shared', { method: 'whatsapp', platform: 'android' }); count('download_link_shared', { method: 'whatsapp', platform: 'android' }); break;
      case 'mail-pc': track('download_email_app_opened', { method: 'mailto' }); count('download_email_app_opened', { method: 'mailto' }); break;
      case 'buy-wa':
        track('purchase_requested', { method: 'whatsapp', license_type: plan(), value: price(), currency: OFFER.currency });
        track('funnel_completed', { method: 'whatsapp_order', license_type: plan() });
        count('whatsapp_clicked', { purpose: 'order', method: 'whatsapp', link_type: 'whatsapp', pay: 'prepaid', license_type: plan() });
        break;
      case 'buy-call':
        track('whatsapp_support_clicked', { method: 'call', link_type: 'phone', purpose: 'order' });
        count('whatsapp_clicked', { purpose: 'order', method: 'call', license_type: plan() });
        break;
      case 'help-wa':
        track('whatsapp_support_clicked', { method: 'help', link_type: 'whatsapp' });
        count('whatsapp_clicked', { purpose: 'help', method: 'help', link_type: 'whatsapp', funnel_step: current });
        break;
    }
  });

  // The "how do I know my Windows?" box: the visitor's own open/close is kept across redraws.
  // The click comes before the box changes, so the new state is the opposite of the current one.
  view.addEventListener('click', function (e) {
    var s = e.target.closest && e.target.closest('#win-how > summary');
    if (s) winHowOpen = !s.parentNode.open;
  });

  // ---- The delivery form: typing never redraws (the focus stays); a list choice does ----
  var TEXT_FIELDS = { 'b-name': 'name', 'b-phone': 'phone', 'b-wilaya-txt': 'wilayaTxt', 'b-commune-txt': 'communeOther' };
  view.addEventListener('input', function (e) {
    var k = TEXT_FIELDS[e.target.id];
    if (!k) return;
    buyer[k] = String(e.target.value || '').slice(0, k === 'phone' ? 20 : 60);
    buyerEdited();
    // After a failed try, a field that is now right loses its red mark at once, in place.
    if (buyer.tried) {
      var wrap = e.target.closest('.field');
      var f = k === 'wilayaTxt' ? 'wilaya' : k === 'communeOther' ? 'commune' : k;
      var still = F.orderProblems(buyerForCheck()).some(function (p) { return p[0] === f; });
      if (wrap && !still) {
        wrap.classList.remove('invalid');
        e.target.removeAttribute('aria-invalid');
        var err = $(e.target.id + '-err');
        if (err) err.parentNode.removeChild(err);
      }
    }
  });
  view.addEventListener('change', function (e) {
    if (e.target.id === 'b-wilaya') {
      buyer.wilaya = parseInt(e.target.value, 10) || 0;
      buyer.commune = ''; buyer.communeOther = '';
      buyerEdited();
      redrawForm(buyer.wilaya ? 'b-commune' : 'b-wilaya');
    } else if (e.target.id === 'b-commune') {
      buyer.commune = String(e.target.value || '').slice(0, 60);
      buyerEdited();
      redrawForm(buyer.commune === 'other' ? 'b-commune-txt' : 'cod-btn');
    }
  });

  // ---- Language ----
  function setLang(next, first) {
    var from = lang;
    lang = next; t = TEXT[lang];
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = t.title + ' · Doukkany';
    Array.prototype.forEach.call(document.querySelectorAll('.langs button'), function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-lang') === lang ? 'true' : 'false');
    });
    if (!first) {
      try { var u = new URL(location.href); if (lang === 'ar') u.searchParams.delete('lang'); else u.searchParams.set('lang', lang); history.replaceState(history.state, '', u.toString()); } catch (e) {}
      track('language_changed', { from_language: from, to_language: lang });
      count('language_changed', { from_language: from, to_language: lang });
      render(current);
    }
  }
  Array.prototype.forEach.call(document.querySelectorAll('.langs button'), function (b) {
    b.addEventListener('click', function () { if (b.getAttribute('data-lang') !== lang) setLang(b.getAttribute('data-lang')); });
  });

  // ---- Start ----
  setLang(lang, true);
  track('sales_funnel_viewed', {});
  count('page_viewed', {});
  go((location.hash || '').replace(/^#/, '') || 'merchant', true);
})();
