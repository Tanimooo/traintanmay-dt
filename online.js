/* TrainTanmay: how many people are on the site right now, and today.
   While a page is on screen, this browser checks in with the paper proxy Worker (cloud/worker.js, /online) every
   2 minutes and gets back how many different browsers checked in during the last 5 minutes (n) and since midnight
   UK time (today).
   What is sent: a random ID, made fresh each day, so one day's visits can't be linked to the next. No name, no
   progress, no cookie. Hidden tabs don't check in, and if several tabs are open only one of them does.
   Anything marked data-tt-online shows the counts:
     [data-now]    shown from NOW_MIN people on right now (so you on your own isn't "1 revising right now"),
                   with the number in its [data-n]
     [data-today]  shown from TODAY_MIN people today, with the number in its [data-t]
     [data-sep]    shown when both are
   The whole thing stays hidden when neither is shown, or when the Worker can't be reached.
   Turn it all off with online: false in features.js: then nothing is sent. */
(function () {
  if (window.ttOnline) return;

  /* ===== TEMPORARY LAUNCH BOOST: ON/OFF ======================================================================
     true  = add a made-up, time-of-day number of people to the real counts (see "launch boost" further down)
     false = show only the real counts */
  var BOOST = true;

  var URL_ = 'https://traintanmay.halkblackgamer.workers.dev/online';
  var EVERY = 2 * 60 * 1000, NOW_MIN = 2, TODAY_MIN = 5, K = 'tt-online';
  var api = window.ttOnline = { n: null, today: null };
  var busy = false;

  function load() { try { return JSON.parse(localStorage.getItem(K) || 'null') || {}; } catch (e) { return {}; } }
  function store(s) { try { localStorage.setItem(K, JSON.stringify(s)); } catch (e) {} }
  function today() { try { return new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/London' }).format(new Date()); } catch (e) { return new Date().toISOString().slice(0, 10); } }
  function newId() {
    var a = new Uint8Array(16); (window.crypto || window.msCrypto).getRandomValues(a);
    return Array.prototype.map.call(a, function (b) { return ('0' + b.toString(16)).slice(-2); }).join('');
  }
  function off() { return window.TT_FEATURES && window.TT_FEATURES.online === false; }

  /* ---- launch boost (only used while BOOST is true) ----
     An extra number of people added to the real "right now" count, following UK time of day:
       night (midnight to 7:00)          0 or 1, mostly 0
       school hours (8:30 to 15:30)      1 to 4
       evening (16:30 to 21:30)          5 to 9, highest around 19:00
       late evening (22:30 to 23:30)     0 or 1, mostly 1
     with ramps in between, drifting up and down by one every few minutes. It is worked out from the time alone, so
     every device shows the same number at the same moment. "Today" gets its own extra people: each day picks a
     random total between TODAY_LOW and TODAY_MAX, and the extra climbs towards it through the day in step with the
     boost above (slowly overnight, fastest in the evening). It only goes up and never reads lower than "right now". */
  var BANDS = [ // [minutes after midnight UK time, lowest, highest]; the number shown is rounded
    [0, 0, 0.7], [7 * 60, 0, 0.7],
    [8 * 60, 0.6, 3.4], [8 * 60 + 30, 0.6, 4.4], [15 * 60 + 30, 0.6, 4.4],
    [16 * 60 + 30, 4.6, 7.4], [19 * 60, 4.6, 9.4], [21 * 60 + 30, 4.6, 7.4],
    [22 * 60 + 30, 0, 1.4], [23 * 60 + 30, 0, 1.4], [24 * 60, 0, 0.7]
  ];
  var TODAY_LOW = 25, TODAY_MAX = 50; // the day's random extra "today" total, reached by midnight
  function clock() { return window.ttClock ? window.ttClock.now() : Date.now(); }
  var ukFmt = null;
  function ukMinutes(t) { // minutes after midnight, UK time
    try {
      ukFmt = ukFmt || new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', hour: 'numeric', minute: 'numeric', hour12: false });
      var h = 0, m = 0;
      ukFmt.formatToParts(new Date(t)).forEach(function (p) { if (p.type === 'hour') h = +p.value % 24; else if (p.type === 'minute') m = +p.value; });
      return h * 60 + m + (t % 60000) / 60000;
    } catch (e) { var d = new Date(t); return d.getHours() * 60 + d.getMinutes() + d.getSeconds() / 60; }
  }
  function band(min) {
    for (var i = 1; i < BANDS.length; i++) if (min <= BANDS[i][0]) {
      var a = BANDS[i - 1], b = BANDS[i], f = (min - a[0]) / (b[0] - a[0]);
      return [a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f];
    }
    return [BANDS[0][1], BANDS[0][2]];
  }
  function hash(i) { var x = i | 0; x = Math.imul(x ^ (x >>> 16), 0x45d9f3b); x = Math.imul(x ^ (x >>> 16), 0x45d9f3b); x ^= x >>> 16; return (x >>> 0) / 4294967296; }
  function wave(t, mins, salt) { // a smooth random wave between 0 and 1
    var p = t / (mins * 60000), k = Math.floor(p), f = p - k;
    f = f * f * (3 - 2 * f);
    var a = hash(k * 7 + salt), b = hash((k + 1) * 7 + salt);
    return a + (b - a) * f;
  }
  function level(t, min) { // the boost before rounding, at time t, min minutes after UK midnight
    var u = 0.5 * wave(t, 6, 1) + 0.3 * wave(t, 17, 2) + 0.2 * wave(t, 2.5, 3);
    u = Math.max(0, Math.min(1, (u - 0.5) * 1.8 + 0.5));
    var r = band(min);
    return r[0] + (r[1] - r[0]) * u;
  }
  var STEP = 30000; // the boost holds still for 30 seconds at a time
  function boostNow(t) { t -= t % STEP; return Math.max(0, Math.round(level(t, ukMinutes(t)))); }
  function boostToday(t) {
    var start = Math.round((t - ukMinutes(t) * 60000) / 60000) * 60000, sofar = 0, all = 0, most = 0;
    var total = Math.round(TODAY_LOW + (TODAY_MAX - TODAY_LOW) * hash(Math.round(start / 86400000) * 7 + 5)); // this day's
    for (var k = 0; k < 1440 * 60000 / STEP; k++) {
      var at = start + k * STEP, v = level(at, k * STEP / 60000);
      all += v;
      if (at <= t) { sofar += v; most = Math.max(most, Math.round(v)); } // most: the highest "right now" so far today
    }
    return Math.min(TODAY_MAX, Math.max(Math.round(total * sofar / all), most));
  }

  function num(x) { return typeof x === 'number' && isFinite(x) ? x : null; }
  function set(el, sel, v) {
    var b = el.querySelector(sel);
    if (!b || b.textContent === String(v)) return;
    var had = b.textContent !== '';
    b.textContent = v;
    if (had) { b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); }
  }
  var real = null; // the last real counts, before any boost
  function show(n, t) {
    n = num(n); t = num(t);
    real = [n, t]; api.real = { n: n, today: t };
    if (BOOST) { var at = clock(); n = (n || 0) + boostNow(at); t = (t || 0) + boostToday(at); }
    api.n = n; api.today = t;
    var showNow = n !== null && n >= NOW_MIN, showToday = t !== null && t >= TODAY_MIN;
    [].forEach.call(document.querySelectorAll('[data-tt-online]'), function (el) {
      el.hidden = !showNow && !showToday;
      el.classList.toggle('both', showNow && showToday);
      [].forEach.call(el.querySelectorAll('[data-now]'), function (x) { x.hidden = !showNow; });
      [].forEach.call(el.querySelectorAll('[data-today]'), function (x) { x.hidden = !showToday; });
      [].forEach.call(el.querySelectorAll('[data-sep]'), function (x) { x.hidden = !(showNow && showToday); });
      if (showNow) set(el, '[data-n]', n);
      if (showToday) set(el, '[data-t]', t);
    });
  }

  function tick() {
    if (busy || off() || document.hidden || navigator.onLine === false) return;
    var s = load(), now = Date.now();
    if (s.day !== today() || !s.id) { s = { id: newId(), day: today() }; store(s); }
    // another tab (or the last page) checked in recently: use its number
    if (s.at && now - s.at < EVERY - 5000 && now >= s.at) { show(s.n, s.today); return; }
    busy = true;
    s.at = now; store(s);
    fetch(URL_, { method: 'POST', body: s.id, headers: { 'Content-Type': 'text/plain' }, cache: 'no-store', credentials: 'omit' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) {
        var n = j ? num(j.n) : null, t = j ? num(j.today) : null, c = load();
        if (c.id === s.id) { c.n = n; c.today = t; store(c); }
        show(n, t);
      })
      .catch(function () { show(null); })
      .then(function () { busy = false; });
  }

  // straight away: the last number this browser got, if it is still fresh
  var s0 = load();
  if (!off() && s0.at && Date.now() - s0.at < EVERY + 60000) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { show(s0.n, s0.today); });
    else show(s0.n, s0.today);
  }
  // a couple of seconds after the page opens, so it never slows anything down
  setTimeout(tick, 2500);
  setInterval(tick, 30000);
  // the boost moves between check-ins, so redraw it now and then
  setInterval(function () { if (BOOST && real && !document.hidden && document.querySelector('[data-tt-online]')) show(real[0], real[1]); }, 20000);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) tick(); });
  window.addEventListener('online', tick);
})();
