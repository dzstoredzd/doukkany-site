// Run: node --test tests/*.test.js
// Checks /receipt/ (the phone page that sends the proof of payment for the Windows app): its
// small rules (receipt/logic.js), its words (receipt/texts.js), its files, and what the legal
// pages say about receipt pictures.
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const L = require('../receipt/logic.js');
const TEXT = require('../receipt/texts.js');
const read = f => fs.readFileSync(path.join(__dirname, '..', f), 'utf8');

const ID = '3f2a9c1e-5b7d-4e21-9a10-0c6b1f2d3e4f';
const TOKEN = 'ab'.repeat(32);

test('the link from the QR: #<order id>.<token>, anything else is refused', () => {
  assert.deepEqual(L.parseHash('#' + ID + '.' + TOKEN), { request_id: ID, token: TOKEN });
  assert.deepEqual(L.parseHash('#' + (ID + '.' + TOKEN).toUpperCase()), { request_id: ID, token: TOKEN });
  for (const bad of ['', '#', '#' + ID, '#' + ID + '.' + TOKEN.slice(1), '#' + ID + '.' + TOKEN + '0', '#' + ID + '-' + TOKEN, '#x.' + TOKEN, null, undefined]) {
    assert.equal(L.parseHash(bad), null, String(bad));
  }
  assert.equal(L.orderRef(ID), 'DK-3F2A9C1E');
});

test('phone number: an Algerian mobile, sent as 0XXXXXXXXX', () => {
  for (const ok of ['0550123456', '0550 12 34 56', '05.50.12.34.56', '+213550123456', '00213 550 12 34 56', '+213 0550 12 34 56', '٠٥٥٠١٢٣٤٥٦', '۰۵۵۰۱۲۳۴۵۶']) {
    assert.equal(L.cleanPhone(ok), '0550123456', ok);
  }
  for (const bad of ['', null, '021123456', '0450123456', '055012345', '05501234567', 'abc']) assert.equal(L.cleanPhone(bad), '', String(bad));
});

test('picture size: longest side 1600, same shape, never made bigger', () => {
  assert.equal(L.TRIES[0][0], 1600);
  assert.ok(L.TRIES.every((t, i) => !i || t[0] < L.TRIES[i - 1][0] || t[1] < L.TRIES[i - 1][1]), 'each try is smaller');
  assert.equal(L.MAX_BYTES, 1500000);
  assert.deepEqual(L.fitSize(4000, 3000, 1600), { w: 1600, h: 1200 });
  assert.deepEqual(L.fitSize(3000, 4000, 1600), { w: 1200, h: 1600 });
  assert.deepEqual(L.fitSize(720, 1600, 1600), { w: 720, h: 1600 });
  assert.deepEqual(L.fitSize(9000, 2, 1600), { w: 1600, h: 1 });
  for (const n of [1, 2, 3, 4, 5]) assert.equal(L.base64Bytes(Buffer.alloc(n).toString('base64')), n);
});

test('a PDF receipt: known by its first bytes, its size in the language', () => {
  const b64 = text => Buffer.from(text).toString('base64');
  for (const ok of ['%PDF-1.4 x', '%PDF-2.0', '%PDF-']) assert.equal(L.isPdf(b64(ok)), true, ok);
  for (const bad of ['%PDF', '%PDFx', ' %PDF-1.4', '<html>', '']) assert.equal(L.isPdf(b64(bad)), false, bad);
  assert.equal(L.isPdf(null), false);
  assert.equal(L.sizeText(10, TEXT.en.units), '1 KB');
  assert.equal(L.sizeText(183500, TEXT.fr.units), '179 Ko');
  assert.equal(L.sizeText(1500000, TEXT.ar.units), '1.4 MB');
  // The words for a PDF are there, and the button starts hidden: only a BaridiMob link shows it.
  for (const l of ['ar', 'fr', 'en']) for (const w of [TEXT[l].pickPdf, TEXT[l].pdfOk, TEXT[l].err.pdfBig, TEXT[l].err.pdfBad, TEXT[l].lead.baridimob]) assert.match(w, /PDF/);
  for (const l of ['ar', 'fr', 'en']) assert.doesNotMatch(TEXT[l].lead.ccp, /PDF/);
  assert.match(read('receipt/index.html'), /<div id="p-pdf" hidden><input [^>]*accept="application\/pdf"/);
  assert.match(read('receipt/app.js'), /\$\('p-pdf'\)\.hidden = order\.method !== 'baridimob'/);
});

