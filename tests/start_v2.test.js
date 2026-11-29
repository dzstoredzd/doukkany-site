// Run: node --test tests/*.test.js
// Checks the rules of the simple /start/v2/ page (start/v2/flow.js) and its words (start/v2/texts.js).
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const F = require('../start/v2/flow.js');
const T = require('../start/v2/texts.js');
const OFFER = require('../js/offer.js');

test('a computer gets the "One PC" offer, a phone the "Phone only" offer', () => {
  assert.equal(F.planFor('pc'), 'pc');
  assert.equal(F.planFor('phone'), 'phone');
  assert.equal(F.planFor('both'), 'pc'); // the phone app is free with the PC
  assert.equal(F.planFor(null), null);
  assert.equal(OFFER.plans[F.planFor('pc')].price, 12000);
  assert.equal(OFFER.plans[F.planFor('phone')].price, 9000);
});

test('the download link fits the device chosen and the device the visitor is on', () => {
  assert.equal(F.getPlan('pc', 'windows'), 'win_here');
  assert.equal(F.getPlan('pc', 'android'), 'win_send');
  assert.equal(F.getPlan('pc', 'ios'), 'win_send');
  assert.equal(F.getPlan('pc', 'other'), 'win_send');
  assert.equal(F.getPlan('both', 'windows'), 'win_here');
  assert.equal(F.getPlan('both', 'android'), 'win_send');
  assert.equal(F.getPlan('phone', 'android'), 'play_here');
  assert.equal(F.getPlan('phone', 'ios'), 'play_ios');
  assert.equal(F.getPlan('phone', 'windows'), 'play_send');
});

test('benefits: one per picked problem, in the visitor\'s order; none picked = the shop type\'s best 3', () => {
  const b = F.benefits('grocery', ['profit', 'stockout']);
  assert.deepEqual(b.map(x => x.feature), ['profit', 'lowstock']);
  assert.deepEqual(b.map(x => x.pain), ['profit', 'stockout']);
  assert.deepEqual(F.benefits('grocery', ['away', 'zzz']).map(x => x.feature), ['away']);
  assert.deepEqual(F.benefits('grocery', []).map(x => x.feature), ['expiry', 'lowstock', 'barcode']);
  assert.deepEqual(F.benefits('nope', []).map(x => x.feature), ['barcode', 'credit', 'stock']);
});

test('"organise my shop" is a wish, not a problem: it adds the shop type\'s best 3 not shown yet', () => {
  assert.equal(F.PAINS.find(p => p.id === 'organize').fix, null);
  assert.deepEqual(F.benefits('grocery', ['organize']).map(x => x.feature), ['expiry', 'lowstock', 'barcode']);
  assert.deepEqual(F.benefits('grocery', ['organize']).map(x => x.pain), [null, null, null]);
  assert.deepEqual(F.benefits('grocery', ['stockout', 'organize']).map(x => x.feature), ['lowstock', 'expiry', 'barcode', 'credit']);
  // Everything picked: the 6 fixes, then the one grocery feature not shown yet; never twice.
  const all = F.benefits('grocery', F.PAINS.map(p => p.id)).map(x => x.feature);
  assert.deepEqual(all, ['profit', 'lowstock', 'credit', 'barcode', 'topprofit', 'away', 'expiry']);
  assert.equal(new Set(all).size, all.length);
  // Never the same thing twice: the low stock alert already says "stock", "away" already
  // shows the cash drawer (same words, same picture).
  assert.deepEqual(F.benefits('clothes', ['stockout', 'organize']).map(x => x.feature), ['lowstock', 'profit', 'barcode', 'discount']);
  assert.deepEqual(F.benefits('bakery', ['away', 'organize']).map(x => x.feature), ['away', 'expiry', 'credit', 'profit']);
});

test('the problems in the merchant\'s words (2026-11-29 review); "away" never promises remote watching', () => {
  assert.deepEqual(F.painsFor().map(p => p.id), ['profit', 'stockout', 'credit', 'slow', 'topprofit', 'away', 'organize']);
  assert.equal(F.PAINS.find(p => p.id === 'stockout').fix, 'lowstock');
  assert.equal(F.PAINS.find(p => p.id === 'topprofit').fix, 'topprofit');
  assert.equal(F.PAINS.find(p => p.id === 'away').fix, 'away');
  // The old id is gone: an old saved answer is dropped, not shown as a blank row.
  assert.deepEqual(F.clean({ pains: ['bestsellers', 'credit'] }).pains, ['credit']);
  for (const l of ['ar', 'fr']) {
    const away = (T[l].feat.away.join(' ') + ' ' + T[l].pain.away).toLowerCase();
    ['بعيد', 'من دارك', 'distance', 'de chez vous'].forEach(w => assert.ok(!away.includes(w), l + ' away: ' + w));
  }
});

