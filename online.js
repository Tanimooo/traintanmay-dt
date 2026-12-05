/* TrainTanmay: how many people have the site open right now.
   While a page is on screen, this browser checks in with the paper proxy Worker (cloud/worker.js, /online) every
   2 minutes and gets back how many different browsers checked in during the last 5 minutes.
   What is sent: a random ID, made fresh each day, so one day's visits can't be linked to the next. No name, no
   progress, no cookie. Hidden tabs don't check in, and if several tabs are open only one of them does.
   Anything marked data-tt-online shows the number in its [data-n] child, and stays hidden while the count is below
   MIN (so a nearly empty site shows nothing rather than "1 revising right now") or the Worker can't be reached.
   Turn it all off with online: false in features.js: then nothing is sent. */
(function () {
  if (window.ttOnline) return;
  var URL_ = 'https://traintanmay.halkblackgamer.workers.dev/online';
  var EVERY = 2 * 60 * 1000, MIN = 5, K = 'tt-online';
  var api = window.ttOnline = { n: null, min: MIN };
  var busy = false;

  function load() { try { return JSON.parse(localStorage.getItem(K) || 'null') || {}; } catch (e) { return {}; } }
  function store(s) { try { localStorage.setItem(K, JSON.stringify(s)); } catch (e) {} }
  function today() { return new Date().toISOString().slice(0, 10); }
  function newId() {
    var a = new Uint8Array(16); (window.crypto || window.msCrypto).getRandomValues(a);
    return Array.prototype.map.call(a, function (b) { return ('0' + b.toString(16)).slice(-2); }).join('');
  }
  function off() { return window.TT_FEATURES && window.TT_FEATURES.online === false; }

  function show(n) {
    api.n = n;
    var ok = typeof n === 'number' && n >= MIN;
    [].forEach.call(document.querySelectorAll('[data-tt-online]'), function (el) {
      el.hidden = !ok;
      var b = el.querySelector('[data-n]');
      if (!ok || !b || b.textContent === String(n)) return;
      var had = b.textContent !== '';
      b.textContent = n;
      if (had) { el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump'); }
    });
  }

  function tick() {
    if (busy || off() || document.hidden || navigator.onLine === false) return;
    var s = load(), now = Date.now();
    if (s.day !== today() || !s.id) { s = { id: newId(), day: today() }; store(s); }
    // another tab (or the last page) checked in recently: use its number
    if (s.at && now - s.at < EVERY - 5000 && now >= s.at) { show(s.n); return; }
    busy = true;
    s.at = now; store(s);
    fetch(URL_, { method: 'POST', body: s.id, headers: { 'Content-Type': 'text/plain' }, cache: 'no-store', credentials: 'omit' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) {
        var n = j && typeof j.n === 'number' ? j.n : null, c = load();
        if (c.id === s.id) { c.n = n; store(c); }
        show(n);
      })
      .catch(function () { show(null); })
      .then(function () { busy = false; });
  }

  // straight away: the last number this browser got, if it is still fresh
  var s0 = load();
  if (!off() && s0.at && Date.now() - s0.at < EVERY + 60000) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { show(s0.n); });
    else show(s0.n);
  }
  // a couple of seconds after the page opens, so it never slows anything down
  setTimeout(tick, 2500);
  setInterval(tick, 30000);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) tick(); });
  window.addEventListener('online', tick);
})();
