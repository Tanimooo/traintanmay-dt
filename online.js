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

  function num(x) { return typeof x === 'number' && isFinite(x) ? x : null; }
  function set(el, sel, v) {
    var b = el.querySelector(sel);
    if (!b || b.textContent === String(v)) return;
    var had = b.textContent !== '';
    b.textContent = v;
    if (had) { b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); }
  }
  function show(n, t) {
    n = num(n); t = num(t);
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
  document.addEventListener('visibilitychange', function () { if (!document.hidden) tick(); });
  window.addEventListener('online', tick);
})();
