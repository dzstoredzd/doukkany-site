/* /receipt/: the phone page behind the QR of the Windows app ("Pay now", Doukkany
 * docs/ai/PAY_NOW_PLAN.md section 5). The buyer types his phone number, picks or takes a picture
 * of the proof of payment (for BaridiMob also the PDF receipt of its app), and sends it to the Doukkany server (Edge Function licence-orders,
 * operations link_info and link_receipt).
 *
 * - The order id and the secret token are only after the # of the address: the browser never
 *   sends that part to the website host. They leave this page only to our server, in the body.
 * - No tracking, no counter, and no key here (like the other pages: the server asks for none).
 * - The picture is drawn again in the browser: smaller, turned the right way, and without the
 *   hidden details of the photo (place, phone model). A PDF is sent as it is.
 * - Old JavaScript on purpose: old Android browsers open this page. */
(function () {
  'use strict';
  var L = window.DK_RECEIPT, TEXT = window.DK_RECEIPT_TEXT;
  var API = 'https://clseghjxpmlutwrrvmrf.supabase.co/functions/v1/licence-orders';
  var LIVE = location.hostname === 'yousoft.site'; // anywhere else nothing is sent (see post)
  var WA_NUMBER = '213775452101'; // same as the app, /start/ and /download/
  var KEEP = 'dk-receipt'; // this tab only: the camera can close the page on a small phone

  var link = L.parseHash(location.hash);
  var order = null;     // the link_info answer
  var screen = 'load';  // load | form | done | stop
  var stopKey = '';     // which text of `stop` is shown
  var picture = '';     // base64 JPEG (or PDF) ready to send
  var pdf = null;       // { name, size } when `picture` is a PDF
  var preparing = false, sending = false;
  var formError = '';   // a key of `err`
  var phoneTried = false, picMissing = false;
  var pickNumber = 0;   // only the last picked file counts
  var lang = pickLang(), t = TEXT[lang];

  function $(id) { return document.getElementById(id); }
  function each(selector, fn) { Array.prototype.forEach.call(document.querySelectorAll(selector), fn); }

  // ---- What this tab remembers: phone number, receipt id, mark of the picture ----
  var kept = (function () {
    var k = null;
    try { k = JSON.parse(sessionStorage.getItem(KEEP) || 'null'); } catch (e) {}
    if (!k || !link || k.order !== link.request_id) k = {};
    return { order: link ? link.request_id : '', phone: typeof k.phone === 'string' ? k.phone.slice(0, 24) : '',
      id: typeof k.id === 'string' && /^[0-9a-f-]{36}$/.test(k.id) ? k.id : '', mark: String(k.mark || ''), sent: k.sent === true };
  })();
  function keep() { try { sessionStorage.setItem(KEEP, JSON.stringify(kept)); } catch (e) {} }

  function newId() {
    var b = new Uint8Array(16);
    window.crypto.getRandomValues(b);
    b[6] = (b[6] & 0x0f) | 0x40; b[8] = (b[8] & 0x3f) | 0x80;
    var h = Array.prototype.map.call(b, function (x) { return ('0' + x.toString(16)).slice(-2); }).join('');
    return h.slice(0, 8) + '-' + h.slice(8, 12) + '-' + h.slice(12, 16) + '-' + h.slice(16, 20) + '-' + h.slice(20);
  }

  // ---- Language: the one asked in the address, the one chosen before, the browser's, Arabic ----
  function pickLang() {
    var asked = (/[?&]lang=(ar|fr|en)\b/.exec(location.search) || [])[1], i, two;
    if (asked) return asked;
    try { asked = localStorage.getItem('doukkany-lang'); } catch (e) {}
    if (asked === 'ar' || asked === 'fr' || asked === 'en') return asked;
    var list = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ''];
    for (i = 0; i < list.length; i++) {
      two = String(list[i]).slice(0, 2).toLowerCase();
      if (two === 'ar' || two === 'fr' || two === 'en') return two;
    }
    return 'ar';
  }

  // ---- The server ----
  // text/plain like the other pages of the site: the browser needs no extra question first.
  function post(body, seconds, done) {
    if (!LIVE) { // a copy of the site on a computer: show the page, send nothing
      setTimeout(function () {
        done(200, body.operation === 'link_info'
          ? { ok: true, ref: L.orderRef(body.request_id), method: 'baridimob', kind: 'pc_phone', licence_dzd: 9000, state: 'draft' }
          : { ok: true, ref: L.orderRef(body.request_id) });
      }, 400);
      return;
    }
    var x = new XMLHttpRequest(), over = false;
    function end() {
      if (over) return;
      over = true;
      var answer = null;
      try { answer = JSON.parse(x.responseText); } catch (e) {}
      done(x.status, answer && typeof answer === 'object' ? answer : {});
    }
    x.open('POST', API, true);
    x.timeout = seconds * 1000;
    x.setRequestHeader('Content-Type', 'text/plain;charset=UTF-8');
    x.onload = x.onerror = x.onabort = x.ontimeout = end;
    x.send(JSON.stringify(body));
  }

  // Asks the server about the order. `another` = the buyer wants to add one more picture.
  function start(another) {
    if (!link) { stop('badlink'); return; }
    order = null;
    show('load');
    post({ operation: 'link_info', request_id: link.request_id, token: link.token }, 25, function (status, a) {
      if (a.ok === true && status === 200) {
        order = a;
        // Refused: even the same picture must count as a new one now (money that came late).
        if (a.state === 'not_found') { kept.id = ''; kept.mark = ''; kept.sent = false; keep(); }
        if (a.state === 'draft' || a.state === 'not_found') show('form');
        else if (a.state === 'to_check') show(another ? 'form' : 'done');
        else stop(a.state === 'received' || a.state === 'cancelled' ? a.state : 'closed');
        return;
      }
      var p = L.problem(status, a.error);
      // The link is over, but this tab knows that its picture arrived.
      if (kept.sent && !another && (p === 'expired' || p === 'badlink')) { show('done'); return; }
      stop(p === 'picture' || p === 'phone' ? 'badlink' : p);
    });
  }

  function send() {
    if (sending || preparing) return; // a double tap sends once
    var phone = L.cleanPhone($('phone').value);
    phoneTried = true;
    picMissing = !picture;
    formError = '';
    render();
    if (!phone) { $('phone').focus(); return; }
    if (!picture) { $('picks').scrollIntoView(); return; }
    // The same picture keeps the same id, so sending again never makes a second one.
    var m = L.mark(picture);
    if (!kept.id || kept.mark !== m) { kept.id = newId(); kept.mark = m; }
    kept.phone = phone;
    keep();
    sending = true;
    render();
    post({ operation: 'link_receipt', request_id: link.request_id, token: link.token, phone: phone,
      receipt_id: kept.id, picture: picture }, 120, function (status, a) {
      sending = false;
      if (a.ok === true && status === 200) {
        kept.sent = true;
        keep();
        clearPicture();
        phoneTried = false;
        show('done');
        return;
      }
      var p = L.problem(status, a.error);
      if (p === 'picture' && pdf) p = 'pdfBad';
      if (t.err[p]) { formError = p; render(); $('send').scrollIntoView(false); } else stop(p);
    });
  }

  // ---- The picture ----
  function clearPicture() {
    pickNumber++;
    picture = '';
    pdf = null;
    preparing = false;
    $('pic').removeAttribute('src');
  }

  function picked(input) {
    var file = input.files && input.files[0];
    if (!file) return; // the buyer came back without a picture: keep the one we have
    clearPicture();
    var mine = pickNumber;
    preparing = true; picMissing = false; formError = '';
    render();
    function ready(b64, error) {
      if (mine !== pickNumber) return;
      input.value = ''; // the same file can be picked again
      preparing = false;
      if (!b64) formError = error || 'picture';
      else {
        picture = b64;
        if (input.id === 'f-pdf') pdf = { name: file.name || 'PDF', size: file.size };
        else $('pic').src = 'data:image/jpeg;base64,' + b64;
      }
      render();
    }
    if (input.id === 'f-pdf') readPdf(file, ready); else shrink(file, ready);
  }

  // done(base64), or done('', key of `err`). The file itself says if it is a PDF: old phones often
  // give no type.
  function readPdf(file, done) {
    if (file.size > L.MAX_BYTES) { done('', 'pdfBig'); return; }
    var r = new FileReader();
    r.onerror = function () { done('', 'pdfBad'); };
    r.onload = function () {
      var b64 = String(r.result).split(',')[1] || '';
      if (L.isPdf(b64)) done(b64); else done('', 'pdfBad');
    };
    r.readAsDataURL(file);
  }

  // New browsers turn a photo the right way by themselves; old ones need our help.
  function browserTurns() {
    try { return window.getComputedStyle(document.documentElement).imageOrientation === 'from-image'; } catch (e) { return false; }
  }

  // done(base64 JPEG), or done('') when the file is not a picture this phone can read.
  function shrink(file, done) {
    var url = URL.createObjectURL(file), img = new Image();
    function finish(b64) { URL.revokeObjectURL(url); done(b64); }
    img.onerror = function () { finish(''); };
    img.onload = function () {
      if (browserTurns()) { finish(toJpeg(img, 1)); return; }
      var r = new FileReader();
      r.onload = function () { finish(toJpeg(img, L.jpegOrientation(new Uint8Array(r.result)))); };
      r.onerror = function () { finish(toJpeg(img, 1)); };
      r.readAsArrayBuffer(file.slice(0, 262144));
    };
    img.src = url;
  }

  function toJpeg(img, turn) {
    var w = img.naturalWidth, h = img.naturalHeight, i, s, c, g, data;
    if (!w || !h) return '';
    for (i = 0; i < L.TRIES.length; i++) {
      s = L.fitSize(w, h, L.TRIES[i][0]);
      c = document.createElement('canvas');
      try {
        c.width = turn > 4 ? s.h : s.w;
        c.height = turn > 4 ? s.w : s.h;
        g = c.getContext('2d');
        g.fillStyle = '#fff'; // a see-through PNG would turn black
        g.fillRect(0, 0, c.width, c.height);
        g.imageSmoothingQuality = 'high';
        if (turn === 2) g.transform(-1, 0, 0, 1, s.w, 0);
        else if (turn === 3) g.transform(-1, 0, 0, -1, s.w, s.h);
        else if (turn === 4) g.transform(1, 0, 0, -1, 0, s.h);
        else if (turn === 5) g.transform(0, 1, 1, 0, 0, 0);
        else if (turn === 6) g.transform(0, 1, -1, 0, s.h, 0);
        else if (turn === 7) g.transform(0, -1, -1, 0, s.h, s.w);
        else if (turn === 8) g.transform(0, -1, 1, 0, 0, s.w);
        g.drawImage(img, 0, 0, s.w, s.h);
        data = c.toDataURL('image/jpeg', L.TRIES[i][1]);
      } catch (e) { data = ''; }
      c.width = c.height = 0; // gives the memory back at once
      if (data.indexOf('data:image/jpeg;base64,') !== 0) continue; // too big for this phone: try smaller
      data = data.slice(23);
      if (L.base64Bytes(data) <= L.MAX_BYTES) return data;
    }
    return '';
  }

  // ---- Screens ----
  function show(name) {
    var changed = screen !== name;
    screen = name;
    render();
    if (!changed || name === 'load') return;
    window.scrollTo(0, 0);
    var h = document.querySelector('#s-' + name + ' h1');
    if (h) h.focus(); // screen readers say the new title
  }
  function stop(key) { stopKey = key; show('stop'); }

  function say(id, text) { $(id).hidden = !text; $(id).textContent = text || ''; }

  function render() {
    t = TEXT[lang];
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = t.pageTitle;
    each('.langs button', function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === lang)); });
    each('[data-t]', function (el) { el.textContent = t[el.getAttribute('data-t')]; });
    each('.o-ref', function (el) { el.textContent = link ? (order && order.ref) || L.orderRef(link.request_id) : ''; });
    $('privacy').href = '../privacy.html#' + lang;
    ['load', 'form', 'done', 'stop'].forEach(function (s) { $('s-' + s).hidden = s !== screen; });

    if (screen === 'form') drawForm();
    if (screen === 'done') $('another').hidden = !order; // the link is over: nothing more to send
    if (screen === 'stop') {
      $('stop-t').textContent = t.stop[stopKey][0];
      $('stop-d').textContent = t.stop[stopKey][1];
      $('stop-ic').hidden = stopKey === 'received';
      $('retry').hidden = !(stopKey === 'rate' || stopKey === 'offline' || stopKey === 'server');
      $('wa').hidden = stopKey === 'received';
      $('wa').href = 'https://wa.me/' + WA_NUMBER + '?text=' +
        encodeURIComponent(link ? t.waText.replace('{ref}', L.orderRef(link.request_id)) : t.waTextNoRef);
    }
  }

  function drawForm() {
    var ccp = order.method === 'ccp', value = $('phone').value;
    $('lead').textContent = t.lead[ccp ? 'ccp' : 'baridimob'];
    $('again').hidden = order.state !== 'not_found';
    $('o-kind').textContent = t.kind[order.kind] || 'Doukkany';
    $('o-method').textContent = t.method[order.method] || '';
    $('o-num').textContent = L.money(order.licence_dzd);
    $('o-cur').textContent = t.currency;
    // The usual way first: a screenshot for BaridiMob, the camera for a post office receipt.
    var first = $(ccp ? 'p-cam' : 'p-file');
    if ($('picks').firstElementChild !== first) $('picks').insertBefore(first, $('picks').firstElementChild);
    $('p-pdf').hidden = order.method !== 'baridimob'; // the post office gives no PDF

    var phoneText = !phoneTried || L.cleanPhone(value) ? '' : value.replace(/\s/g, '') ? t.phoneBad : t.phoneMissing;
    say('phone-err', phoneText);
    $('phone').setAttribute('aria-invalid', String(!!phoneText));
    $('phone').disabled = sending;
    $('f-file').disabled = $('f-cam').disabled = $('f-pdf').disabled = sending;
    $('picks').className = sending ? 'busy' : '';
    $('pic-box').hidden = !picture;
    $('pic').alt = t.picAlt;
    $('pic').hidden = !!pdf;
    $('pdf').hidden = !pdf;
    $('pdf-name').textContent = pdf ? pdf.name : '';
    $('pdf-size').textContent = pdf ? L.sizeText(pdf.size, t.units) : '';
    $('pic-ok').textContent = pdf ? t.pdfOk : t.picOk;
    say('pic-err', picMissing && !picture ? t.picMissing : '');
    say('send-err', formError ? t.err[formError] : '');
    $('send').disabled = sending || preparing;
    $('send').textContent = preparing ? t.picPreparing : sending ? t.sending : t.send;
    $('sending').textContent = sending ? t.sendingHint : '';
  }

  // ---- Buttons ----
  each('.langs button', function (b) {
    b.addEventListener('click', function () {
      lang = b.getAttribute('data-lang');
      try { localStorage.setItem('doukkany-lang', lang); } catch (e) {}
      render();
    });
  });
  $('phone').value = kept.phone;
  $('phone').addEventListener('input', function () { kept.phone = this.value.slice(0, 24); keep(); if (phoneTried) drawForm(); });
  $('f-file').addEventListener('change', function () { picked(this); });
  $('f-cam').addEventListener('change', function () { picked(this); });
  $('f-pdf').addEventListener('change', function () { picked(this); });
  $('s-form').addEventListener('submit', function (e) { e.preventDefault(); send(); });
  // Asks the server again first: the order may have moved since.
  $('another').addEventListener('click', function () { start(true); });
  $('retry').addEventListener('click', function () { start(false); });
  // A new QR opened in the same tab changes only the part after #.
  window.addEventListener('hashchange', function () { location.reload(); });

  render();
  start(false);
})();
