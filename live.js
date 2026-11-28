/* TrainTanmay live sources.
   No exam question is stored on this site. Every question is shown straight from the place that
   publishes it (the exam board, UAT-UK, PMT, Madas Maths, Mr Further Maths), fetched by your browser
   when you open it. This file draws that "live paper" card for every app.

   ttLive.card({url, page, ms, msPage, q, source, title, embed})  -> HTML string
     url      the official PDF                    page    page the question starts on (optional)
     ms       mark scheme / answers PDF (optional) msPage  page in the mark scheme (optional)
     q        question label, e.g. "3(b)"          source  who publishes it, e.g. "Pearson Edexcel"
     embed    false when the source does not allow being shown inside another site (Pearson)
     frame    false: never show the whole PDF inside the page (question pages, where a scrolling paper is no use)
     alt      {url, label} a second place the same paper lives, e.g. the exam board's official copy */
(function () {
  if (window.ttLive) return;
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var at = function (url, page) { return url ? url.split('#')[0] + (page ? '#page=' + page : '') : ''; };
  var host = function (url) { try { return new URL(url).hostname.replace(/^www\./, ''); } catch (e) { return ''; } };
  /* phones and tablets can't show a PDF inside a page, so they get a big button instead */
  var canEmbed = function () { return !matchMedia('(pointer:coarse)').matches && innerWidth >= 760; };

  var css = document.createElement('style');
  css.textContent =
    '.ttl{border:1px solid var(--ttl-line,rgba(128,128,128,.28));border-radius:14px;overflow:hidden;background:var(--ttl-bg,transparent)}' +
    '.ttl-h{display:flex;flex-wrap:wrap;gap:8px 12px;align-items:center;justify-content:space-between;padding:12px 14px}' +
    '.ttl-h b{font-size:1rem}.ttl-h small{display:block;opacity:.7;font-size:.8rem;margin-top:2px}' +
    '.ttl-b{display:flex;flex-wrap:wrap;gap:8px}' +
    '.ttl-b a{display:inline-flex;align-items:center;gap:6px;font:inherit;font-size:.88rem;font-weight:600;padding:8px 12px;border-radius:10px;text-decoration:none;border:1px solid rgba(128,128,128,.35);color:inherit;background:transparent}' +
    '.ttl-b a.p{background:var(--ttl-acc,#1f5fbf);border-color:var(--ttl-acc,#1f5fbf);color:#fff}' +
    '.ttl-b a:hover{filter:brightness(1.06)}.ttl-b a:focus-visible{outline:3px solid #5b9cff;outline-offset:2px}' +
    '.ttl iframe{display:block;width:100%;height:min(78vh,900px);border:0;border-top:1px solid rgba(128,128,128,.22);background:#fff}' +
    '.ttl-n{padding:10px 14px;border-top:1px solid rgba(128,128,128,.22);font-size:.82rem;opacity:.75}' +
    '.ttl-tap{display:block;margin:0 14px 14px;padding:16px;border-radius:12px;text-align:center;font-weight:700;text-decoration:none;background:var(--ttl-acc,#1f5fbf);color:#fff}';
  document.head.appendChild(css);

  function card(o) {
    o = o || {};
    if (!o.url) return '<div class="ttl"><div class="ttl-h"><span><b>' + (o.q ? 'Question ' + esc(o.q) + ' · ' : '') + 'no direct link to this paper</b><small>' + (o.home ? 'Find “' + esc(o.title || 'it') + '” on ' + esc(o.source || host(o.home)) + ', or ask your teacher for a copy.' : 'Ask your teacher for a copy.') + '</small></span>' +
      (o.home ? '<span class="ttl-b"><a class="p" href="' + esc(o.home) + '" target="_blank" rel="noopener">Go to ' + esc(o.source || host(o.home)) + ' ↗</a></span>' : '') + '</div></div>';
    var src = o.source || host(o.url), qp = at(o.url, o.page), ms = at(o.ms, o.msPage);
    var label = (o.q ? 'Question ' + esc(o.q) : esc(o.title || 'Paper')) + (o.page ? ' · page ' + o.page : '');
    var embed = o.embed !== false && o.frame !== false && canEmbed();
    var h = '<div class="ttl"><div class="ttl-h"><span><b>' + label + '</b><small>' + (o.q && o.title ? esc(o.title) + ' · ' : '') + 'Live from ' + esc(src) + '</small></span>' +
      '<span class="ttl-b"><a class="p" href="' + esc(qp) + '" target="_blank" rel="noopener" data-ttview="' + esc(o.title || 'Paper') + '" data-src="' + esc(src) + '">Open paper</a>' +
      (ms ? '<a href="' + esc(ms) + '" target="_blank" rel="noopener" data-ttview="' + esc((o.title || 'Paper') + ' · ' + (o.msLabel || 'mark scheme')) + '" data-src="' + esc(src) + '">' + esc(o.msLabel || 'Mark scheme') + '</a>' : '') +
      (o.alt ? '<a href="' + esc(at(o.alt.url, o.page)) + '" target="_blank" rel="noopener">' + esc(o.alt.label) + ' ↗</a>' : '') + '</span></div>';
    if (o.why && o.frame !== false) h += '<div class="ttl-n">' + esc(o.why) + '</div>';
    if (embed) h += '<iframe loading="lazy" src="' + esc(qp + (o.page ? '&' : '#') + 'navpanes=0&view=FitH') + '" title="' + esc(label) + ' from ' + esc(src) + '"></iframe>';
    else if (o.frame === false) h += '<div class="ttl-n">' + (o.why ? esc(o.why) + ' ' : 'This question couldn\'t be cut out of the paper on its own. ') + 'Open the paper' + (o.page ? ' (page ' + o.page + ')' : '') + ' and find question ' + esc(o.q || '') + '.</div><a class="ttl-tap" href="' + esc(qp) + '" target="_blank" rel="noopener" data-ttview="' + esc(o.title || 'Paper') + '" data-src="' + esc(src) + '">Open the paper</a>';
    else if (o.embed === false) h += '<div class="ttl-n">' + esc(src) + ' doesn\'t let other sites show its papers, so it opens in a new tab' + (o.page ? ' at page ' + o.page : '') + '.</div>';
    else h += '<a class="ttl-tap" href="' + esc(qp) + '" target="_blank" rel="noopener">Tap to open ' + (o.q ? 'question ' + esc(o.q) : 'the paper') + (o.page ? ' (page ' + o.page + ')' : '') + '</a>';
    return h + '</div>';
  }
  window.ttLive = { card: card, at: at, esc: esc };

  /* Back button = the pop-up's ×.
     Each pop-up (paper viewer, exam, worked solutions, data sheet, menu) adds one step to the browser
     history while it is open, with the same address. Pressing Back (phone back gesture, mouse back
     button, browser arrow) then only removes that step: the pop-up gets onBack() and closes itself
     (an exam asks "Leave the exam?" instead), and the page underneath doesn't change.
       h = ttBack.open(onBack)   when a pop-up opens
       ttBack.done(h, then)      when it closes some other way (×, Esc); `then` runs once the history step is gone */
  var stack = [], skips = [];
  function bOpen(onBack) {
    var h = { id: 'ov' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7), onBack: onBack };
    try { history.pushState({ ttov: h.id }, ''); } catch (e) {}
    stack.push(h); return h;
  }
  function bDone(h, then) {
    var i = stack.indexOf(h); if (i >= 0) stack.splice(i, 1);
    if (h && i >= 0 && history.state && history.state.ttov === h.id) { skips.push(then || null); history.back(); }
    else if (then) then();
  }
  window.addEventListener('popstate', function (e) {
    if (skips.length) { var f = skips.shift(); if (f) f(); return; }
    var top = stack[stack.length - 1]; if (!top) return;
    if (e.state && e.state.ttov === top.id) return; // went forward onto this pop-up's own step
    stack.pop(); try { top.onBack(); } catch (er) {}
  });
  window.ttBack = { open: bOpen, done: bDone, isOpen: function () { return stack.length > 0; } };

  /* YouTube videos play inside the page.
     The video stays on YouTube: the page shows YouTube's own player (the privacy-enhanced one from
     youtube-nocookie.com), so nothing is copied onto this site and the channel still gets the view.
       ttYT.parse(url)        {id, list, start} for a YouTube video or playlist link, otherwise null
       ttYT.frame(o)          the player as an <iframe> that fills its box; o = {id, list, start, title} or {u: url, title}
       ttYT.watch(o)          the same video's address on youtube.com, for a "Watch on YouTube" button
       ttYT.open(o, fromEl)   plays it in a pop-up; ×, Esc, a tap outside or Back closes it
     Every link to a YouTube video or playlist on the site opens in that pop-up instead of a new tab.
     Ctrl/⌘-click still opens YouTube, and links marked data-yt-out (the "Watch on YouTube" buttons) always do.
     Some channels don't allow their videos to play on other sites: YouTube's player then says so and links to the video. */
  var secs = function (t) {
    if (!t) return 0; if (/^\d+$/.test(t)) return +t;
    var m = String(t).match(/^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?$/);
    return m ? (+m[1] || 0) * 3600 + (+m[2] || 0) * 60 + (+m[3] || 0) : 0;
  };
  function ytParse(u) {
    var url; try { url = new URL(u, location.href); } catch (e) { return null; }
    var h = url.hostname.replace(/^(www\.|m\.)/, ''), q = url.searchParams, id = null, m;
    if (h === 'youtu.be') id = url.pathname.slice(1);
    else if (h === 'youtube.com' || h === 'youtube-nocookie.com') id = q.get('v') || ((m = url.pathname.match(/^\/(?:embed|shorts|live)\/([\w-]+)/)) && m[1]);
    else return null;
    if (!/^[\w-]{11}$/.test(id || '') || id === 'videoseries') id = null;
    var list = q.get('list'); if (!/^[\w-]+$/.test(list || '')) list = null;
    return id || list ? { id: id, list: list, start: secs(q.get('t') || q.get('start')) } : null;
  }
  var ytNorm = function (o) {
    o = o || {}; if (o.id || o.list || !o.u) return o;
    var p = ytParse(o.u) || {}; p.title = o.title; p.by = o.by; if (o.start) p.start = o.start; return p;
  };
  function ytWatch(o) {
    o = ytNorm(o);
    return o.id ? 'https://www.youtube.com/watch?v=' + o.id + (o.list ? '&list=' + o.list : '') + (o.start ? '&t=' + o.start + 's' : '')
      : o.list ? 'https://www.youtube.com/playlist?list=' + o.list : 'https://www.youtube.com/';
  }
  function ytFrame(o) {
    o = ytNorm(o);
    var src = 'https://www.youtube-nocookie.com/embed/' + (o.id ? o.id + '?' + (o.list ? 'list=' + o.list + '&' : '') : 'videoseries?list=' + o.list + '&') +
      'autoplay=1&rel=0&playsinline=1' + (o.start ? '&start=' + (+o.start | 0) : '');
    return '<iframe class="tty-f" src="' + esc(src) + '" title="' + esc(o.title || 'YouTube video') + '" allow="autoplay; encrypted-media; picture-in-picture; fullscreen; web-share" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>';
  }

  var ycss = document.createElement('style');
  ycss.textContent =
    '.tty-f{position:absolute;inset:0;display:block;width:100%;height:100%;border:0;background:#000}' +
    '.tty-back{position:fixed;inset:0;z-index:100002;display:grid;place-items:center;padding:16px;background:rgba(5,10,20,.78);animation:ttyF .25s ease both}' +
    '@keyframes ttyF{from{opacity:0}}@keyframes ttyU{from{opacity:0;transform:translateY(14px) scale(.97)}}' +
    '.tty{width:min(960px,100%,calc((100vh - 140px) * 16 / 9));min-width:min(300px,100%);background:var(--surface,#fff);color:var(--ink,#111);border-radius:14px;overflow:hidden;box-shadow:0 20px 60px rgba(0,0,0,.45);animation:ttyU .35s cubic-bezier(.2,.9,.25,1.05) both}' +
    '.tty-v{position:relative;aspect-ratio:16/9;background:#000}' +
    '.tty-b{display:flex;flex-wrap:wrap;gap:10px;align-items:center;padding:10px 14px}' +
    '.tty-b b{flex:1;min-width:min(200px,100%);font-size:.95rem;line-height:1.3}' +
    '.tty-b a,.tty-b button{display:inline-flex;align-items:center;gap:6px;font:inherit;font-size:.88rem;font-weight:600;padding:8px 12px;border-radius:10px;text-decoration:none;border:1px solid rgba(128,128,128,.35);color:inherit;background:transparent;cursor:pointer}' +
    '.tty-b .tty-x{font-size:1.3rem;line-height:1;padding:6px 12px}' +
    '.tty-b a:focus-visible,.tty-b button:focus-visible{outline:3px solid #5b9cff;outline-offset:2px}' +
    '.tty-n{padding:0 14px 12px;font-size:.8rem;opacity:.72}' +
    '@media (prefers-reduced-motion:reduce){.tty-back,.tty{animation:none}}';
  document.head.appendChild(ycss);

  function ytOpen(o, from) {
    o = ytNorm(o); if (!o.id && !o.list) return;
    var back = document.createElement('div'); back.className = 'tty-back';
    back.innerHTML = '<div class="tty" role="dialog" aria-modal="true" aria-label="' + esc(o.title || 'YouTube video') + '">' +
      '<div class="tty-v">' + ytFrame(o) + '</div>' +
      '<div class="tty-b"><b>' + esc(o.title || (o.id ? 'YouTube video' : 'YouTube playlist')) + '</b>' +
      '<a href="' + esc(ytWatch(o)) + '" target="_blank" rel="noopener" data-yt-out>Watch on YouTube ↗</a>' +
      '<button type="button" class="tty-x" aria-label="Close video">&times;</button></div>' +
      '<div class="tty-n">Playing from YouTube' + (o.by ? ' · ' + esc(o.by) : '') + '. If it won\'t play here, its channel only lets it play on YouTube: use Watch on YouTube.</div></div>';
    document.body.appendChild(back);
    var gone = false, hb = window.ttBack ? ttBack.open(function () { shut(true); }) : null;
    function kd(e) { if (e.key === 'Escape') { e.stopPropagation(); shut(); } }
    function shut(viaBack) {
      if (gone) return; gone = true;
      document.removeEventListener('keydown', kd, true); back.remove();
      if (hb && !viaBack) ttBack.done(hb);
      if (from && from.focus) try { from.focus({ preventScroll: true }); } catch (e) {}
    }
    document.addEventListener('keydown', kd, true);
    back.addEventListener('click', function (e) { if (e.target === back || e.target.closest('.tty-x')) shut(); });
    back.querySelector('.tty-x').focus();
    return shut;
  }

  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest && e.target.closest('a[href]'); if (!a || a.hasAttribute('data-yt-out')) return;
    var o = ytParse(a.href); if (!o) return;
    e.preventDefault();
    o.title = a.getAttribute('data-yt') || ((a.querySelector('b') || a).textContent || '').trim();
    o.by = a.getAttribute('data-by') || '';
    ytOpen(o, a);
  });
  window.ttYT = { parse: ytParse, frame: ytFrame, watch: ytWatch, open: ytOpen };
})();
