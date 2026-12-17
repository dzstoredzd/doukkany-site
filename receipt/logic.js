/* /receipt/: small rules with no screen and no network, so the tests can read them
 * (tests/receipt.test.js). Old JavaScript on purpose: old Android browsers open this page. */
(function (root) {
  'use strict';

  // Longest side and JPEG quality to try, one after the other, until the picture fits.
  var TRIES = [[1600, 0.85], [1600, 0.7], [1280, 0.7], [1000, 0.6]];
  var MAX_BYTES = 1500000; // the server refuses more than 1.5 MB (a picture or a PDF)

  // "#<order id>.<token>" from the QR -> { request_id, token }, or null.
  function parseHash(hash) {
    var m = /^#?([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})\.([0-9a-f]{64})$/i.exec(String(hash || ''));
    return m ? { request_id: m[1].toLowerCase(), token: m[2].toLowerCase() } : null;
  }

  // The same reference as the app and the server show: DK- + the first 8 characters.
  function orderRef(id) { return 'DK-' + String(id).replace(/-/g, '').slice(0, 8).toUpperCase(); }

  // An Algerian mobile number as 0XXXXXXXXX, or '' (same rule as the server). Arabic and
  // Persian digits are accepted.
  function cleanPhone(v) {
    var p = String(v == null ? '' : v)
      .replace(/[٠-٩]/g, function (c) { return String(c.charCodeAt(0) - 0x0660); })
      .replace(/[۰-۹]/g, function (c) { return String(c.charCodeAt(0) - 0x06F0); })
      .replace(/[^0-9+]/g, '');
    if (p.indexOf('+213') === 0) p = '0' + p.slice(4);
    else if (p.indexOf('00213') === 0) p = '0' + p.slice(5);
    if (p.indexOf('00') === 0) p = p.slice(1); // "+213 0550..."
    return /^0[5-7][0-9]{8}$/.test(p) ? p : '';
  }

  // The size that fits in `side`, same shape, never bigger than the picture.
  function fitSize(w, h, side) {
    var k = Math.min(1, side / Math.max(w, h));
    return { w: Math.max(1, Math.round(w * k)), h: Math.max(1, Math.round(h * k)) };
  }

  function base64Bytes(b64) {
    var pad = b64.slice(-2) === '==' ? 2 : b64.slice(-1) === '=' ? 1 : 0;
    return b64.length * 3 / 4 - pad;
  }

  // Is this base64 text a PDF? Its first bytes are "%PDF-", whatever the file is called.
  function isPdf(b64) { return /^JVBERi[0-3]/.test(String(b64 || '')); }

  // 183500 -> "179 KB", with the units of the language.
  function sizeText(bytes, units) {
    return bytes >= 1048576 ? (bytes / 1048576).toFixed(1) + ' ' + units[1] : Math.max(1, Math.round(bytes / 1024)) + ' ' + units[0];
  }

  // How the phone was held (EXIF, 1 to 8) from the first bytes of a JPEG; 1 when not known.
  function jpegOrientation(bytes) {
    var n = bytes.length, p = 2, little, tiff, dir, count, i, at;
    function u16(o, le) { return o + 2 > n ? 0 : le ? bytes[o] | bytes[o + 1] << 8 : bytes[o] << 8 | bytes[o + 1]; }
    if (u16(0) !== 0xFFD8) return 1;
    while (p + 4 < n && bytes[p] === 0xFF) {
      // The EXIF part: FF E1, size, "Exif\0\0", then a small TIFF list.
      if (bytes[p + 1] === 0xE1 && u16(p + 4) === 0x4578 && u16(p + 6) === 0x6966) {
        tiff = p + 10;
        little = u16(tiff) === 0x4949;
        dir = tiff + (little ? u16(tiff + 4, true) : u16(tiff + 6));
        count = u16(dir, little);
        for (i = 0; i < count; i++) {
          at = dir + 2 + i * 12;
          if (u16(at, little) === 0x0112) {
            at = u16(at + 8, little);
            return at >= 1 && at <= 8 ? at : 1;
          }
        }
        return 1;
      }
      if (bytes[p + 1] === 0xDA) return 1; // the picture itself starts: no EXIF
      p += 2 + u16(p + 2);
    }
    return 1;
  }

  // What to tell the buyer for a server answer. `status` 0 = no answer at all.
  //   expired, badlink, closed: nothing can be sent from this link any more;
  //   picture, phone, rate, offline, server: the buyer can try again here.
  function problem(status, error) {
    if (!status) return 'offline';
    if (error === 'link_expired' || status === 410) return 'expired';
    if (error === 'not_found') return 'badlink';
    if (error === 'rate_limited' || status === 429) return 'rate';
    if (error === 'invalid_picture' || error === 'payload_too_large' || status === 413) return 'picture';
    if (error === 'invalid_order') return 'phone';
    if (error === 'not_possible' || error === 'method_off' || error === 'price_changed' || error === 'wrong_device') return 'closed';
    return 'server';
  }

  // 14000 -> "14 000" (no-break space, like the app).
  function money(n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }

  // A short mark of a picture, only to know if the buyer picked the same one again.
  function mark(text) {
    var h = 5381, i;
    for (i = 0; i < text.length; i++) h = (h * 33 ^ text.charCodeAt(i)) | 0;
    return text.length + ':' + h;
  }

  var api = { TRIES: TRIES, MAX_BYTES: MAX_BYTES, parseHash: parseHash, orderRef: orderRef, cleanPhone: cleanPhone,
    fitSize: fitSize, base64Bytes: base64Bytes, isPdf: isPdf, sizeText: sizeText, jpegOrientation: jpegOrientation, problem: problem, money: money, mark: mark };
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.DK_RECEIPT = api;
})(this);
