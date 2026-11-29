// Run: node --test tests/*.test.js
// Checks the /start/ → /start/v2/ or /download/ split (start/split.js).
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const S = require('../start/split.js');

test('new visitors: half to /start/v2/, half to /download/', () => {
  assert.equal(S.SHARE, 0.5);
  assert.equal(S.decide({ search: '', random: 0 }), 'v2');
  assert.equal(S.decide({ search: '', random: 0.49 }), 'v2');
  assert.equal(S.decide({ search: '', random: 0.5 }), 'download');
  assert.equal(S.decide({ search: '', random: 0.99 }), 'download');
  // A trial link is moved like any other visit.
  assert.equal(S.decide({ search: '?lang=ar&intent=trial', random: 0.1 }), 'v2');
});

test('the saved pick wins; the old "stay" pick now goes to v2', () => {
  assert.equal(S.decide({ search: '', saved: 'download', random: 0.1 }), 'download');
  assert.equal(S.decide({ search: '', saved: 'v2', random: 0.9 }), 'v2');
  assert.equal(S.decide({ search: '', saved: 'start', random: 0.9 }), 'v2');
  assert.equal(S.decide({ search: '', saved: 'junk', random: 0.9 }), 'download');
});

test('never moved: saved answers, forced version, buy links, split=0', () => {
  assert.equal(S.decide({ search: '', hasAnswers: true, saved: 'download', random: 0.9 }), 'start');
  assert.equal(S.decide({ search: '?fv=v1', random: 0.1 }), 'start');
  assert.equal(S.decide({ search: '?intent=buy', saved: 'download', random: 0.1 }), 'start');
  assert.equal(S.decide({ search: '?split=0', saved: 'download', random: 0.1 }), 'start');
});

test('real answers: intent, shop type, devices or problems; not an empty or broken record', () => {
  assert.equal(S.realAnswers(null), false);
  assert.equal(S.realAnswers('not json'), false);
  assert.equal(S.realAnswers('{"v":1,"intent":null,"activity":null,"pains":[],"mode":null}'), false);
  assert.equal(S.realAnswers('{"intent":"buy"}'), true);
  assert.equal(S.realAnswers('{"activity":"grocery"}'), true);
  assert.equal(S.realAnswers('{"mode":"phone"}'), true);
  assert.equal(S.realAnswers('{"pains":["debts"]}'), true);
});

test('the target address keeps the ad words and adds the mark', () => {
  const href = 'https://yousoft.site/doukkany-site/start/?utm_source=facebook&fbclid=Iw1&lang=fr&split=1#x';
  const d = new URL(S.target(href, 'download'));
  assert.equal(d.pathname, '/doukkany-site/download/');
  assert.equal(d.searchParams.get('utm_source'), 'facebook');
  assert.equal(d.searchParams.get('fbclid'), 'Iw1');
  assert.equal(d.searchParams.get('lang'), 'fr');
  assert.equal(d.searchParams.get('ab'), 'start_split');
  assert.equal(d.searchParams.get('split'), null);
  assert.equal(d.hash, '');
  const v = new URL(S.target(href, 'v2'));
  assert.equal(v.pathname, '/doukkany-site/start/v2/');
  assert.equal(v.searchParams.get('lang'), 'fr');
  assert.equal(v.searchParams.get('ab'), 'start_split');
  assert.equal(new URL(S.target('https://yousoft.site/doukkany-site/start/index.html', 'v2')).pathname, '/doukkany-site/start/v2/');
  assert.equal(new URL(S.target('https://yousoft.site/doukkany-site/start/index.html', 'download')).pathname, '/doukkany-site/download/');
});

function fakeWindow(search, stored) {
  const data = Object.assign({}, stored);
  const win = {
    replaced: null,
    location: {
      search, href: 'https://yousoft.site/doukkany-site/start/' + search,
      replace(u) { win.replaced = u; }
    },
    localStorage: { getItem: (k) => (k in data ? data[k] : null), setItem: (k, v) => { data[k] = String(v); } },
    data
  };
  return win;
}

test('run() redirects and keeps the pick on the device', () => {
  const orig = Math.random;
  try {
    Math.random = () => 0.2;
    const w = fakeWindow('?utm_source=fb', {});
    assert.equal(S.run(w), 'v2');
    assert.match(w.replaced, /\/doukkany-site\/start\/v2\/\?utm_source=fb&ab=start_split$/);
    assert.equal(w.data[S.KEY], 'v2');

    Math.random = () => 0.8;
    const w2 = fakeWindow('', {});
    assert.equal(S.run(w2), 'download');
    assert.match(w2.replaced, /\/doukkany-site\/download\/\?ab=start_split$/);
    assert.equal(w2.data[S.KEY], 'download');

    // Old "stay" pick from 2026-11-28 → v2, saved.
    const w3 = fakeWindow('', { [S.KEY]: 'start' });
    assert.equal(S.run(w3), 'v2');
    assert.equal(w3.data[S.KEY], 'v2');

    // A buy link stays on /start/ and does not change the saved pick.
    const w4 = fakeWindow('?intent=buy', { [S.KEY]: 'download' });
    assert.equal(S.run(w4), 'start');
    assert.equal(w4.replaced, null);
    assert.equal(w4.data[S.KEY], 'download');

    // ?split=0 stays for this visit only.
    const w5 = fakeWindow('?split=0', { [S.KEY]: 'download' });
    assert.equal(S.run(w5), 'start');
    assert.equal(w5.replaced, null);
    assert.equal(w5.data[S.KEY], 'download');

    // Real answers saved on /start/ → stays, nothing saved.
    const w6 = fakeWindow('', { 'dk-start-v1': '{"v":1,"intent":"trial","pains":[]}' });
    assert.equal(S.run(w6), 'start');
    assert.equal(w6.replaced, null);
    assert.equal(w6.data[S.KEY], undefined);

    // An empty record (the visitor only opened /start/ once) does not keep them there.
    const w7 = fakeWindow('', { [S.KEY]: 'start', 'dk-start-v1': '{"v":1,"fv":"v2","intent":null,"activity":null,"pains":[],"mode":null}' });
    assert.equal(S.run(w7), 'v2');
    assert.match(w7.replaced, /\/start\/v2\//);
  } finally {
    Math.random = orig;
  }
});

test('run() works when the browser blocks storage', () => {
  const w = fakeWindow('', {});
  Object.defineProperty(w, 'localStorage', { get() { throw new Error('blocked'); } });
  assert.ok(['v2', 'download'].includes(S.run(w)));
  assert.ok(w.replaced);
});
