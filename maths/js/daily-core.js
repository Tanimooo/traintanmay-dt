/* Daily Integral, the parts with no page of their own: which question is today's, reading and marking a typed answer,
   and what has been saved. Used by the Maths page (js/daily.js), the start screen pop-up (../../daily-pop.js)
   and the checks in tools/. No network, no sign-in: the page decides who may open a solution. */
(function (root) {
  'use strict';
  var KEY = 'tt-maths-daily-v1', START = '2026-12-23', N = 60, TRIES = 5;
  var LEVELS = [
    { id: 'E', name: 'Easy', sub: 'AS level', dot: '\uD83D\uDFE2', step: 7, off: 0 },
    { id: 'M', name: 'Medium', sub: 'Full A level', dot: '\uD83D\uDFE1', step: 11, off: 0 },
    { id: 'H', name: 'Hard', sub: 'Core Pure', dot: '\uD83D\uDD34', step: 13, off: 0 }
  ];

  /* ---- the day: changes at midnight UK time, whatever the device's own time zone is ---- */
  function today(now) {
    var p = {};
    new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', year: 'numeric', month: '2-digit', day: '2-digit' })
      .formatToParts(now || new Date()).forEach(function (x) { p[x.type] = x.value; });
    return p.year + '-' + p.month + '-' + p.day;
  }
  function num(day) { return Date.parse(day + 'T00:00:00Z') / 864e5; }
  function addDays(day, n) { return new Date((num(day) + n) * 864e5).toISOString().slice(0, 10); }
  function number(day) { return num(day) - num(START) + 1; }

  /* ---- the bank (data/daily.js) ---- */
  function sum(f) { // brackets round an integrand with more than one term
    for (var i = 0, d = 0; i < f.length; i++) { if (/[{(]/.test(f[i])) d++; else if (/[})]/.test(f[i])) d--; else if (!d && i && /[+-]/.test(f[i])) return '\\left(' + f + '\\right)'; }
    return f;
  }
  function tidy(t, a, b) {
    return t.replace(/«(?:([a-z]);([^;»]*);([^;»]*);)?([^»]*)»/g, function (_, v, p, q, f) { return '\\int_{' + (v ? p : a) + '}^{' + (v ? q : b) + '} ' + sum(f) + '\\,d' + (v || 'x'); })
      .replace(/‹(?:([^;›]*);([^;›]*);)?([^›]*)›/g, function (_, p, q, F) { return '\\left[' + F + '\\right]_{' + (p === undefined ? a : p) + '}^{' + (q === undefined ? b : q) + '}'; })
      .replace(/\\(arsinh|arcosh|artanh|sech)(?![a-z])/g, '\\operatorname{$1}');
  }
  var parsed = {};
  function bank(level) {
    if (parsed[level]) return parsed[level];
    return parsed[level] = root.DAILY_BANK[level].trim().split(/\n\s*\n/).map(function (b) {
      var L = b.split('\n'), h = L[0].split(';'), a = h[0], z = h[1];
      return { a: a, b: z, f: tidy(h[2], a, z), ans: h[3], hint: tidy(h.slice(4).join(';'), a, z), q: tidy('«' + h[2] + '»', a, z),
        steps: L.slice(1).map(function (s) { var m = s.match(/^(.*?) @(\d*) (.*)$/); return { t: tidy(m[1], a, z), k: m[2] || '', m: tidy(m[3], a, z) }; }) };
    });
  }
  function pick(day, level) {
    var l = LEVELS.filter(function (x) { return x.id === level; })[0], n = number(day) - 1;
    return bank(level)[(((n * l.step + l.off) % N) + N) % N]; // the step shares no factor with 60, so all 60 come up before any repeat
  }

  /* ---- reading an answer ----
     Any correct form is accepted: the typed text is read as maths, worked out, and compared with the exact answer.
     Handles 26/15, 1 11/15, 2ln2, ln4, ½ln3, π/4, pi/4, √2/2, 1/sqrt2, e^2, e², 2e^(-1), arsinh1, sin⁻¹, LaTeX, and so on. */
  var FN = { arcsinh: Math.asinh, arccosh: Math.acosh, arctanh: Math.atanh, arsinh: Math.asinh, arcosh: Math.acosh, artanh: Math.atanh,
    asinh: Math.asinh, acosh: Math.acosh, atanh: Math.atanh, arcsin: Math.asin, arccos: Math.acos, arctan: Math.atan, asin: Math.asin, acos: Math.acos, atan: Math.atan,
    sinh: Math.sinh, cosh: Math.cosh, tanh: Math.tanh, cosech: function (x) { return 1 / Math.sinh(x); }, csch: function (x) { return 1 / Math.sinh(x); },
    sech: function (x) { return 1 / Math.cosh(x); }, coth: function (x) { return 1 / Math.tanh(x); }, sin: Math.sin, cos: Math.cos, tan: Math.tan,
    cosec: function (x) { return 1 / Math.sin(x); }, csc: function (x) { return 1 / Math.sin(x); }, sec: function (x) { return 1 / Math.cos(x); }, cot: function (x) { return 1 / Math.tan(x); },
    sqrt: Math.sqrt, cbrt: Math.cbrt, exp: Math.exp, abs: Math.abs, ln: Math.log, log: Math.log10 };
  var INV = { sin: 'arcsin', cos: 'arccos', tan: 'arctan', sinh: 'arsinh', cosh: 'arcosh', tanh: 'artanh' };
  var NAMES = Object.keys(FN).concat(['pi', 'e']).sort(function (a, b) { return b.length - a.length; });
  var SUP = { '⁰': 0, '¹': 1, '²': 2, '³': 3, '⁴': 4, '⁵': 5, '⁶': 6, '⁷': 7, '⁸': 8, '⁹': 9, '⁻': '-', '⁺': '+', 'ᐟ': '/', '⸍': '/' };
  var FRAC = { '½': '1/2', '⅓': '1/3', '⅔': '2/3', '¼': '1/4', '¾': '3/4', '⅕': '1/5', '⅖': '2/5', '⅗': '3/5', '⅘': '4/5', '⅙': '1/6', '⅚': '5/6', '⅛': '1/8', '⅜': '3/8', '⅝': '5/8', '⅞': '7/8' };

  function braces(s, i) { // s[i] is "{": returns [inside, index after "}"]
    for (var d = 0, j = i; j < s.length; j++) { if (s[j] === '{') d++; else if (s[j] === '}' && !--d) return [s.slice(i + 1, j), j + 1]; }
    throw new Error('A bracket is missing.');
  }
  function unlatex(s) {
    var m;
    while ((m = /\\[dt]?frac\s*/.exec(s))) {
      var i = m.index + m[0].length, part = [];
      for (var k = 0; k < 2; k++) {
        while (s[i] === ' ') i++;
        if (s[i] === '{') { var r = braces(s, i); part.push(r[0]); i = r[1]; }
        else { var t = /^\\[a-z]+|^./.exec(s.slice(i)); if (!t) throw new Error('That fraction is not finished.'); part.push(t[0]); i += t[0].length; }
      }
      var pre = s.slice(0, m.index), whole = /^\s*\d+\s*$/.test(part[0]) && /^\s*\d+\s*$/.test(part[1]) && /(^|[^\d.^_])\d+\s*$/.test(pre);
      s = whole ? pre.replace(/(\d+)\s*$/, '($1+' + part[0] + '/' + part[1] + ')') + s.slice(i) : pre + '((' + part[0] + ')/(' + part[1] + '))' + s.slice(i);
    }
    while ((m = /\\sqrt\s*\[\s*(\d+)\s*\]\s*\{/.exec(s))) {
      var b = braces(s, m.index + m[0].length - 1);
      s = s.slice(0, m.index) + '((' + b[0] + ')^(1/' + m[1] + '))' + s.slice(b[1]);
    }
    return s.replace(/\\(?:operatorname|mathrm|text)\s*\{\s*([a-z]+)\s*\}/g, ' $1 ').replace(/\\(left|right|displaystyle|operatorname|mathrm|text|big|bigg|limits)(?![a-z])/g, '').replace(/\\[,;:! ]/g, ' ').replace(/\\(cdot|times)/g, '*').replace(/\\div/g, '/')
      .replace(/\\/g, '').replace(/\{/g, '(').replace(/\}/g, ')');
  }
  function clean(s) {
    s = String(s).normalize('NFC').toLowerCase().replace(/[$\u200b\u2061\u2062]/g, '').replace(/[\u00a0\u2009\u202f]/g, ' ');
    s = s.replace(/[−–—‒﹣－]/g, '-').replace(/[×·⋅∙∗•]/g, '*').replace(/[÷∕⁄／]/g, '/').replace(/[πп𝜋]/g, 'pi').replace(/∛/g, 'cbrt').replace(/√/g, 'sqrt').replace(/ℯ/g, 'e').replace(/[’`]/g, '');
    s = s.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺ᐟ⸍]+/g, function (t) { return '^(' + t.split('').map(function (c) { return SUP[c]; }).join('') + ')'; });
    s = s.replace(/(^|[^\d.^)])(\d+)\s*([½⅓⅔¼¾⅕⅖⅗⅘⅙⅚⅛⅜⅝⅞])/g, function (_, p, n, f) { return p + '(' + n + '+' + FRAC[f] + ')'; })
      .replace(/[½⅓⅔¼¾⅕⅖⅗⅘⅙⅚⅛⅜⅝⅞]/g, function (f) { return '(' + FRAC[f] + ')'; });
    s = unlatex(s).replace(/\[/g, '(').replace(/\]/g, ')').replace(/\*\*/g, '^');
    s = s.replace(/cube\s*root(\s*of)?/g, 'cbrt').replace(/square\s*root(\s*of)?|\broot(\s*of)?|sqroot|\bsqr(?!t)/g, 'sqrt').replace(/\bover\b|\bdivided by\b/g, '/').replace(/\btimes\b/g, '*').replace(/\bplus\b/g, '+').replace(/\bminus\b/g, '-');
    s = s.replace(/log_\(?e\)?/g, 'ln').replace(/(^|[^a-z])in(?=\s*[\d(.]|\s*\||\s*sqrt|\s*pi)/g, '$1ln'); // "In 2" typed with a capital i
    s = s.replace(/(\d),(?=\d{3}(\D|$))/g, '$1');
    s = s.replace(/(^|[^\d.\/^)\s])(\s*)(\d+)\s+(\d+)\s*\/\s*(\d+)(?![\d.])/g, '$1$2($3+$4/$5)'); // 1 11/15
    return s.replace(/[.;\s]+$/, '').trim();
  }
  function tokens(s) {
    var out = [], i = 0, m;
    while (i < s.length) {
      var r = s.slice(i);
      if ((m = /^\s+/.exec(r))) { i += m[0].length; if (/\d$/.test(s.slice(0, i - m[0].length)) && /^[\d.]/.test(s.slice(i))) throw new Error('Put a × or + between those two numbers.'); continue; }
      if ((m = /^(\d+(\.\d*)?|\.\d+)/.exec(r))) { out.push({ n: parseFloat(m[0]), s: m[0] }); i += m[0].length; continue; }
      if (/^[-+*\/^()|]/.test(r)) { out.push({ o: r[0] }); i++; continue; }
      var nm = NAMES.filter(function (x) { return r.indexOf(x) === 0; })[0];
      if (nm) { out.push(nm === 'pi' || nm === 'e' ? { c: nm } : { f: nm }); i += nm.length; continue; }
      if (r[0] === 'x' && out.length && /^x\s*[\d.(a-z]/.test(r)) { out.push({ o: '*' }); i++; continue; } // 2 x 3
      if (/^[a-z]/.test(r)) throw new Error(/^c\b/.test(r) ? 'This is a definite integral, so there is no + c.' : 'The answer is a number, so it can\u2019t contain \u201c' + r[0] + '\u201d.');
      throw new Error('I can\u2019t read \u201c' + r[0] + '\u201d.');
    }
    if (!out.length) throw new Error('Type an answer first.');
    return out;
  }
  /* o.arg  what a function without brackets takes: 1 = "ln 2", 2 = "ln 2π", 3 = "ln 3/2"
     o.root the same for √ (1 or 2)   o.tight  1/2√3 read as 1/(2√3)   o.pow  e^1/2 read as e^(1/2)   o.log  log means ln
     o.late ln 2^2 read as (ln 2)^2 */
  function parse(T, o) {
    var i = 0, bars = 0;
    function op(c) { return T[i] && T[i].o === c; }
    function starts() { var t = T[i]; return !!t && (t.n !== undefined || t.c || t.f || t.o === '(' || (t.o === '|' && !bars)); }
    function expr() {
      var a = term();
      while (op('+') || op('-')) { var s = T[i++].o; a = { k: s, a: a, b: term() }; }
      return a;
    }
    function signed(next) { if (op('-')) { i++; return { k: 'neg', a: signed(next) }; } if (op('+')) { i++; return signed(next); } return next(); }
    function product() { var a = signed(power); while (starts()) a = { k: 'i', a: a, b: power() }; return a; }
    function term() {
      var a = o.tight ? product() : signed(power);
      for (;;) {
        if (op('*') || op('/')) { var s = T[i++].o; a = { k: s, a: a, b: o.tight ? product() : signed(power) }; }
        else if (starts()) a = { k: 'i', a: a, b: power() };
        else return a;
      }
    }
    function power() {
      var a = atom();
      if (op('^')) { i++; var b = signed(power); while (o.pow && (op('/') || (starts() && T[i].f === undefined && T[i].o !== '('))) { if (op('/')) { i++; b = { k: '/', a: b, b: power() }; } else b = { k: 'i', a: b, b: power() }; } a = { k: '^', a: a, b: b }; }
      return a;
    }
    function bare(f) {
      var n = f === 'sqrt' || f === 'cbrt' ? o.root : o.arg, a = signed(n === 1 && (f === 'sqrt' || f === 'cbrt' || o.late) ? atom : power);
      while (n > 1 && ((starts() && T[i].f === undefined) || (n > 2 && op('/')))) { if (op('/')) { i++; a = { k: '/', a: a, b: power() }; } else a = { k: 'i', a: a, b: power() }; }
      return a;
    }
    function atom() {
      var t = T[i], a;
      if (!t) throw new Error('That looks unfinished.');
      if (t.n !== undefined) { i++; return { k: 'n', v: t.n, s: t.s }; }
      if (t.c) { i++; return { k: 'c', v: t.c }; }
      if (op('(')) { i++; var was = bars; bars = 0; a = expr(); bars = was; if (!op(')')) throw new Error('A closing bracket is missing.'); i++; return { k: '()', a: a }; }
      if (op('|')) { i++; bars++; a = expr(); if (!op('|')) throw new Error('A | is missing.'); i++; bars--; return { k: 'f', f: 'abs', a: a }; }
      if (t.f) {
        i++; var f = t.f, p = null;
        if (op('^')) { i++; p = signed(atom); if (val(p, o) === -1 && INV[f]) { f = INV[f]; p = null; } }
        if (op('(')) { i++; var w = bars; bars = 0; a = expr(); bars = w; if (!op(')')) throw new Error('A closing bracket is missing.'); i++; } else a = bare(f);
        a = { k: 'f', f: f, a: a };
        return p ? { k: '^', a: a, b: p } : a;
      }
      throw new Error(t.o === ')' ? 'There is a bracket too many.' : 'Something is missing next to \u201c' + t.o + '\u201d.');
    }
    var r = expr();
    if (i < T.length) throw new Error(op(')') ? 'There is a bracket too many.' : 'I can\u2019t read the end of that.');
    return r;
  }
  function val(t, o) {
    switch (t.k) {
      case 'n': return t.v;
      case 'c': return t.v === 'e' ? Math.E : Math.PI;
      case '()': return val(t.a, o);
      case 'neg': return -val(t.a, o);
      case 'f': return (t.f === 'log' && o.log ? Math.log : FN[t.f])(val(t.a, o));
      case '+': return val(t.a, o) + val(t.b, o);
      case '-': return val(t.a, o) - val(t.b, o);
      case '/': return val(t.a, o) / val(t.b, o);
      case '^': return Math.pow(val(t.a, o), val(t.b, o));
      default: return val(t.a, o) * val(t.b, o);
    }
  }
  /* back to LaTeX, so people can see how their typing was read */
  function tex(t) {
    var strip = function (x) { return x.k === '()' ? strip(x.a) : x; };
    switch (t.k) {
      case 'n': return t.s;
      case 'c': return t.v === 'pi' ? '\\pi ' : 'e';
      case '()': if (strip(t).k === '/' || /^[nc]$/.test(strip(t).k)) return tex(strip(t)); return '\\left(' + tex(strip(t)) + '\\right)';
      case 'neg': return '-' + tex(t.a);
      case 'f': if (t.f === 'sqrt') return '\\sqrt{' + tex(strip(t.a)) + '}'; if (t.f === 'cbrt') return '\\sqrt[3]{' + tex(strip(t.a)) + '}'; if (t.f === 'abs') return '\\left|' + tex(t.a) + '\\right|';
        return '\\operatorname{' + t.f + '}' + (/^[nc]$/.test(strip(t.a).k) ? ' ' + tex(strip(t.a)) : '\\left(' + tex(strip(t.a)) + '\\right)');
      case '/': return '\\frac{' + tex(strip(t.a)) + '}{' + tex(strip(t.b)) + '}';
      case '^': return '{' + (t.a.k === 'f' || (t.a.k === '()' && strip(t.a).k === '/') ? '\\left(' + tex(t.a) + '\\right)' : tex(t.a)) + '}^{' + tex(strip(t.b)) + '}';
      case '*': return tex(t.a) + '\\times ' + tex(t.b);
      case 'i': return tex(t.a) + (/^[\d.]/.test(tex(t.b)) ? '\\times ' : '\\,') + tex(t.b);
      default: return tex(t.a) + t.k + tex(t.b);
    }
  }
  var USUAL = { arg: 2, root: 1, tight: false, pow: false, log: false, late: false };
  function readings() { // every sensible way to read missing brackets, the usual one first
    var R = [USUAL];
    [false, true].forEach(function (pow) { [false, true].forEach(function (tight) { [1, 2, 3].forEach(function (arg) { [1, 2].forEach(function (rt) { [false, true].forEach(function (log) { [false, true].forEach(function (late) {
      R.push({ arg: arg, root: rt, tight: tight, pow: pow, log: log, late: late }); }); }); }); }); }); });
    return R;
  }
  var READ = readings();
  function split(text) {
    var s = clean(text).replace(/≈|≡/g, '=');
    if (/\+\s*(c|k)$/.test(s)) throw new Error('This is a definite integral, so there is no + c.');
    var p = s.split('=').map(function (x) { return x.trim(); }).filter(Boolean);
    if (p.length > 1 && /^(i|k|a|x|y|ans|answer|area|integral|total)$|^∫/.test(p[0])) p.shift();
    if (p.length === 1) p[0] = p[0].replace(/^(answer|ans)( is)?[:\s]\s*/, '');
    if (!p.length) throw new Error('Type an answer first.');
    return p;
  }
  function value(latexOrText) { return val(parse(tokens(clean(latexOrText)), USUAL), USUAL); }
  function near(a, b, r) { return Math.abs(a - b) <= r * Math.abs(b); }
  function markOne(s, ans) {
    var T = tokens(s), first = null, v0 = NaN, hit = '', dec = T.some(function (t) { return t.s && t.s.indexOf('.') >= 0; }), close = false;
    for (var i = 0; i < READ.length; i++) {
      var o = READ[i], t, v;
      try { t = parse(T, o); v = val(t, o); } catch (e) { if (!i) throw e; continue; }
      if (!i) { first = t; v0 = v; }
      if (near(v, ans, 2e-11)) { if (!o.pow) { hit = 'right'; first = t; break; } hit = hit || 'brackets'; }
      else if (near(v, ans, 1e-7) || (dec && near(v, ans, 5e-3) && s.replace(/^\D*0*\.?0*/, '').replace(/\D/g, '').length >= 3)) close = true;
    }
    if (hit) return { is: hit, tex: tex(first), v: v0 };
    if (close) return { is: 'rounded', tex: tex(first), v: v0 };
    if (!isFinite(v0)) return { is: 'unclear', msg: 'That doesn\u2019t work out to a number. Check for a square root or log of a negative number.' };
    return { is: 'wrong', sign: near(v0, -ans, 2e-11), tex: tex(first), v: v0 };
  }
  /* mark(typed, exact answer in LaTeX) -> { is: 'right' | 'wrong' | 'rounded' | 'brackets' | 'unclear', msg, tex, v }
     Only 'wrong' uses up a try. */
  function mark(text, ansTex) {
    try {
      var ans = value(ansTex), R = split(text).map(function (s) { return markOne(s, ans); });
      var get = function (k) { return R.filter(function (r) { return r.is === k; })[0]; };
      return get('wrong') || get('unclear') || get('right') || get('brackets') || get('rounded');
    } catch (e) { return { is: 'unclear', msg: e.message }; }
  }
  function preview(text) { try { var p = split(text); return p.map(function (s) { return tex(parse(tokens(s), USUAL)); }).join('='); } catch (e) { return ''; } }

  /* ---- what is saved: { d: { '2026-12-23': { E: { w: ['1/3', …wrong answers], s: seconds, h: hint used, ok: solved, g: opened the solution first } } } }
     Lives under tt-maths-, so "Save progress" and Google sync carry it with the rest of Maths. ---- */
  function load() { try { var o = JSON.parse(localStorage.getItem(KEY)); if (o && o.d) return o; } catch (e) {} return { d: {} }; }
  function store(o) { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {} }
  function solved(r) { return !!(r && r.ok && !r.g); }
  function dayDone(d) { return !!d && LEVELS.some(function (l) { return solved(d[l.id]); }); }
  function stats(o, day) {
    var days = Object.keys(o.d).filter(function (k) { return dayDone(o.d[k]); }).sort(), best = 0, run = 0, prev = null, set = {};
    days.forEach(function (k) { set[k] = 1; run = prev && num(k) - num(prev) === 1 ? run + 1 : 1; best = Math.max(best, run); prev = k; });
    var n = 0, d = set[day] ? day : addDays(day, -1);
    while (set[d]) { n++; d = addDays(d, -1); }
    var by = { E: 0, M: 0, H: 0 }, first = 0, full = 0;
    days.forEach(function (k) { var c = 0; LEVELS.forEach(function (l) { var r = o.d[k][l.id]; if (solved(r)) { by[l.id]++; c++; if (!(r.w || []).length) first++; } }); if (c === 3) full++; });
    return { streak: n, best: best, by: by, total: by.E + by.M + by.H, first: first, full: full, today: !!set[day] };
  }

  root.TTDaily = { KEY: KEY, LEVELS: LEVELS, TRIES: TRIES, N: N, START: START, today: today, addDays: addDays, number: number, bank: bank, pick: pick, mark: mark, value: value, preview: preview,
    load: load, store: store, solved: solved, dayDone: dayDone, stats: stats };
})(typeof window !== 'undefined' ? window : globalThis);
