/* Daily Integral pop-up on the start screen: today's easy one, with a button for each level (maths/#daily).
   Comes up until you close it, open the page or solve one, then not again until tomorrow. "Don't show again" turns it off on
   this device; the button under the worlds stays. It waits for the how-to video (promo.js) to close first.
   Turn it off for everyone in features.js (daily: false). */
(function () {
  if (window.top !== window || !window.ttFeature || !ttFeature('daily')) return;
  var SEEN = 'ttdaily-pop', T, BASE = 'maths/'; // not a "tt-" key, so it stays on this device and out of saves
  function get() { try { return localStorage.getItem(SEEN); } catch (e) { return null; } }
  function put(v) { try { localStorage.setItem(SEEN, v); } catch (e) {} }
  function js(src) { return new Promise(function (ok, no) { var s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; document.head.appendChild(s); }); }

  js(BASE + 'js/daily-core.js?v=20261223a').then(function () {
    T = window.TTDaily;
    var st = T.stats(T.load(), T.today()), b = document.querySelector('[data-daily-streak]');
    if (b && st.streak) { b.textContent = '🔥 ' + st.streak; b.hidden = false; }
    if (st.today || get() === 'off' || get() === T.today()) return;
    var wait = function () { setTimeout(function again() { if (document.documentElement.classList.contains('ttp-on') || document.querySelector('.tts-back')) return setTimeout(again, 500); build(st); }, 1300); };
    if (document.readyState === 'complete') wait(); else window.addEventListener('load', wait);
  }).catch(function () {});

  function build(st) {
    var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = BASE + 'katex/katex.min.css'; document.head.appendChild(l);
    Promise.all([js(BASE + 'data/daily.js'), js(BASE + 'katex/katex.min.js'), new Promise(function (ok) { l.onload = l.onerror = ok; })]).then(function () { show(st); }).catch(function () {});
  }
  function show(st) {
    var day = T.today(), css = document.createElement('style');
    css.textContent =
      '.ttd-back{position:fixed;inset:0;z-index:100002;display:grid;place-items:center;padding:16px;background:rgba(7,5,26,.72);overflow:auto;animation:ttdF .25s ease both}@keyframes ttdF{from{opacity:0}}' +
      '.ttd{position:relative;width:min(460px,100%);background:#f6f1e7;color:#07051a;border-radius:24px;padding:26px 24px 18px;text-align:center;box-shadow:0 30px 80px -20px rgba(0,0,0,.8);animation:ttdU .35s cubic-bezier(.22,1,.36,1) both}@keyframes ttdU{from{opacity:0;transform:translateY(16px)}}' +
      '.ttd h2{font-family:var(--f-display);font-size:1.6rem;letter-spacing:-.02em;line-height:1.1;margin:0 32px 6px}.ttd p{margin:0;color:#4a4560}' +
      '.ttd .eq{margin:18px 0;padding:18px 8px;border-radius:16px;background:#d8f5e3;font-size:1.35rem;overflow-x:auto;overflow-y:hidden}' +
      '.ttd .lv{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.ttd .lv a{display:block;padding:12px 6px;border-radius:14px;background:#0f6b36;color:#fff;text-decoration:none;font-weight:700;line-height:1.25}.ttd .lv a:hover{background:#0b5229}.ttd .lv small{display:block;font-weight:500;font-size:.78rem}' +
      '.ttd .x{position:absolute;top:10px;right:10px;width:44px;height:44px;border:0;border-radius:50%;background:transparent;color:#07051a;font:400 28px/1 system-ui,sans-serif;cursor:pointer}.ttd .x:hover{background:rgba(7,5,26,.08)}' +
      '.ttd .off{margin-top:10px;min-height:44px;padding:0 14px;border:0;background:none;color:#4a4560;font:500 .88rem var(--f-body);text-decoration:underline;text-underline-offset:3px;cursor:pointer}' +
      '.ttd :focus-visible{outline:3px solid #0f6b36;outline-offset:2px}html.ttd-on .tts-nudge{visibility:hidden}@media (prefers-reduced-motion:reduce){.ttd,.ttd-back{animation:none}}';
    document.head.appendChild(css);
    var back = document.createElement('div'); back.className = 'ttd-back';
    back.innerHTML = '<div class="ttd" role="dialog" aria-modal="true" aria-labelledby="ttd-h"><button class="x" type="button" aria-label="Close">&times;</button><h2 id="ttd-h">Daily Integral #' + T.number(day) + '</h2>' +
      '<p>' + (st.streak ? '🔥 ' + st.streak + '-day streak. Solve one today to keep it going.' : 'Everyone gets the same one. Can you solve today’s?') + '</p><div class="eq"></div>' +
      '<div class="lv">' + T.LEVELS.map(function (l) { return '<a href="' + BASE + '#daily-' + l.id + '">' + l.name + '<small>' + l.sub + '</small></a>'; }).join('') + '</div><button type="button" class="off">Don’t show again</button></div>';
    katex.render('\\displaystyle ' + T.pick(day, 'E').q, back.querySelector('.eq'), { throwOnError: false });
    var last = document.activeElement, root = document.documentElement;
    document.body.appendChild(back); root.classList.add('ttd-on');
    function close() { if (get() !== 'off') put(day); back.remove(); root.classList.remove('ttd-on'); document.removeEventListener('keydown', key, true); if (last && last.focus) last.focus(); }
    function key(e) {
      if (e.key === 'Escape') { e.stopPropagation(); close(); return; }
      if (e.key === 'Tab') {
        var f = back.querySelectorAll('button,a'), a = f[0], z = f[f.length - 1];
        if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && (document.activeElement === z || !back.contains(document.activeElement))) { e.preventDefault(); a.focus(); }
      } else e.stopPropagation(); // the start screen's 1-8 shortcuts stay out of the way
    }
    document.addEventListener('keydown', key, true);
    back.addEventListener('click', function (e) { if (e.target === back) close(); if (e.target.closest('.lv a')) put(day); });
    back.querySelector('.x').onclick = close;
    back.querySelector('.off').onclick = function () { put('off'); close(); };
    back.querySelector('.lv a').focus();
  }
})();
