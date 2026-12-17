// Run: node --test tests/*.test.js
// Checks the website's prices and "which offer fits" rules (js/offer.js).
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const OFFER = require('../js/offer.js');

function summary(r) {
  return r.ok ? r.type + '=' + r.total : 'no:' + r.reason;
}

test('three offers only, the owner offer of 2026-11-26', () => {
  const p = OFFER.plans;
  assert.deepEqual(Object.keys(p).sort(), ['pc', 'phone', 'shop']);
  assert.deepEqual(OFFER.listOrder, ['phone', 'pc', 'shop']);
  assert.equal(p.phone.price, 9000);
  assert.equal(p.pc.price, 12000);
  assert.equal(p.shop.price, 14000);
  assert.equal(OFFER.trialDays, 14);
  assert.equal(OFFER.currency, 'DZD');
});

test('what each offer covers: the phone is free with a PC offer', () => {
  const p = OFFER.plans;
  assert.deepEqual([p.phone.pcs, p.phone.phones], [0, 1]);
  assert.deepEqual([p.pc.pcs, p.pc.phones], [1, 1]);
  assert.deepEqual([p.shop.pcs, p.shop.phones], [2, 1]);
});

test('the offer for each device choice', () => {
  assert.equal(summary(OFFER.recommend(0, 1)), 'phone=9000');
  assert.equal(summary(OFFER.recommend(1, 0)), 'pc=12000');
  assert.equal(summary(OFFER.recommend(1, 1)), 'pc=12000', 'PC + phone costs the same as PC: the phone is free');
  assert.equal(summary(OFFER.recommend(2, 0)), 'shop=14000');
  assert.equal(summary(OFFER.recommend(2, 1)), 'shop=14000');
  assert.deepEqual(OFFER.recommend(1, 1).includes, { pcs: 1, phones: 1 });
  assert.deepEqual(OFFER.recommend(2, 1).includes, { pcs: 2, phones: 1 });
});

test('more than the shop pack, or phones without a PC: talk to us, never priced', () => {
  assert.equal(summary(OFFER.recommend(3, 1)), 'no:custom');
  assert.equal(summary(OFFER.recommend(1, 2)), 'no:custom');
  assert.equal(summary(OFFER.recommend(2, 2)), 'no:custom');
  assert.equal(summary(OFFER.recommend(0, 2)), 'no:custom');
  assert.equal(summary(OFFER.recommend(0, 0)), 'no:none');
  assert.equal(summary(OFFER.recommend(-3, 'x')), 'no:none');
});

test('an offer always covers the devices asked for', () => {
  for (let pcs = 0; pcs <= 4; pcs++) {
    for (let phones = 0; phones <= 4; phones++) {
      const r = OFFER.recommend(pcs, phones);
      if (!r.ok) continue;
      assert.ok(r.includes.pcs >= pcs && r.includes.phones >= phones, `${pcs}/${phones}`);
      assert.equal(r.total, OFFER.plans[r.type].price);
    }
  }
});

test('buying a PC offer: + 1 500 DA home delivery of the USB key at delivery, no discount (owner 2026-11-27)', () => {
  assert.equal(OFFER.deliveryFee, 1500);
  assert.equal(OFFER.prepaidDiscount, undefined, 'no discount any more');
  assert.equal(OFFER.orderTotal('pc', 'prepaid'), 12000, 'paying first: the code on WhatsApp, nothing sent home');
  assert.equal(OFFER.orderTotal('pc', 'cod'), 13500);
  assert.equal(OFFER.orderTotal('shop', 'prepaid'), 14000);
  assert.equal(OFFER.orderTotal('shop', 'cod'), 15500);
  assert.equal(OFFER.orderTotal('shop', ''), 14000, 'no payment chosen yet: the licence price');
  assert.equal(OFFER.orderTotal('phone', 'prepaid'), 9000, 'the phone offer has no USB key');
  assert.equal(OFFER.orderTotal('phone', 'cod'), 9000);
  assert.equal(OFFER.deliveryFor('pc', 'cod'), 1500);
  assert.equal(OFFER.deliveryFor('pc', 'prepaid'), 0);
  assert.equal(OFFER.orderTotal('nope', 'cod'), 0);
});

test('end-of-year phone offer 2026: 5 000 DA until 31 Dec, normal prices untouched (owner 2026-12-02)', () => {
  const p = OFFER.promos.phone2026;
  assert.equal(p.price, 5000);
  assert.equal(p.delivery, 600, 'home delivery paid by the buyer (owner 2026-12-16)');
  assert.equal(p.was, OFFER.plans.phone.price, 'the crossed price is the normal phone price');
  assert.equal(p.plan, 'phone');
  assert.equal(p.code, OFFER.plans.phone.code, 'same licence code kind as the normal phone offer');
  assert.equal(OFFER.plans.phone.price, 9000, 'the normal phone price does not change');
  assert.ok(OFFER.promoLive('phone2026', new Date('2026-12-02T12:00:00+01:00')));
  assert.ok(OFFER.promoLive('phone2026', new Date('2026-12-31T23:59:59+01:00')), 'last second of 31 Dec, Algeria time');
  assert.equal(OFFER.promoLive('phone2026', new Date('2027-01-01T00:00:00+01:00')), null);
  assert.equal(OFFER.promoLive('phone2026', new Date('2026-12-31T23:30:00Z')), null, '23:30 UTC is already 1 Jan in Algeria');
  assert.equal(OFFER.promoLive('nope', new Date()), null);
});

test('format writes thousands with a no-break space', () => {
  assert.equal(OFFER.format(14000), '14 000');
  assert.equal(OFFER.format(9000), '9 000');
  assert.equal(OFFER.format(500), '500');
  assert.equal(OFFER.format(123456), '123 456');
});

test('the phone offer page: the new price file is asked by a new address, and the privacy page names it', () => {
  const fs = require('node:fs'), path = require('node:path');
  const read = f => fs.readFileSync(path.join(__dirname, '..', f), 'utf8');
  // ?v=6 is live with free delivery: a kept copy would send the old total (2026-12-16).
  const version = Number(/js\/offer\.js\?v=(\d+)/.exec(read('phone-offer-2026/index.html'))[1]);
  assert.ok(version >= 7, 'raise ?v= whenever js/offer.js changes');
  const privacy = read('privacy.html');
  for (const [l, offer] of [['ar', 'رخصة الهاتف'], ['fr', 'licence téléphone'], ['en', 'phone licence']]) {
    const item = id => privacy.slice(privacy.indexOf(`id="${id}-${l}"`)).split('</li>')[0];
    assert.ok(item('phone-offer-orders').includes('/phone-offer-2026/') && item('phone-offer-orders').includes('Telegram'), l);
    assert.ok(item('meta-server').includes(offer), l + ' Meta Lead');
  }
});