test('benefits show only real app screens, and each one exists in both languages', () => {
  const fs = require('node:fs'), path = require('node:path');
  Object.keys(F.SHOTS).forEach(f => {
    for (const l of ['ar', 'fr']) {
      const file = path.join(__dirname, '../start/v2/assets/feat-' + F.SHOTS[f] + '-' + l + '.webp');
      assert.ok(fs.existsSync(file), 'missing ' + file);
      assert.ok(fs.statSync(file).size < 45000, 'too heavy for a phone: ' + file);
    }
  });
  assert.equal(F.shotFor('topprofit'), null); // no real screen of that report yet: words only
  assert.equal(F.shotFor('nope'), null);
});

test('a screen without its answers falls back to the right question', () => {
  const s = F.clean({});
  assert.equal(F.allowed('price', s), 'merchant');
  assert.equal(F.allowed('junk', s), 'merchant');
  // The old "not a merchant" screen is gone: an old #not link opens page one.
  assert.equal(F.allowed('not', F.clean({ merchant: 'yes' })), 'merchant');
  ['yes', 'soon', 'explore'].forEach(m => assert.equal(F.allowed('activity', F.clean({ merchant: m })), 'activity'));
  assert.equal(F.allowed('activity', F.clean({ merchant: 'no' })), 'merchant');
  assert.equal(F.allowed('trial', F.clean({ merchant: 'yes', activity: 'grocery' })), 'device');
  assert.equal(F.allowed('trial', F.clean({ merchant: 'yes', activity: 'grocery', device: 'pc' })), 'trial');
});

test('saved answers keep only known ids', () => {
  const s = F.clean({ merchant: 'x', activity: 'grocery', pains: ['credit', 'credit', 'zzz'], device: 'mac', lessons: 'yes', name: 'Ali' });
  assert.deepEqual(s, { merchant: null, activity: 'grocery', pains: ['credit'], device: null });
  assert.equal(F.clean({ device: 'both' }).device, 'both');
});

test('7 places on the progress bar; the removed questions are gone', () => {
  assert.equal(F.BAR.length, 7);
  assert.equal(F.barIndex('merchant'), 1);
  assert.equal(F.barIndex('benefits'), 4);
  assert.equal(F.barIndex('device'), 5);
  assert.equal(F.barIndex('price'), 6);
  ['want', 'ask', 'lessons'].forEach(s => assert.equal(F.STEPS.indexOf(s), -1));
  assert.equal(F.allowed('lessons', F.clean({ merchant: 'yes', activity: 'grocery', device: 'pc' })), 'merchant');
  assert.equal(F.barIndex('trial'), F.BAR.length);
  assert.equal(F.barIndex('buy'), F.BAR.length);
});

test('Arabic and French have the same words, and every shop type, problem and benefit has a text', () => {
  const keys = o => Object.keys(o).sort();
  assert.deepEqual(keys(T.ar), keys(T.fr));
  for (const l of ['ar', 'fr']) {
    F.ACTIVITIES.forEach(a => assert.ok(T[l].act[a.id], l + ' act ' + a.id));
    F.PAINS.forEach(p => assert.ok(T[l].pain[p.id], l + ' pain ' + p.id));
    F.ACTIVITIES.forEach(a => a.features.forEach(f => assert.ok(T[l].feat[f], l + ' feat ' + f)));
    F.PAINS.forEach(p => assert.ok(p.fix === null || T[l].feat[p.fix], l + ' fix ' + p.fix));
    assert.equal(T[l].buySteps.length, 3);
    // The WhatsApp order must say the PC offer includes the phone app (licence kind pc_phone).
    assert.ok(T[l].waPlan.phone && /الهاتف|téléphone/.test(T[l].waPlan.pc), l + ' waPlan');
    assert.ok(T[l].giftN.includes('{n}') && T[l].giftOne && T[l].giftApp && T[l].giftCourse, l + ' gifts');
    assert.ok(T[l].giftCourseN.includes('{n}'), l + ' course count');
    F.MERCHANT.forEach(m => assert.ok(T[l]['merchant' + m[0].toUpperCase() + m.slice(1)], l + ' merchant ' + m));
  }
});

