/* Daily Integral pop-up on the Maths home page: today's easy one, with a button for each level (#daily).
   Comes up until you close it, open the page or solve one, then not again until tomorrow. "Don't show again" turns it off on
   this device; the Daily Integral card on the Maths home page stays. */
(function () {
  if (window.top !== window || !window.TTDaily) return;
  var SEEN = 'ttdaily-pop', T = window.TTDaily, asked = false; // not a "tt-" key, so it stays on this device and out of saves
  function get() { try { return localStorage.getItem(SEEN); } catch (e) { return null; } }
  function put(v) { try { localStorage.setItem(SEEN, v); } catch (e) {} }
  function home() { return /^(#(home)?)?$/.test(location.hash); }
  function due() { return home() && !T.stats(T.load(), T.today()).today && get() !== 'off' && get() !== T.today(); }
  function busy() { return document.querySelector('.tts-back,.tte,[role=dialog][aria-modal=true],.drawer:not([hidden])'); }
  function maybe() {
    if (asked || !due()) return; asked = true;
    setTimeout(function again() { // after the page has settled, and never on top of another box
      if (!due()) { asked = false; return; }
      if (busy()) return setTimeout(again, 800);
      if (window.DAILY_BANK) return show(T.stats(T.load(), T.today()));
      var s = document.createElement('script'); s.src = 'data/daily.js'; s.onload = function () { if (due() && !busy()) show(T.stats(T.load(), T.today())); else asked = false; }; document.head.appendChild(s);
    }, 1300);
  }
  if (document.readyState === 'complete') maybe(); else window.addEventListener('load', maybe);
  window.addEventListener('hashchange', maybe);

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
      '<div class="lv">' + T.LEVELS.map(function (l) { return '<a href="#daily-' + l.id + '">' + l.name + '<small>' + l.sub + '</small></a>'; }).join('') + '</div><button type="button" class="off">Don’t show again</button></div>';
    katex.render('\\displaystyle ' + T.pick(day, 'E').q, back.querySelector('.eq'), { throwOnError: false });
    var last = document.activeElement, root = document.documentElement;
    document.body.appendChild(back); root.classList.add('ttd-on');
    function close() { if (get() !== 'off') put(day); window.removeEventListener('hashchange', close); back.remove(); root.classList.remove('ttd-on'); document.removeEventListener('keydown', key, true); if (last && last.focus) last.focus(); }
    window.addEventListener('hashchange', close); // a level was picked, or Back was pressed
    function key(e) {
      if (e.key === 'Escape') { e.stopPropagation(); close(); return; }
      if (e.key === 'Tab') {
        var f = back.querySelectorAll('button,a'), a = f[0], z = f[f.length - 1];
        if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && (document.activeElement === z || !back.contains(document.activeElement))) { e.preventDefault(); a.focus(); }
      } else e.stopPropagation(); // the page's own shortcuts stay out of the way
    }
    document.addEventListener('keydown', key, true);
    back.addEventListener('click', function (e) { if (e.target === back) close(); });
    back.querySelector('.x').onclick = close;
    back.querySelector('.off').onclick = function () { put('off'); close(); };
    back.querySelector('.lv a').focus();
  }
})();
