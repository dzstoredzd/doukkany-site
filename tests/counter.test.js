// Run: node --test tests/*.test.js
// Checks start/counter.js: the anonymous /start/ counter sends only fixed details, never
// personal text, and matches what the server (doukkany_backend site-events) accepts.
'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const C = require('../start/counter.js');

function make(extra = {}) {
  const sent = [];
  const c = C.createCounter({ on: true, internal: false, post: (url, body, leaving) => sent.push({ url, body: JSON.parse(body), leaving }),
    base: () => ({ page_language: 'ar', device: 'android', ad_source: 'facebook' }), ...extra });
  return { c, sent };
}

test('only the listed details are sent, with the visit id and the base details', () => {
  const { c, sent } = make();
  c.count('activity_selected', { activity: 'grocery', other: 'لعب 0555123456', name: 'Ali', email: 'a@b.dz' });
  c.count('pain_selected', { pain: 'credit', selected: true, step_number: undefined, intention: null });
  c.flush(true);
  assert.equal(sent.length, 1);
  assert.equal(sent[0].url, C.URL);
  assert.equal(sent[0].leaving, true);
  const b = sent[0].body;
  assert.match(b.visit_id, /^[0-9a-f-]{36}$/);
  assert.equal(b.internal, false);
  assert.deepEqual(b.events.map(e => e.event), ['activity_selected', 'pain_selected']);
  assert.deepEqual(b.events[0].details, { page_language: 'ar', device: 'android', ad_source: 'facebook', activity: 'grocery' });
  assert.deepEqual(b.events[1].details, { page_language: 'ar', device: 'android', ad_source: 'facebook', pain: 'credit', selected: true });
  assert.ok(!JSON.stringify(sent).includes('0555123456'));
  assert.ok(!JSON.stringify(sent).includes('@'));
  assert.notEqual(b.events[0].event_id, b.events[1].event_id);
});

test('off = nothing queued or sent; batches of at most 30, 20 send at once', () => {
  const off = make({ on: false });
  off.c.count('sales_funnel_started', {});
  off.c.flush(true);
  assert.equal(off.sent.length, 0);
  const { c, sent } = make();
  for (let i = 0; i < 19; i++) c.count('funnel_step_viewed', { step_number: 1 });
  assert.equal(sent.length, 0);
  c.count('funnel_step_viewed', { step_number: 1 });
  assert.equal(sent.length, 1, 'the 20th event sends the batch');
  assert.equal(sent[0].body.events.length, 20);
  assert.equal(c.pending(), 0);
});

test('a failing send never breaks the page', () => {
  const c = C.createCounter({ on: true, post: () => { throw new Error('offline'); } });
  c.count('sales_funnel_started', {});
  assert.doesNotThrow(() => c.flush(true));
});

test('campaign words from the link: kept when clean, dropped when they look personal', () => {
  assert.deepEqual(C.campaignFrom('?utm_source=facebook&utm_campaign=DK_01%20credit&utm_content=v1&utm_term=x'),
    { ad_source: 'facebook', ad_campaign: 'DK_01 credit', ad_content: 'v1' });
  assert.deepEqual(C.campaignFrom('?utm_source=a%40b.dz&utm_campaign=0555123456&utm_medium=%3Cb%3E'), {});
  assert.deepEqual(C.campaignFrom(''), {});
});

// The server lives in the app repo next to this one (my_projects/doukkany). Skipped elsewhere.
const SERVER = path.join(__dirname, '../../doukkany/doukkany_backend/supabase/functions/site-events/handler.mjs');
test('every detail the counter sends is one the server accepts (same list both sides)', { skip: !fs.existsSync(SERVER) && 'app repo not next to this one' }, () => {
  const server = fs.readFileSync(SERVER, 'utf8');
  for (const k of C.KEYS.concat(['ad_source', 'ad_medium', 'ad_campaign', 'ad_content'])) {
    assert.ok(new RegExp('\\b' + k + ':').test(server), 'server does not accept ' + k);
  }
  // Every event start/app.js sends is one the server accepts.
  const app = fs.readFileSync(path.join(__dirname, '../start/app.js'), 'utf8');
  const sentNames = new Set([...app.matchAll(/track\('([a-z_]+)'/g)].map(m => m[1]));
  for (const m of app.matchAll(/:\s*'([a-z_]+_(?:viewed|started))'/g)) sentNames.add(m[1]);
  assert.ok(sentNames.size > 15);
  for (const name of sentNames) assert.ok(server.includes(`'${name}'`), 'server does not accept event ' + name);
  // Values the page builds from its own lists: device choices (device_selected `platform`)
  // and WhatsApp buttons (`purpose`). The server drops an unknown value, so a renamed choice
  // would silently disappear from the Admin page: catch it here.
  const listOf = key => (server.match(new RegExp(key + ": oneOf\\(\\[([^\\]]*)\\]")) || [, ''])[1];
  const F = require('../start/funnel.js');
  const modes = (fs.readFileSync(path.join(__dirname, '../start/funnel.js'), 'utf8').match(/var MODES = \[([^\]]*)\]/) || [, ''])[1];
  for (const m of modes.match(/'[a-z_]+'/g) || []) assert.ok(listOf('platform').includes(m), 'server platform list misses ' + m);
  for (const m of new Set([...app.matchAll(/data-wa="([a-z_]+)"/g)].map(x => x[1]))) {
    assert.ok(listOf('purpose').includes(`'${m}'`), 'server purpose list misses ' + m);
  }
  for (const s of F.STEPS) assert.ok(listOf('funnel_step').includes(`'${s}'`), 'server funnel_step list misses ' + s);
});