// The first bytes of a photo: JFIF part, then EXIF with one line (orientation), both byte orders.
function jpegHead(orientation, little) {
  const u16 = v => little ? [v & 255, v >> 8] : [v >> 8, v & 255];
  const tiff = [...(little ? [0x49, 0x49] : [0x4D, 0x4D]), ...u16(42), ...(little ? [8, 0, 0, 0] : [0, 0, 0, 8]),
    ...u16(1), ...u16(0x0112), ...u16(3), ...(little ? [1, 0, 0, 0] : [0, 0, 0, 1]), ...u16(orientation), 0, 0, 0, 0, 0, 0];
  const size = 2 + 6 + tiff.length;
  return new Uint8Array([0xFF, 0xD8, 0xFF, 0xE0, 0, 4, 1, 1, 0xFF, 0xE1, size >> 8, size & 255, 0x45, 0x78, 0x69, 0x66, 0, 0, ...tiff, 0xFF, 0xDA, 0, 2]);
}
test('old browsers: the way the phone was held is read from the photo', () => {
  for (let o = 1; o <= 8; o++) {
    assert.equal(L.jpegOrientation(jpegHead(o, true)), o, 'little ' + o);
    assert.equal(L.jpegOrientation(jpegHead(o, false)), o, 'big ' + o);
  }
  assert.equal(L.jpegOrientation(jpegHead(99, true)), 1);
  assert.equal(L.jpegOrientation(new Uint8Array([0x89, 0x50, 0x4E, 0x47])), 1, 'PNG');
  assert.equal(L.jpegOrientation(new Uint8Array([0xFF, 0xD8, 0xFF, 0xDA, 0, 2])), 1, 'no EXIF');
  assert.equal(L.jpegOrientation(new Uint8Array([])), 1);
  // A cut file never loops or throws.
  const whole = jpegHead(6, true);
  for (let n = 0; n < whole.length; n++) assert.ok([1, 6].includes(L.jpegOrientation(whole.slice(0, n))), 'cut at ' + n);
});

test('every server answer has its own message in the three languages', () => {
  const cases = { link_expired: [410, 'expired'], not_found: [404, 'badlink'], rate_limited: [429, 'rate'], invalid_picture: [422, 'picture'],
    payload_too_large: [413, 'picture'], invalid_order: [422, 'phone'], not_possible: [409, 'closed'], method_off: [409, 'closed'],
    price_changed: [409, 'closed'], wrong_device: [409, 'closed'], server_unavailable: [503, 'server'], invalid_json: [400, 'server'], method_not_allowed: [405, 'server'] };
  for (const [error, [status, key]] of Object.entries(cases)) {
    assert.equal(L.problem(status, error), key, error);
    for (const l of ['ar', 'fr', 'en']) assert.ok(TEXT[l].err[key] || TEXT[l].stop[key], l + ' ' + key);
  }
  assert.equal(L.problem(0, undefined), 'offline');
  // No readable answer: the status alone is enough.
  assert.equal(L.problem(429), 'rate');
  assert.equal(L.problem(413), 'picture');
  assert.equal(L.problem(410), 'expired');
  assert.equal(L.problem(500), 'server');
});

test('the same picture gives the same mark, another picture another one', () => {
  assert.equal(L.mark('aaaa'), L.mark('aaaa'));
  assert.notEqual(L.mark('aaaa'), L.mark('aaab'));
  assert.equal(L.money(9000), '9 000');
  assert.equal(L.money(12000), '12 000');
});

function keys(o, at = '') {
  return Object.keys(o).flatMap(k => typeof o[k] === 'object' ? keys(o[k], at + k + '.') : [at + k]).sort();
}
test('the three languages have the same words, none empty, no "{" left without its value', () => {
  assert.deepEqual(Object.keys(TEXT), ['ar', 'fr', 'en']);
  for (const l of ['fr', 'en']) assert.deepEqual(keys(TEXT[l]), keys(TEXT.ar), l);
  for (const l of ['ar', 'fr', 'en']) {
    const all = JSON.stringify(TEXT[l]);
    assert.ok(!/""/.test(all), l + ' empty text');
    assert.deepEqual(all.match(/\{\w+\}/g), ['{ref}'], l);
  }
  // Every word the page asks for exists.
  for (const m of read('receipt/index.html').matchAll(/data-t="(\w+)"/g)) assert.equal(typeof TEXT.ar[m[1]], 'string', m[1]);
});

