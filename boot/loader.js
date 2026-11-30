// The published page's loader (since V122). The page's scripts stand in it as text (script elements of a type the browser does not
// run: build.py, game_page), each followed by a one-line script that hands it to this loader (SKB.part()), and the page ends with
// SKB.end(). So the browser reads the page's head and markup and paints them, the loading card with them (boot/card.html), before
// any of the page's scripts runs. The loader runs each part as a classic script of its own, in the page's order, exactly as it
// stood before: they share one scope, and the order is the order things are defined in.
// Two ways. 'defer' (a page that is served: the artifact) holds the parts back until the card has been painted, then runs what
// has been read so far and each later part as the browser reads it. 'now' (a page opened as a file: every tool and check here)
// runs each part as it is read, as the page always did, so nothing that opens the page and asks it something has to wait for it.
// window.SK_BOOT or ?boot=defer|now chooses by hand (sk_boot_page.js runs both). A part's errors and stack lines carry its name
// (sk-game.js: its lines are sk_full.js's own).
// What it costs was measured (GUIDE.md, "The engine's housekeeping"): the page is whole no later than it was.
// A page's rules may let the scripts written into it run and refuse one put in by script (a policy that lists the page's own
// scripts by their hashes would). The loader asks first, with a script of one line. Where that does not run, the parts are run
// as one evaluated text at the page's end instead (they then share one scope still, which is what they need of each other); where
// that is refused too, the card says the game could not start, rather than stand there loading for ever. window.SK_BOOT_WAY='eval'
// or 'none' makes it take those roads (sk_boot_page.js does). window.SK_BOOTED says what happened, for the check.
(function () {
  var card = document.getElementById('bootCard'), Q = [], held = [], painted = false, ended = false, closed = false;
  var m = /[?&]boot=(defer|now)\b/.exec(location.search || '');
  var mode = window.SK_BOOT === 'defer' || window.SK_BOOT === 'now' ? window.SK_BOOT : m ? m[1] : location.protocol === 'file:' ? 'now' : 'defer';
  var now = function () { return performance.now(); };
  var B = window.SK_BOOTED = { mode: mode, parts: [], ran: [], way: null, at: now(), shown: null, first: null, last: null, ready: null, gone: null, lines: null };
  function run(el) {
    var s = document.createElement('script'), name = el.getAttribute('data-sk-part');
    s.text = el.text + '\n//# sourceURL=sk-' + name + '.js';
    el.parentNode.removeChild(el);
    if (B.first == null) { B.first = now(); }
    document.body.appendChild(s);
    B.ran.push(name);
  }
  // (can a script put in by script run here?)
  function can() {
    if (window.SK_BOOT_WAY === 'eval' || window.SK_BOOT_WAY === 'none') { return false; }
    try { var k = '__skCan' + (+new Date()), s = document.createElement('script'); s.text = 'window["' + k + '"]=1;'; document.body.appendChild(s); document.body.removeChild(s);
      var r = window[k] === 1; window[k] = undefined; return r; } catch (x) { return false; }
  }
  // (the other road: every part as one text, evaluated in the page's own scope, once the page has been read to its end)
  function whole() {
    var src = held.map(function (e) { return e.text; }).join('\n;\n'), k;
    for (k = 0; k < held.length; k++) { held[k].parentNode.removeChild(held[k]); }
    B.first = now();
    try { if (window.SK_BOOT_WAY === 'none') { throw new Error('asked to fail'); } (0, eval)(src + '\n//# sourceURL=sk-all.js'); B.ran = B.parts.slice(); B.way = 'eval'; return true; }
    catch (x) { B.way = 'none'; B.error = String(x && x.message || x); return false; }
  }
  function failed() {
    B.last = now(); B.ready = document.readyState; if (!card) { return; }
    var w = card.querySelector('.boot-word'), bar = card.querySelector('.boot-bar');
    if (bar) { bar.style.display = 'none'; } if (w) { w.textContent = 'The game could not start. Reload the page.'; w.className += ' boot-fail'; }
  }
  function box(e) { var r = e && e.getBoundingClientRect(); return r ? [r.left, r.top, r.width, r.height] : null; }
  function off() {
    if (!card || B.gone != null) { return; }
    // (where its lines stood and what they said as it went: the check sets them against the menu's)
    B.lines = ['.st-kick', '.st-title', '.st-sub', '.st-btns'].map(function (q) { var e = card.querySelector(q); return { q: q, box: box(e), text: e && q !== '.st-btns' ? e.textContent : '' }; });
    B.gone = now();
    if (mode === 'defer' && card.classList) {
      // (the menu is under it by now, its lines in the same places: the card goes clear over it, then goes)
      card.classList.add('boot-out'); setTimeout(function () { if (card.parentNode) { card.parentNode.removeChild(card); } }, 320);
    } else if (card.parentNode) { card.parentNode.removeChild(card); }
  }
  function end() {
    B.last = now(); B.ready = document.readyState;
    if (mode !== 'defer') { off(); return; }
    // (two frames on, the game has drawn its first: a timer stands by where frames are not being made)
    var done = false, go = function () { if (!done) { done = true; off(); } };
    requestAnimationFrame(function () { requestAnimationFrame(go); }); setTimeout(go, 500);
  }
  // what has been read and may run, run: called as each part is read, at the page's end, and when the card has been painted
  function drain() {
    if (mode === 'defer' && !painted) { return; }
    if (B.way == null && (Q.length || ended)) { B.way = can() ? 'scripts' : 'whole'; }
    if (B.way === 'scripts') { while (Q.length) { run(Q.shift()); } } else { while (Q.length) { held.push(Q.shift()); } }
    if (ended && !closed) { closed = true; if (B.way === 'scripts') { end(); } else if (whole()) { end(); } else { failed(); } }
  }
  window.SKB = {
    // (Called by the one-line script after each part: every part in the page that has not been handed over yet is, in the
    // page's order. Not "the element before this script": a part run while the page is still being read is put at the end of
    // the body, which can be between a part and the script that follows it, and that part was then never run. Found at the
    // CPU slowed four times, where the card's paint fell in that gap every time.)
    part: function () {
      var c = document.currentScript, all = document.querySelectorAll('script[data-sk-part]'), k, e;
      if (c && c.parentNode) { c.parentNode.removeChild(c); }
      for (k = 0; k < all.length; k++) { e = all[k]; if (!e.__skq) { e.__skq = true; B.parts.push(e.getAttribute('data-sk-part')); Q.push(e); } }
      drain();
    },
    end: function () { ended = true; window.SKB.part(); }
  };
  if (mode !== 'defer') { return; }
  // The card first: the parts wait until the browser says it has painted (its first-contentful-paint, which is the card: the
  // page has nothing else to show). Two frames on from here the card has been handed over to be painted too: a browser that
  // does not say when it paints starts then, and one that does is given a little longer to say so. A page nobody is looking at
  // (a tab in the background makes no frames) starts at once, and a timer stands by for whatever else keeps the paint from coming.
  var start = function () { if (!painted) { painted = true; B.shown = now(); drain(); } };
  var seen = function () {
    try { var e = performance.getEntriesByType('paint'); for (var k = 0; k < e.length; k++) { if (e[k].name === 'first-contentful-paint') { return true; } } } catch (x) { /* no paint timing */ }
    return false;
  };
  if (document.visibilityState === 'hidden' || seen()) { start(); return; }
  var told = false;
  try {
    if (window.PerformanceObserver && (PerformanceObserver.supportedEntryTypes || []).indexOf('paint') >= 0) {
      new PerformanceObserver(function () { if (seen()) { start(); } }).observe({ type: 'paint', buffered: true }); told = true;
    }
  } catch (x) { told = false; }
  requestAnimationFrame(function () { requestAnimationFrame(function () { if (told) { setTimeout(start, 600); } else { start(); } }); });
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') { start(); } });
  setTimeout(start, 3000);
})();