// /download/ (2026-11-28) uses the same counter. Every event name and every fixed value it
// sends must be one the server keeps, or the Admin page would silently miss it.
test('/download/: every event and fixed value it sends is one the server keeps', { skip: !fs.existsSync(SERVER) && 'app repo not next to this one' }, () => {
  const server = fs.readFileSync(SERVER, 'utf8');
  const listOf = key => (server.match(new RegExp(key + ": oneOf\\(\\[([^\\]]*)\\]")) || [, ''])[1];
  const page = fs.readFileSync(path.join(__dirname, '../download/index.html'), 'utf8');
  assert.match(page, /<script src="\.\.\/start\/counter\.js\?v=\d+"><\/script>/, 'the page loads the counter');
  assert.match(page, /page: 'download'/, 'every event says its page');
  assert.ok(listOf('page').includes("'download'") && listOf('page').includes("'start'"));
  const names = new Set([...page.matchAll(/track\('([a-z_]+)'/g)].map(m => m[1]).concat(['page_viewed']));
  assert.ok(names.size >= 7);
  for (const name of names) assert.ok(server.includes(`'${name}'`), 'server does not accept event ' + name);
  for (const [key, re] of [['method', /method: '([a-z_]+)'/g], ['link_type', /link_type: '([a-z_]+)'/g],
    ['download_trigger', /(?:trackWindows|startDownload)\('([a-z_]+)'/g],['platform', /platform: '([a-z_]+)'/g]]) {
    const values = new Set([...page.matchAll(re)].map(m => m[1]));
    assert.ok(values.size > 0, 'no ' + key + ' found');
    for (const v of values) assert.ok(listOf(key).includes(`'${v}'`), `server ${key} list misses ${v}`);
  }
});

// /start/v2/ (2026-11-29) uses the same counter with page 'start_v2'. Every event name and
// every answer id it sends must be one the server keeps, or the Admin page would miss it.
test('/start/v2/: every event and answer id it sends is one the server keeps', { skip: !fs.existsSync(SERVER) && 'app repo not next to this one' }, () => {
  const server = fs.readFileSync(SERVER, 'utf8');
  const listOf = key => (server.match(new RegExp(key + ": oneOf\\(\\[([^\\]]*)\\]")) || [, ''])[1];
  const html = fs.readFileSync(path.join(__dirname, '../start/v2/index.html'), 'utf8');
  const app = fs.readFileSync(path.join(__dirname, '../start/v2/app.js'), 'utf8');
  const V2 = require('../start/v2/flow.js');
  assert.match(html, /<script src="\.\.\/counter\.js\?v=\d+"><\/script>/, 'the page loads the counter');
  assert.ok(html.indexOf('counter.js') < html.indexOf('app.js'), 'before app.js');
  assert.match(app, /var b = \{ page: 'start_v2', funnel_version: FV,/, 'every event says its page');
  assert.ok(listOf('page').includes("'start_v2'") && listOf('funnel_version').includes("'start_v2'"));
  assert.ok(C.KEYS.includes('merchant'));
  const names = new Set([...app.matchAll(/count\((?:v === 'buy' \? )?'([a-z_]+)'(?: : '([a-z_]+)')?/g)]
    .flatMap(m => [m[1], m[2]]).filter(Boolean));
  assert.ok(names.size >= 18, 'found ' + names.size);
  for (const name of names) assert.ok(server.includes(`'${name}'`), 'server does not accept event ' + name);
  for (const [key, values] of [['merchant', V2.MERCHANT], ['activity', V2.ACTIVITIES.map(a => a.id)],
    ['pain', V2.PAINS.map(p => p.id)], ['platform', V2.DEVICES.concat(['windows', 'android'])],
    ['funnel_step', V2.STEPS]]) {
    for (const v of values) assert.ok(listOf(key).includes(`'${v}'`), `server ${key} list misses ${v}`);
  }
  const countLines = app.split('\n').filter(l => /count\('/.test(l)).join('\n');
  for (const key of ['method', 'link_type', 'purpose', 'pay']) {
    const values = new Set([...countLines.matchAll(new RegExp(key + ": '([a-z_]+)'", 'g'))].map(m => m[1]));
    for (const v of values) assert.ok(listOf(key).includes(`'${v}'`), `server ${key} list misses ${v}`);
  }
  assert.ok(V2.BAR.length <= 8, 'step_number at most 8 on the server');
});

test('/start/ says its page too', () => {
  const app = fs.readFileSync(path.join(__dirname, '../start/app.js'), 'utf8');
  assert.match(app, /var b = \{ page: 'start',/);
  assert.ok(C.KEYS.includes('page'));
});
