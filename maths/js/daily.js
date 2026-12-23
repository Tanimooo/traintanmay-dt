/* The Daily Integral page (#daily): three integrals a day, the same for everyone. Marking, dates and saving are in daily-core.js,
   the questions in ../data/daily.js.
   The worked solution opens once a level is solved or after 5 wrong answers, and only for someone signed in with Google.
   That is a rule of this page, not a lock: the site has no server, so the bank itself is an ordinary public file. */
(function () {
  'use strict';
  var T = window.TTDaily, $ = function (s, e) { return (e || document).querySelector(s); };
  var css = document.createElement('style');
  css.textContent =
    '.dl-top{display:flex;flex-wrap:wrap;gap:6px 14px;align-items:center;color:var(--muted);font-size:.92rem;margin:6px 0 18px}' +
    '.dl-lv{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-bottom:14px}' +
    '.dl-lv a{display:flex;flex-direction:column;gap:2px;padding:12px 14px;border:1.5px solid var(--line);border-radius:14px;background:var(--surface);color:var(--ink);text-decoration:none;min-width:0}' +
    '.dl-lv a[aria-current]{border-color:var(--brand);background:var(--brand-soft)}.dl-lv b{font-size:1.02rem}.dl-lv span{font-size:.82rem;color:var(--muted)}.dl-lv a[aria-current] span{color:var(--ink-2)}' +
    '.dl-q{font-size:clamp(1.25rem,5vw,1.9rem);text-align:center;padding:26px 4px 22px;overflow-x:auto;overflow-y:hidden}' +
    '.dl-form{display:flex;gap:8px}.dl-form input{flex:1;min-width:0;height:48px;border:1.5px solid var(--line-strong);border-radius:12px;background:var(--surface);color:var(--ink);padding:0 14px;font:inherit;font-size:1.1rem}.dl-form .btn{min-height:48px;padding:0 20px}' +
    '.dl-keys{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0 0}.dl-keys button{min-width:44px;min-height:44px;border:1px solid var(--line);border-radius:10px;background:var(--surface-2);color:var(--ink);font:inherit;font-weight:600;cursor:pointer}' +
    '.dl-read{min-height:2.6em;margin:10px 0 0;color:var(--ink-2);display:flex;align-items:center;gap:8px;overflow-x:auto;overflow-y:hidden}' +
    '.dl-msg{margin:6px 0 0;padding:11px 14px;border-radius:12px;background:var(--surface-2);font-weight:500}.dl-msg.ok{background:var(--good-soft);color:var(--good)}.dl-msg.bad{background:var(--bad-soft);color:var(--bad)}.dl-msg.am{background:var(--warn-soft);color:var(--warn)}.dl-msg:empty{display:none}' +
    '.dl-row{display:flex;flex-wrap:wrap;gap:10px 14px;align-items:center;margin-top:14px;font-size:.92rem;color:var(--ink-2)}.dl-dots{display:inline-flex;gap:5px;vertical-align:middle;margin-left:4px}.dl-dots i{width:11px;height:11px;border-radius:50%;border:1.5px solid var(--line-strong)}.dl-dots i.x{background:var(--bad);border-color:var(--bad)}' +
    '.dl-hint{margin:12px 0 0;padding:11px 14px;border-left:4px solid var(--brand);background:var(--surface-2);border-radius:0 10px 10px 0}' +
    '.dl-sol{margin-top:18px;padding-top:16px;border-top:1px solid var(--line)}.dl-sol h2{font-size:1.2rem;margin:0 0 8px}.dl-sol ol{list-style:none;margin:0;padding:0}.dl-sol li{padding:8px 0}.dl-m{overflow-x:auto;overflow-y:hidden;padding:8px 0 6px;font-size:1.08rem}' +
    '.dl-stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:10px}.dl-cal{display:grid;grid-template-columns:repeat(7,minmax(0,44px));gap:6px;margin-top:12px}.dl-cal>*{display:grid;place-items:center;aspect-ratio:1;border-radius:9px;border:1px solid var(--line);font-size:.78rem;color:var(--muted)}.dl-cal>small{border:0;aspect-ratio:auto}' +
    '.dl-cal .n1{background:var(--brand-soft);color:var(--ink)}.dl-cal .n2{background:color-mix(in srgb,var(--brand) 45%,var(--surface));color:var(--ink)}.dl-cal .n3{background:var(--brand);color:var(--brand-ink);font-weight:700}.dl-cal .now{outline:2px solid var(--brand);outline-offset:1px}' +
    '@media (max-width:520px){.dl-lv a{padding:10px}.dl-lv{gap:6px}}';
  document.head.appendChild(css);

  var clock = function (s) { s = Math.round(s || 0); var m = Math.floor(s / 60); return m + ':' + ('0' + s % 60).slice(-2); };
  var plural = function (n, w) { return n + ' ' + w + (n === 1 ? '' : 's'); };
  function untilNext() {
    var p = {}; new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', hourCycle: 'h23', hour: '2-digit', minute: '2-digit' }).formatToParts(new Date()).forEach(function (x) { p[x.type] = +x.value; });
    var m = 1440 - p.hour * 60 - p.minute; return Math.floor(m / 60) + 'h ' + m % 60 + 'm';
  }
  function user() { return window.ttSave && ttSave.cloud && ttSave.cloud.user(); }

  function banner() {
    var day = T.today(), o = T.load(), s = T.stats(o, day), d = o.d[day], n = d ? T.LEVELS.filter(function (l) { return T.solved(d[l.id]); }).length : 0;
    return '<a class="pbanner" href="#daily" style="margin:14px 0"><span class="ic" aria-hidden="true" style="font-size:1.5rem;font-weight:700">∫</span><span><b>Daily Integral' + (s.streak ? ' · 🔥 ' + s.streak : '') + '</b><span>' +
      (n === 3 ? 'All three solved today. New ones at midnight.' : n ? n + ' of 3 solved today' : 'AS, A level or Core Pure: can you get today’s?') + '</span></span><span class="go">' + (n === 3 ? 'View' : 'Play') + ' →</span></a>';
  }

  function page(app, want, H) {
    var day = T.today(), o = T.load(), secs = 0, note = null, gone = false, cloudErr = false, cloudReady = false;
    var lv = want || (T.LEVELS.filter(function (l) { var r = (o.d[day] || {})[l.id]; return !r || (!r.ok && !r.g); })[0] || T.LEVELS[0]).id;
    var q = T.pick(day, lv);
    function rec() { return (T.load().d[day] || {})[lv] || {}; }
    function upd(fn) { var o = T.load(), d = o.d[day] = o.d[day] || {}, r = d[lv] = d[lv] || {}; r.s = Math.min(3600 * 3, (r.s || 0) + secs); secs = 0; fn(r); T.store(o); }
    var open = function (r) { return !r.ok && !r.g; };
    function keepTime() { if (secs && open(rec())) upd(function () {}); }
    if (!want) try { history.replaceState(history.state, '', '#daily-' + lv); } catch (e) {}

    app.innerHTML = '<p class="eyebrow">Same question for everyone</p><h1>Daily Integral</h1>' +
      '<div class="dl-top"><span>' + new Date(day + 'T12:00:00Z').toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' }) + '</span><span id="dlnext"></span></div>' +
      '<nav class="dl-lv" id="dllv" aria-label="Level"></nav><div class="card" id="dlcard"></div><section id="dlstats"></section>';

    function levels() {
      var d = T.load().d[day] || {};
      $('#dllv', app).innerHTML = T.LEVELS.map(function (l) {
        var r = d[l.id] || {}, w = (r.w || []).length;
        return '<a href="#daily-' + l.id + '"' + (l.id === lv ? ' aria-current="page"' : '') + '><b>' + l.name + '</b><span>' + l.sub + '</span><span>' +
          (T.solved(r) ? '✓ Solved in ' + clock(r.s) : r.g ? 'Solution seen' : w ? plural(w, 'try').replace('trys', 'tries') : 'Not tried yet') + '</span></a>';
      }).join('');
    }
    function solution(r) {
      if (!r.ok && !r.g && (r.w || []).length < T.TRIES) return '';
      var u = user(), body;
      if (!u) {
        body = '<p style="margin:0 0 12px">' + (r.ok ? 'Sign in with Google to see the full worked solution.' : 'That’s ' + T.TRIES + ' tries. Sign in with Google to see the worked solution, or keep trying.') + '</p>' +
          (cloudErr ? '<p class="muted" style="margin:0">Google sign-in could not load. Check your connection, or your school network may block it.</p>' : cloudReady ? '<button type="button" class="btn primary" data-tt-signin>Sign in with Google</button>' : '<p class="muted" style="margin:0">Checking whether you’re signed in…</p>');
      } else if (!r.ok && !r.g) {
        body = '<p style="margin:0 0 12px">That’s ' + T.TRIES + ' tries, so you can open the solution. After that this level no longer counts as solved, or towards your streak.</p><button type="button" class="btn primary" id="dlgive">Show the solution</button>';
      } else {
        body = '<div class="dl-m">$\\displaystyle ' + 'I=' + q.q + '$</div><ol>' + q.steps.map(function (s) { return '<li>' + s.t + '<div class="dl-m">$\\displaystyle ' + s.k + (s.k ? 'I' : '\\phantom{I}') + '=' + s.m + '$</div></li>'; }).join('') +
          '<li><b>So the answer is</b><div class="dl-m">$\\displaystyle I=' + q.ans + '$</div></li></ol>' +
          (/infty/.test(q.q) ? '<p class="muted" style="margin:6px 0 0">In an exam, write the infinite limit as $t$, integrate, and then let $t\\to\\infty$.</p>' : '');
      }
      return '<div class="dl-sol"><h2>Worked solution</h2>' + body + '</div>';
    }
    function card(focus) {
      var r = rec(), w = r.w || [], live = open(r), old = $('#dlin', app), typed = old ? old.value : '';
      $('#dlcard', app).innerHTML = '<div class="dl-q">$\\displaystyle ' + q.q + '$</div>' +
        (live ? '<form class="dl-form" id="dlform"><input id="dlin" type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" maxlength="120" placeholder="Exact answer, e.g. 2ln3 − π/4" aria-label="Your answer" aria-describedby="dlread"><button class="btn primary">Check</button></form>' +
          '<div class="dl-keys" role="group" aria-label="Insert a symbol">' + [['√', '√('], ['π', 'π'], ['eˣ', 'e^('], ['ln', 'ln('], ['^', '^', 'power'], ['/', '/', 'divide'], ['(', '('], [')', ')']].map(function (k) { return '<button type="button" data-k="' + k[1] + '" aria-label="' + (k[2] || k[0]) + '">' + k[0] + '</button>'; }).join('') + '</div>' +
          '<div class="dl-read" id="dlread" aria-live="off"></div>' : '') +
        '<div class="dl-msg ' + (note ? note[0] : '') + '" id="dlmsg" role="status">' + (note ? note[1] : r.ok && !r.g ? 'Solved in ' + clock(r.s) + (w.length ? ' after ' + plural(w.length, 'wrong answer') : ', first try') + (r.h ? ', with a hint' : '') + '.' : r.g ? 'You opened the solution for this one. There’s a new one at midnight.' : '') + '</div>' +
        '<div class="dl-row">' + (live ? '<span>Time <b id="dltime">' + clock((r.s || 0) + secs) + '</b></span><span>Wrong answers <span class="dl-dots" role="img" aria-label="' + w.length + '">' + Array.apply(0, Array(T.TRIES)).map(function (_, i) { return '<i' + (i < w.length ? ' class="x"' : '') + '></i>'; }).join('') + '</span>' + (w.length > T.TRIES ? ' ' + w.length : '') + '</span>' + (r.h ? '' : '<button type="button" class="btn sm" id="dlhint">Hint</button>') : '') +
        (T.dayDone(T.load().d[day]) ? '<button type="button" class="btn sm" id="dlshare">Share today’s result</button>' : '') + '</div>' +
        (r.h && live ? '<p class="dl-hint">' + q.hint + '</p>' : '') +
        (live && w.length ? '<p class="muted" style="margin:12px 0 0;font-size:.88rem">Not it: ' + w.map(H.esc).join(', ') + '</p>' : '') + solution(r);
      H.math($('#dlcard', app));
      var inp = $('#dlin', app);
      if (inp) { inp.value = typed; read(); if (focus) inp.focus(); }
    }
    function read() {
      var i = $('#dlin', app), el = $('#dlread', app), t = i.value.trim() && T.preview(i.value);
      if (!t) { el.innerHTML = i.value.trim() ? '' : '<span class="muted" style="font-size:.88rem">Any correct form is fine: 2ln2 or ln4, √2/2 or 1/√2.</span>'; return; }
      el.innerHTML = '<span class="muted" style="font-size:.88rem">Reads as</span><span></span>';
      try { katex.render('\\displaystyle ' + t, el.lastChild); } catch (e) { el.innerHTML = ''; }
    }
    function stats() {
      var o = T.load(), s = T.stats(o, day), wd = (new Date(day + 'T12:00:00Z').getUTCDay() + 6) % 7, from = T.addDays(day, -wd - 28), cells = '';
      for (var i = 0; i <= 28 + wd; i++) {
        var k = T.addDays(from, i), d = o.d[k] || {}, n = T.LEVELS.filter(function (l) { return T.solved(d[l.id]); }).length;
        cells += '<span class="n' + n + (k === day ? ' now' : '') + '" title="' + k.split('-').reverse().join('/') + ': ' + n + ' of 3 solved">' + +k.slice(8) + '</span>';
      }
      var st = function (b, t) { return '<div class="stat"><b>' + b + '</b><span>' + t + '</span></div>'; };
      $('#dlstats', app).innerHTML = '<div class="sec-head"><h2>Your record</h2></div><p class="muted" style="margin:0 0 12px">' + (s.streak && !s.today ? 'Solve any level today to keep your streak going.' : 'Solving any one level keeps your streak going.') + '</p><div class="dl-stats">' +
        st((s.streak ? '🔥 ' : '') + s.streak, 'day streak') + st(s.best, 'best streak') + st(s.total, 'solved') + st(s.first, 'first try') + st(s.full, 'full sets of three') + '</div>' +
        '<p class="muted" style="margin:12px 0 0">Easy ' + s.by.E + ' · Medium ' + s.by.M + ' · Hard ' + s.by.H + '</p>' +
        '<div class="dl-cal">' + ['M', 'T', 'W', 'T', 'F', 'S', 'S'].map(function (x) { return '<small aria-hidden="true">' + x + '</small>'; }).join('') + cells + '</div>';
    }
    function share() {
      var o = T.load(), d = o.d[day] || {}, s = T.stats(o, day);
      var txt = 'TrainTanmay Daily Integral, ' + new Date(day + 'T12:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', timeZone: 'UTC' }) + '\n' + T.LEVELS.map(function (l) { var r = d[l.id] || {}, w = (r.w || []).length; return l.dot + ' ' + l.name + ': ' + (T.solved(r) ? clock(r.s) + (w ? ', try ' + (w + 1) : ', first try') + (r.h ? ', hint' : '') : '–'); }).join('\n') + (s.streak > 1 ? '\n🔥 ' + s.streak + ' days' : '') + '\n' + location.href.split('#')[0] + '#daily';
      var copy = function () { if (navigator.clipboard) navigator.clipboard.writeText(txt).then(function () { H.toast('Result copied'); }, function () { window.prompt('Copy your result', txt); }); else window.prompt('Copy your result', txt); };
      if (navigator.share && matchMedia('(pointer: coarse)').matches) navigator.share({ text: txt }).catch(function (e) { if (e && e.name !== 'AbortError') copy(); }); else copy();
    }
    function check() {
      var inp = $('#dlin', app), t = inp.value.trim(), m = T.mark(t, q.ans);
      if (m.is === 'right') {
        upd(function (r) { r.ok = true; }); H.touchDay(); inp.value = '';
        var s = T.stats(T.load(), day); note = ['ok', 'Correct! Solved in ' + clock(rec().s) + '.' + (s.streak > 1 ? ' 🔥 ' + s.streak + '-day streak.' : '')];
        levels(); stats(); card(); return;
      }
      if (m.is === 'wrong') {
        var again = (rec().w || []).some(function (x) { var v = T.mark(x, q.ans).v; return Math.abs(v - m.v) <= 1e-9 * Math.max(1, Math.abs(v)); });
        if (again) note = ['am', 'You’ve already tried that value, so it doesn’t cost a try.'];
        else {
          upd(function (r) { r.w = (r.w || []).concat([t.slice(0, 60)]); });
          var n = rec().w.length; note = ['bad', (m.sign ? 'Right size, wrong sign.' : 'Not quite.') + (n < T.TRIES ? ' The solution unlocks after ' + plural(T.TRIES - n, 'more wrong answer') + '.' : '')];
        }
      } else note = ['am', H.esc(m.is === 'rounded' ? 'That’s right as a rounded decimal, but give the exact answer. This didn’t cost a try.' : m.is === 'brackets' ? 'So close: as typed, that reads differently. Put brackets round the whole power, like e^(1/2). This didn’t cost a try.' : m.msg)];
      levels(); card(true); inp = $('#dlin', app); if (inp) inp.select();
    }

    function onClick(e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.hasAttribute('data-k')) {
        var i = $('#dlin', app), k = b.getAttribute('data-k'), a = i.selectionStart, z = i.selectionEnd; i.focus();
        i.value = i.value.slice(0, a) + k + i.value.slice(z); i.setSelectionRange(a + k.length, a + k.length); read();
      } else if (b.id === 'dlhint') { upd(function (r) { r.h = true; }); card(); }
      else if (b.id === 'dlgive') { if (user()) { upd(function (r) { r.g = true; }); note = null; levels(); card(); } }
      else if (b.id === 'dlshare') share();
      else if (b.id === 'dlnew') { if (location.hash === '#daily') location.reload(); else location.hash = 'daily'; }
    }
    function onSubmit(e) { if (e.target.id === 'dlform') { e.preventDefault(); check(); } }
    function onInput(e) { if (e.target.id === 'dlin') read(); }
    app.addEventListener('click', onClick); app.addEventListener('submit', onSubmit); app.addEventListener('input', onInput);
    function onHide() { if (document.visibilityState === 'hidden') keepTime(); }
    document.addEventListener('visibilitychange', onHide); window.addEventListener('pagehide', keepTime);

    var shown = '';
    function tick() {
      if (document.visibilityState === 'visible') { var t = $('#dltime', app); if (t) { secs++; t.textContent = clock((rec().s || 0) + secs); } }
      var nx = T.today() !== day ? '<button type="button" class="btn sm primary" id="dlnew">A new integral is out</button>' : 'Next one in ' + untilNext();
      if (nx !== shown) { shown = nx; $('#dlnext', app).innerHTML = nx; }
    }
    var iv = setInterval(tick, 1000);
    /* sign-in: redraw when it changes, so the solution appears (or goes) without a reload */
    (function cloud(n) {
      if (gone) return;
      if (!window.ttSave || !ttSave.cloud) { if (n < 40) setTimeout(function () { cloud(n + 1); }, 500); else { cloudErr = true; card(); } return; }
      ttSave.cloud.sdk().then(function () { ttCloudSDK.onUser(function () { if (gone) return; cloudReady = true; card(document.activeElement && document.activeElement.id === 'dlin'); }); }, function () { cloudErr = true; if (!gone) card(); });
    })(0);

    levels(); card(); stats(); tick(); secs = 0;
    return function () { gone = true; clearInterval(iv); keepTime(); app.removeEventListener('click', onClick); app.removeEventListener('submit', onSubmit); app.removeEventListener('input', onInput);
      document.removeEventListener('visibilitychange', onHide); window.removeEventListener('pagehide', keepTime); };
  }
  window.TTDailyPage = { page: page, banner: banner };
})();