test('the page: hidden from search, no tracking, no key, the secret stays after #', () => {
  const html = read('receipt/index.html').replace(/<!--[\s\S]*?-->/g, ''), app = read('receipt/app.js').replace(/\/\*[\s\S]*?\*\//g, '');
  assert.match(html, /<meta name="robots" content="noindex, nofollow">/);
  assert.match(html, /<meta name="referrer" content="no-referrer">/);
  assert.deepEqual([...html.matchAll(/<script[^>]*src="([^"?]+)/g)].map(m => m[1]), ['logic.js', 'texts.js', 'app.js']);
  assert.ok(!/tracking|counter\.js|gtm|fbq|dataLayer/i.test(html + app));
  assert.ok(!/apikey|sb_secret|service_role|eyJ/i.test(html + app));
  assert.ok(app.includes("'https://clseghjxpmlutwrrvmrf.supabase.co/functions/v1/licence-orders'"));
  assert.ok(app.includes("location.hostname === 'yousoft.site'"), 'a copy on a computer never calls the live server');
  // Never in a web address: only the WhatsApp text, with the public order number.
  assert.ok(!/replaceState|pushState/.test(app));
  assert.match(html, /capture="environment"/);
});

test('old Android browsers: no new JavaScript, no CSS variables, no flex gap', () => {
  for (const f of ['receipt/logic.js', 'receipt/texts.js', 'receipt/app.js']) {
    const code = read(f).replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/ .*$/gm, '');
    assert.ok(!/=>|`|\b(let|const|class|async|await)\s|\?\.|\?\?|\bfetch\(|\.closest\(|\.append\(/.test(code), f);
  }
  const css = read('receipt/receipt.css').replace(/\/\*[\s\S]*?\*\//g, '');
  assert.ok(!/var\(|[{;\s]gap\s*:|-inline|inset/.test(css));
});

test('legal pages say it in the three languages: receipt pictures, 90 days, no "no payment in the app"', () => {
  const part = (html, l) => html.slice(html.indexOf('id="' + l + '"'), html.indexOf('</section>', html.indexOf('id="' + l + '"')));
  const day = { ar: '21 ديسمبر 2026', fr: '21 décembre 2026', en: 'December 21, 2026' };
  const proof = { ar: 'إثبات الدفع', fr: 'reçu', en: 'receipt' };
  const privacy = read('privacy.html'), terms = read('terms.html'), del = read('delete-data.html');
  for (const l of ['ar', 'fr', 'en']) {
    const p = part(privacy, l);
    assert.ok(p.includes(day[l]) && part(terms, l).includes(day[l]), l + ' date');
    assert.ok(p.includes('id="app-orders-' + l + '"') && p.includes('href="#app-orders-' + l + '"'), l + ' link');
    assert.ok(p.includes('/receipt/') && p.includes('Telegram') && p.includes('BaridiMob'), l + ' privacy');
    for (const page of [p, part(del, l)]) assert.ok(page.includes(proof[l]) && page.includes('90') && page.includes('DK-'), l + ' kept 90 days');
    assert.ok(part(terms, l).includes('BaridiMob'), l + ' terms');
    // The app's terms box (kTermsVersion = this date) covers Microsoft Clarity (2026-12-21).
    assert.ok(p.includes('id="clarity-' + l + '"') && p.includes('https://privacy.microsoft.com/privacystatement'), l + ' Clarity');
    assert.ok(part(terms, l).includes('privacy.html#clarity-' + l), l + ' Clarity in the terms');
    // A BaridiMob receipt may be a PDF (2026-12-16): every page that names the pictures names it.
    for (const page of [p, part(terms, l), part(del, l)]) assert.ok(page.includes('PDF'), l + ' PDF');
    assert.ok(p.includes({ ar: 'ملف PDF فيُرسل كما هو', fr: 'Un PDF est envoyé tel quel', en: 'A PDF is sent as it is' }[l]), l + ' PDF as it is');
    // The server deletes on ordinary traffic, so no page promises an exact day (2026-12-16).
    const about = { ar: 'نحو ', fr: 'environ ', en: 'about ' }[l], days = { ar: ' يومًا', fr: ' jours', en: ' days' }[l];
    for (const [page, numbers] of [[p, [90, 14, 180, 30]], [part(del, l), [90, 14, 30]]]) {
      for (const n of numbers) assert.ok(page.includes(about + n + days), `${l}: ${about}${n}${days}`);
    }
    assert.ok(!/Les photos de reçus sont de toute façon|Receipt pictures are deleted anyway|إثبات الدفع تُحذف في كل الأحوال/.test(part(del, l)), l + ' no absolute promise');
  }
  assert.ok(!/no payment inside the app|Aucun paiement dans l'application|لا يوجد دفع داخل التطبيق/.test(terms));
  assert.ok(!/only to scan barcodes|seulement pour lire les codes-barres|لقراءة الباركود فقط/.test(privacy));
});
