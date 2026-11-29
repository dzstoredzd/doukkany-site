/* Doukkany /start/v2/: a very simple question page (owner, 2026-11-28).
 * The rules only, no screen code. Used by start/v2/index.html and tests/start_v2.test.js (node).
 *
 * The screens, in order (7 places on the progress bar, owner 2026-11-28):
 *   merchant  Are you a shop owner? yes / opening a shop soon / just looking (all go on)
 *   activity  What kind of shop? (8 picture tiles)
 *   pains     Do you have these problems in your shop? (several, or none; or "organise my shop")
 *   benefits  How Doukkany helps: one benefit per problem picked, with a real app screen when
 *             there is one (none picked: the shop type's best 3)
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

  // Problems: the owner's list (2026-11-28 picture), in the merchant's own words (2026-11-29
  // review: "words the merchant sees himself in"). Same ids as /start/ where the meaning is the
  // same. `fix`: the real Doukkany feature that answers it.
  //   stockout    "I only notice when the stock is gone": the low stock alert.
  //   topprofit   "I don't know which product makes me the most money": the "Most profitable
  //               products" report (was 'bestsellers' = most sold; the meaning changed, so the id did).
  //   away        "I don't know what was sold while I was away": every sale is kept with its time,
  //               and the drawer check at night. Doukkany has no remote view today (the tunnel is
  //               not live): never promise watching the shop from far away here.
  //   organize    "I want to organise my shop and work like a pro": a wish, not a problem, so no
  //               fix of its own: it adds the shop type's best features (see benefits()).
  var PAINS = [
    { id: 'profit',    fix: 'profit' },
    { id: 'stockout',  fix: 'lowstock' },
    { id: 'credit',    fix: 'credit' },
    { id: 'slow',      fix: 'barcode' },
    { id: 'topprofit', fix: 'topprofit' },
    { id: 'away',      fix: 'away' },
    { id: 'organize',  fix: null }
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
  // repeats). No problem picked, or "organize" picked: the shop type's best `max` features
  // (default 3) are added, skipping the ones already shown.
  // Returns [{ feature, pain }] (pain = the problem it answers, or null).
  // COVERS: a feature that already says what another one says (same words, same picture), so
  // the other is never added after it: low stock alert ⊃ stock, "while away" ⊃ cash drawer.
  var COVERS = { lowstock: ['stock'], away: ['cash'] };
  function benefits(activityId, pains, max) {
    var out = [], seen = {}, wantsMore = false;
    (pains || []).forEach(function (pid) {
      var p = PAINS.filter(function (x) { return x.id === pid; })[0];
      if (!p) return;
      if (!p.fix) { wantsMore = true; return; }
      if (!seen[p.fix]) {
        seen[p.fix] = 1;
        (COVERS[p.fix] || []).forEach(function (c) { seen[c] = 1; });
        out.push({ feature: p.fix, pain: p.id });
      }
    });
    if (out.length && !wantsMore) return out;
    var a = activity(activityId) || activity('other');
    a.features.filter(function (f) { return !seen[f]; }).slice(0, max || 3)
      .forEach(function (f) { out.push({ feature: f, pain: null }); });
    return out;
  }

  // Real Doukkany screens for the benefits (assets/feat-<shot>-<lang>.webp, cropped from the Play
  // pictures of the demo shop, phone_v3). A feature without a real screen shows its words only:
  // never a drawn or made-up screen.
  var SHOTS = { profit: 'profit', stock: 'stock', lowstock: 'stock', credit: 'credit', cash: 'cash', away: 'cash', barcode: 'sell' };
  function shotFor(feature) { return SHOTS[feature] || null; }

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
    activity: activity, painsFor: painsFor, benefits: benefits, SHOTS: SHOTS, shotFor: shotFor, planFor: planFor, getPlan: getPlan,
    allowed: allowed, barIndex: barIndex, clean: clean,
    payWays: payWays, phoneOk: phoneOk, orderProblems: orderProblems, orderRef: orderRef, orderDevices: orderDevices
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = FLOW;
  else root.DK_V2 = FLOW;
})(this);
