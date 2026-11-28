/* Doukkany /start/v2/: a very simple question page (owner, 2026-11-28).
 * The rules only, no screen code. Used by start/v2/index.html and tests/start_v2.test.js (node).
 *
 * The screens, in order (7 places on the progress bar, owner 2026-11-28):
 *   merchant  Are you a shop owner? yes / opening a shop soon / just looking (all go on)
 *   activity  What kind of shop? (8 picture tiles)
 *   pains     Do you have these problems in your shop? (several, or none)
 *   benefits  How Doukkany helps: one benefit per problem picked (none: the shop type's best 3)
 *   device    Which device: computer, phone or tablet, or both together?
 *   price     The price, the free video course, then "try 14 days" or "buy now"
 *   trial     Download link (by the device chosen and the device the visitor is on)
 *   buy       WhatsApp / call to buy + the same download link
 * Removed by the owner (2026-11-28): "do you want a program?", "do you want to see the
 * benefits?" and "do you need quick lessons?" (the lessons are now a free gift of the offer).
 * Prices come from ../../js/offer.js only.
 */
(function (root) {
  'use strict';

  // Shop types: same ids as /start/ (start/funnel.js), so reports can be compared. The owner's
  // 8 types and order (2026-11-28 picture); a shop not listed picks "other". `emoji`: the tile's
  // picture. `features`: the real Doukkany features that help this shop most, best first.
  var ACTIVITIES = [
    { id: 'grocery',   emoji: '🛒',       features: ['expiry', 'lowstock', 'barcode', 'credit', 'profit'] }, // shopping cart
    { id: 'clothes',   emoji: '👕',       features: ['stock', 'profit', 'barcode', 'discount'] },             // t-shirt
    { id: 'phones',    emoji: '📱',       features: ['barcode', 'stock', 'profit', 'repairs'] },              // mobile phone
    { id: 'cosmetics', emoji: '💄',       features: ['expiry', 'lowstock', 'loyalty', 'barcode'] },           // lipstick
    { id: 'autoparts', emoji: '🔧',       features: ['search', 'barcode', 'stock', 'credit'] },               // wrench
    { id: 'bakery',    emoji: '🥖',       features: ['cash', 'expiry', 'credit', 'profit'] },                 // baguette
    { id: 'services',  emoji: '🛠️', features: ['repairs', 'credit', 'cash', 'profit'] },                // hammer and wrench
    { id: 'other',     emoji: '🏪',       features: ['barcode', 'credit', 'stock', 'profit'] }                // convenience store
  ];

  // Problems: the owner's 6 (2026-11-28 picture), same ids as /start/ where the meaning is the
  // same. `fix`: the real Doukkany feature that answers it. "away" (watching the shop while away)
  // has no remote view in Doukkany today (the tunnel is not live), so it shows the cash drawer
  // check, which is real; never promise watching from far away here.
  var PAINS = [
    { id: 'profit',      fix: 'profit' },
    { id: 'stockout',    fix: 'stock' },
    { id: 'credit',      fix: 'credit' },
    { id: 'slow',        fix: 'barcode' },
    { id: 'bestsellers', fix: 'bestsellers' },
    { id: 'away',        fix: 'cash' }
  ];

  // First answer: has a shop, opening one soon, or just looking at the program.
  var MERCHANT = ['yes', 'soon', 'explore'];

  var STEPS = ['merchant', 'activity', 'pains', 'benefits', 'device', 'price', 'trial', 'buy'];
  // The places on the progress bar (trial and buy are both the last one).
  var BAR = ['merchant', 'activity', 'pains', 'benefits', 'device', 'price', 'end'];

  function activity(id) {
    for (var i = 0; i < ACTIVITIES.length; i++) if (ACTIVITIES[i].id === id) return ACTIVITIES[i];
    return null;
  }

  function painsFor() { return PAINS.slice(); }

  // The benefits to show: what fixes each problem the visitor picked (in their order, no
  // repeats). No problem picked: the shop type's best `max` features (default 3).
  // Returns [{ feature, pain }] (pain = the problem it answers, or null).
  function benefits(activityId, pains, max) {
    var out = [], seen = {};
    (pains || []).forEach(function (pid) {
      var p = PAINS.filter(function (x) { return x.id === pid; })[0];
      if (p && !seen[p.fix]) { seen[p.fix] = 1; out.push({ feature: p.fix, pain: p.id }); }
    });
    if (out.length) return out;
    var a = activity(activityId) || activity('other');
    return a.features.slice(0, max || 3).map(function (f) { return { feature: f, pain: null }; });
  }

  // Offer for the device chosen: a computer, or a computer and a phone = "One PC" (the phone
  // app is free with it, linked to the PC); a phone = "Phone only".
  var DEVICES = ['pc', 'phone', 'both'];
  function planFor(choice) { return choice === 'pc' || choice === 'both' ? 'pc' : choice === 'phone' ? 'phone' : null; }

  // How to get the app, from the device chosen and the device the visitor is on now:
  //   win_here   on a Windows PC, wants the PC program: download the installer here
  //   win_send   on a phone (or a Mac…), wants the PC program: send the link to the PC
  //   play_here  on an Android phone, wants the phone app: Google Play here
  //   play_ios   on an iPhone: the app is for Android only
  //   play_send  on a PC, wants the phone app: open the Play link on the phone
  function getPlan(choice, device) {
    if (choice === 'pc' || choice === 'both') return device === 'windows' ? 'win_here' : 'win_send';
    if (device === 'android') return 'play_here';
    if (device === 'ios') return 'play_ios';
    return 'play_send';
  }

  // Can this screen be shown with these answers? (a reload or a shared #link must never show
  // an empty screen). Returns the screen to show.
  function allowed(step, s) {
    if (STEPS.indexOf(step) === -1) return 'merchant';
    var need = {
      activity: !!s.merchant, pains: !!s.activity, benefits: !!s.activity, device: !!s.activity,
      price: !!s.device, trial: !!s.device, buy: !!s.device
    };
    if (step === 'merchant' || need[step]) return step;
    if (s.device) return 'price';
    if (s.activity) return 'device';
    return s.merchant ? 'activity' : 'merchant';
  }

  // Place on the progress bar (1-based) for a screen.
  function barIndex(step) {
    if (step === 'trial' || step === 'buy') step = 'end';
    var i = BAR.indexOf(step);
    return i === -1 ? 1 : i + 1;
  }

  // Answers kept in this tab: only fixed ids, nothing typed.
  function clean(s) {
    s = s && typeof s === 'object' ? s : {};
    var out = { merchant: MERCHANT.indexOf(s.merchant) !== -1 ? s.merchant : null };
    out.activity = activity(s.activity) ? s.activity : null;
    out.pains = Array.isArray(s.pains) ? s.pains.filter(function (p, i, a) {
      return PAINS.some(function (x) { return x.id === p; }) && a.indexOf(p) === i;
    }) : [];
    out.device = DEVICES.indexOf(s.device) !== -1 ? s.device : null;
    return out;
  }

  // ---- Buying (owner, 2026-11-28: "delivery or WhatsApp, like in /start") ----
  // How a shop can buy an offer. Delivery = the Doukkany USB key sent home, paid when it arrives
  // (the site-order server, PC offers only: OFFER.usbPlans). WhatsApp = pay first (BaridiMob /
  // CCP), the code comes on WhatsApp. The phone offer is bought on WhatsApp only.
  function payWays(planId, usbPlans) {
    return (usbPlans || []).indexOf(planId) !== -1 ? ['cod', 'wa'] : ['wa'];
  }

  // The delivery form check: same rules as /start/ (start/funnel.js checkoutProblems).
  // b: { win, name, phone, wilaya (text), commune (text) }. Each item: [field, 'missing' | 'bad'].
  // win: the PC must be Windows 10+ 64-bit; "don't know" may go on (we check on the call), "no"
  // blocks the order (the USB key would not install).
  function phoneOk(p) { return /^(?:\+213|00213|0)[5-7]\d{8}$/.test(String(p || '').replace(/[\s.\-()]/g, '')); }
  function orderProblems(b) {
    b = b || {};
    var out = [];
    if (b.win !== 'yes' && b.win !== 'unknown') out.push(['win', b.win === 'no' ? 'bad' : 'missing']);
    if (String(b.name || '').trim().length < 3) out.push(['name', 'missing']);
    if (!phoneOk(b.phone)) out.push(['phone', String(b.phone || '').trim() ? 'bad' : 'missing']);
    if (!String(b.wilaya || '').trim()) out.push(['wilaya', 'missing']);
    if (!String(b.commune || '').trim()) out.push(['commune', 'missing']);
    return out;
  }

  // The order reference the buyer sees: 'DK-' + the first 8 of the request id (same as /start/).
  function orderRef(requestId) {
    return typeof requestId === 'string' && /^[0-9a-f]{8}-/i.test(requestId) ? 'DK-' + requestId.slice(0, 8).toUpperCase() : '';
  }

  // The site-order "devices" value for the device chosen (the server knows pc, both, two).
  function orderDevices(device) { return device === 'both' ? 'both' : 'pc'; }

  var FLOW = {
    ACTIVITIES: ACTIVITIES, PAINS: PAINS, MERCHANT: MERCHANT, DEVICES: DEVICES, STEPS: STEPS, BAR: BAR,
    activity: activity, painsFor: painsFor, benefits: benefits, planFor: planFor, getPlan: getPlan,
    allowed: allowed, barIndex: barIndex, clean: clean,
    payWays: payWays, phoneOk: phoneOk, orderProblems: orderProblems, orderRef: orderRef, orderDevices: orderDevices
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = FLOW;
  else root.DK_V2 = FLOW;
})(this);