test('buying: the PC offer = delivery or WhatsApp; the phone offer = WhatsApp only', () => {
  assert.deepEqual(F.payWays('pc', OFFER.usbPlans), ['cod', 'wa']);
  assert.deepEqual(F.payWays('phone', OFFER.usbPlans), ['wa']);
  // Delivery total = what the site-order server expects (licence + USB key delivery).
  assert.equal(OFFER.orderTotal('pc', 'cod'), 13500);
  assert.equal(F.orderDevices('pc'), 'pc');
  assert.equal(F.orderDevices('both'), 'both');
});

test('delivery form: Windows answer, name, an Algerian mobile number, wilaya and commune (same rules as /start/)', () => {
  const ok = { win: 'yes', name: 'Ali Ben', phone: '0661 23 45 67', wilaya: '16 - الجزائر (Alger)', commune: 'باب الوادي' };
  assert.deepEqual(F.orderProblems(ok), []);
  assert.deepEqual(F.orderProblems({}).map(p => p[0]), ['win', 'name', 'phone', 'wilaya', 'commune']);
  // "Don't know" may go on (checked on the call); "No" blocks: the USB key would not install.
  assert.deepEqual(F.orderProblems({ ...ok, win: 'unknown' }), []);
  assert.deepEqual(F.orderProblems({ ...ok, win: 'no' }), [['win', 'bad']]);
  assert.deepEqual(F.orderProblems({ ...ok, win: '' }), [['win', 'missing']]);
  assert.deepEqual(F.orderProblems({ ...ok, phone: '0461234567' }), [['phone', 'bad']]);
  assert.deepEqual(F.orderProblems({ ...ok, phone: '' }), [['phone', 'missing']]);
  assert.deepEqual(F.orderProblems({ ...ok, name: 'Al' }), [['name', 'missing']]);
  ['+213661234567', '00213 5 12 34 56 78', '07.71.23.45.67'].forEach(p => assert.ok(F.phoneOk(p), p));
  assert.equal(F.orderRef('a1b2c3d4-0000-4000-8000-000000000000'), 'DK-A1B2C3D4');
  assert.equal(F.orderRef('nope'), '');
});

test('buy words exist in both languages', () => {
  for (const l of ['ar', 'fr']) {
    ['payQ', 'payCodT', 'payWaT', 'codBtn', 'codDoneT', 'codWaText', 'afterOrder', 'errWilaya', 'errCommune'].forEach(k => assert.ok(T[l][k], l + ' ' + k));
    assert.ok(T[l].codBtn.includes('{total}') && T[l].payCodNote.includes('{delivery}'), l + ' prices');
    ['name', 'phone', 'wilaya', 'commune'].forEach(k => assert.ok(T[l].fieldName[k], l + ' field ' + k));
  }
});

test('price screen (2026-11-29 review): what the offer gives, "you pay once", try first then buy', () => {
  for (const l of ['ar', 'fr']) {
    ['priceTop', 'priceQ', 'payOnce', 'once', 'oncePhone', 'tryBtn', 'tryNote', 'buyBtn'].forEach(k => assert.ok(T[l][k], l + ' ' + k));
    assert.ok(T[l].version.pc && T[l].version.phone, l + ' version');
    assert.equal(T[l].includes.length, 4);
    // The app prints a receipt (ticket), never a formal invoice: never promise "invoices".
    assert.ok(!/فاتور|factur/i.test(T[l].includes.join(' ')), l + ' no invoices');
    assert.equal(T[l].buyOrTry, undefined);
  }
});

test('trust bar and Windows check: only true facts, no made-up reviews', () => {
  for (const l of ['ar', 'fr']) {
    assert.deepEqual(Object.keys(T[l].trust).sort(), ['dz', 'help', 'offline']);
    assert.equal(T[l].winHow.length, 3);
    ['winHowT', 'winHowEx', 'winHowOk', 'payWaNote'].forEach(k => assert.ok(T[l][k], l + ' ' + k));
    assert.ok(T[l].winHowOk.includes('64'), l + ' 64-bit');
  }
});

test('the robot trap never makes the right-to-left page wider (phones would zoom out)', () => {
  const html = require('node:fs').readFileSync(require('node:path').join(__dirname, '../start/v2/index.html'), 'utf8');
  const rule = (html.match(/\.hp \{[^}]*\}/) || [''])[0];
  assert.ok(rule.includes('clip'), 'hp hidden with clip');
  assert.ok(!/(left|right)\s*:\s*-\d/.test(rule), 'no big negative left/right: ' + rule);
});
