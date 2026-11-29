/* Doukkany /start/: send new visitors to /start/v2/ or /download/, half each.
 * Owner, 2026-11-29: "redirect half of visitors of /start to /start/v2" and "the other half to
 * /download as it is now". (Before, 2026-11-28: half to /download/, half stayed on /start/.)
 * Loaded in the <head> of start/index.html, before anything is drawn, so the visitor never
 * sees /start/ flash. Used by tests/split.test.js (node) too.
 *
 * Rules:
 * - The pick is kept on this device (localStorage 'dk-start-split': 'v2' or 'download'), so
 *   the same visitor always lands on the same page. No storage = a new pick each visit.
 * - A device that got 'download' on 2026-11-28 keeps it. A device that got 'start' then
 *   (the old "stay" half) now goes to /start/v2/: nobody new is kept on /start/.
 * - Never moved (stays on /start/): a visitor who already has answers saved on /start/ (so
 *   nothing is lost), a link that forces a funnel version (?fv=), a "buy" link (?intent=buy),
 *   and ?split=0 (for the owner's own checks; only for that visit, nothing is saved).
 * - The page address words (utm_*, fbclid, lang...) go along, so ads attribution and the
 *   language stay the same. 'ab=start_split' is added so GA4 and Meta can tell these visits.
 * - SHARE is the part sent to /start/v2/; the rest goes to /download/.
 */
(function (root) {
  'use strict';

  var SHARE = 0.5;
  var KEY = 'dk-start-split';
  var ANSWERS_KEY = 'dk-start-v1'; // start/app.js STORE_KEY
  var MARK = 'start_split';
  var PATHS = { v2: 'v2/', download: '../download/' };

  // Pure rule. Returns 'start' (stay), 'v2' or 'download'.
  // in: { search, saved, hasAnswers, random, share }
  function decide(o) {
    var q;
    try { q = new URLSearchParams(o.search || ''); } catch (e) { return 'start'; }
    if (q.get('split') === '0') return 'start';
    if (q.get('fv') || q.get('intent') === 'buy') return 'start';
    if (o.hasAnswers) return 'start';
    if (o.saved === 'download' || o.saved === 'v2') return o.saved;
    if (o.saved === 'start') return 'v2';
    var share = typeof o.share === 'number' ? o.share : SHARE;
    var r = typeof o.random === 'number' ? o.random : Math.random();
    return r < share ? 'v2' : 'download';
  }

  // True when the saved /start/ record holds real answers. /start/ saves a record even when
  // the visitor only opened the page, so an empty record does not count (same idea as
  // start/app.js hadProgress).
  function realAnswers(raw) {
    var s;
    try { s = JSON.parse(raw || 'null'); } catch (e) { return false; }
    if (!s || typeof s !== 'object') return false;
    return !!(s.intent || s.activity || s.mode || (Array.isArray(s.pains) && s.pains.length));
  }

  // The /start/v2/ or /download/ address with this page's words plus the mark.
  function target(href, pick) {
    var u = new URL(PATHS[pick] || PATHS.download, href);
    var q = new URLSearchParams(new URL(href).search);
    q.delete('split');
    q.set('ab', MARK);
    u.search = q.toString();
    u.hash = '';
    return u.href;
  }

  function run(win) {
    var store = null;
    try { store = win.localStorage; } catch (e) {}
    var saved = null;
    var hasAnswers = false;
    try { saved = store ? store.getItem(KEY) : null; } catch (e) {}
    try { hasAnswers = !!store && realAnswers(store.getItem(ANSWERS_KEY)); } catch (e) {}
    var pick = decide({ search: win.location.search, saved: saved, hasAnswers: hasAnswers });
    if (pick === 'start') return pick; // stays here; the saved pick is left as it is
    if (saved !== pick) {
      try { if (store) store.setItem(KEY, pick); } catch (e) {}
    }
    win.location.replace(target(win.location.href, pick));
    return pick;
  }

  var SPLIT = { decide: decide, target: target, run: run, realAnswers: realAnswers, SHARE: SHARE, KEY: KEY, MARK: MARK };
  if (typeof module === 'object' && module.exports) module.exports = SPLIT;
  else { try { run(root); } catch (e) {} }
})(this);
