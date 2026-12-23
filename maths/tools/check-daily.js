/* Part 2 of check-daily.py (it runs this): the answer reader. With --dump it prints the bank as JSON instead. */
const fs = require('fs'), path = require('path'), vm = require('vm');
globalThis.window = globalThis;
for (const f of ['../data/daily.js', '../js/daily-core.js']) vm.runInThisContext(fs.readFileSync(path.join(__dirname, f), 'utf8'));
const D = TTDaily, all = D.LEVELS.flatMap(l => D.bank(l.id).map((q, i) => Object.assign({ id: l.id + (i + 1) }, q)));
if (process.argv[2] === '--dump') { fs.writeFileSync(1, JSON.stringify(all.map(q => Object.assign({ v: D.value(q.ans) }, q)))); process.exit(); }
let bad = 0, n = 0;
const want = (typed, ans, is) => { n++; const r = D.mark(typed, ans); if (r.is !== is) { bad++; console.log(`  "${typed}" for ${ans}: got ${r.is}${r.msg ? ' (' + r.msg + ')' : ''}, wanted ${is}`); } };
/* one answer, many correct ways to write it */
const same = {
  '\\frac{26}{15}': ['26/15', '1 11/15', '52/30', '1+11/15', '= 26/15', 'I = 26/15', '\\frac{26}{15}', '1\\frac{11}{15}', '26 ÷ 15', '(26)/(15)', '\\dfrac{26}{15}', '26⁄15', '26/15.', 'answer: 26/15', '1.7333333333333333'],
  '2\\ln 2': ['2ln2', 'ln4', 'ln 4', '2 ln(2)', '2*ln(2)', 'ln(2^2)', 'ln2²', '2In2', '2 In 2', 'ln|4|', '2log2', 'log_e 4', '-2ln(1/2)', '-ln(1/4)', '-ln 1/4', 'ln2+ln2', '4ln√2', '\\ln 4', '2\\ln\\left(2\\right)', '2 x ln2', 'ln 8 - ln 2', 'ln(8/2)', '2ln2 = ln4', '2 × ln 2'],
  '\\frac{1}{2}\\ln 3': ['1/2ln3', '½ln3', '1/2 ln 3', 'ln3/2', 'ln(3)/2', '0.5ln3', 'ln√3', 'ln(3^(1/2))', 'ln sqrt 3', '(ln 3)/2', '-1/2 ln(1/3)', 'ln 9 / 4', '.5 ln 3', '\\tfrac12\\ln3'],
  '\\frac{\\sqrt{2}}{2}': ['√2/2', '1/√2', '1/sqrt2', 'sqrt(2)/2', 'sqrt(1/2)', '2^(-1/2)', '2^-0.5', 'root 2 / 2', 'square root of 2 over 2', 'sin(pi/4)', 'cos 45π/180', '\\frac{1}{\\sqrt2}', '√½', '1/2√2'],
  '\\frac{\\pi\\sqrt{3}}{9}': ['π√3/9', 'pi/(3√3)', 'π/3√3', 'sqrt3 pi/9', '√3π/9', '(√3/9)π', 'pi sqrt(3) / 9', '1/9 π√3', '\\frac{\\pi}{3\\sqrt{3}}', 'π/√27'],
  '\\ln(1+\\sqrt{2})': ['ln(1+√2)', 'ln(√2+1)', '-ln(√2-1)', 'arsinh1', 'arsinh(1)', 'sinh^-1(1)', 'sinh⁻¹ 1', 'arcsinh 1', 'asinh(1)', 'ln|1+√2|', '1/2 ln(3+2√2)', 'arcosh √2', 'cosh⁻¹(√2)', '\\ln\\left(1+\\sqrt{2}\\right)'],
  '\\frac{e^2+1}{4}': ['(e^2+1)/4', '1/4(e²+1)', 'e²/4+1/4', '0.25e^2+0.25', '¼(e²+1)', '(1+e^2)/4', '(exp(2)+1)/4', '\\frac14(e^2+1)', '\\frac{1}{4}e^{2}+\\frac{1}{4}', 'e^2/4 + 1/4', '(1+E^2)/4', '1/4 + e**2/4'],
  '2-\\frac{5}{e}': ['2-5/e', '2-5e^-1', '2-5e^(-1)', '2−5e⁻¹', '(2e-5)/e', '-5/e+2', '2 - 5exp(-1)'],
  '1-\\frac{\\pi}{4}': ['1-π/4', '(4-pi)/4', '1-0.25π', '1-¼π', '1/4(4-π)', '1 - arctan 1', '1-tan^-1(1)', '1-tan⁻¹1'],
  '\\frac{2}{\\ln 2}-\\frac{1}{(\\ln 2)^2}': ['2/ln2-1/(ln2)^2', '2/ln2 - 1/ln²2', '(2ln2-1)/(ln2)^2', '2/ln2-1/ln^2(2)', '(2ln2-1)/ln2^2', '(ln4-1)/(ln 2)²'],
  '\\ln\\frac{4}{3}': ['ln(4/3)', 'ln4/3', 'ln4-ln3', '2ln2-ln3', '-ln(3/4)', 'ln 4/3', 'ln(1 1/3)', '-ln0.75', '-ln .75', 'ln\\frac43'],
  '\\frac{e^{\\pi/2}+1}{2}': ['(e^(π/2)+1)/2', '½(1+e^(pi/2))', '1/2 e^(π/2) + 1/2', '(1+√(e^π))/2'],
  '-\\frac{52}{5}': ['-52/5', '-10.4', '-10 2/5', '−10⅖', '-(52/5)', '10.4*-1'], '120': ['120', '120.0', '1.2*100', '2^3*15'], '-4': ['-4', '−4', '- 4', '(-4)']
};
Object.keys(same).forEach(a => same[a].forEach(t => want(t, a, 'right')));
want('1.73', '\\frac{26}{15}', 'rounded'); want('1.733333333', '\\frac{26}{15}', 'rounded'); want('0.785', '\\frac{\\pi}{4}', 'rounded'); want('0.25*3.14159', '\\frac{\\pi}{4}', 'rounded'); want('26/15 = 1.733', '\\frac{26}{15}', 'right');
want('1.7', '\\frac{26}{15}', 'wrong'); want('-26/15', '\\frac{26}{15}', 'wrong'); want('√3/2', '\\sqrt{\\frac{3}{2}}', 'wrong'); want('26/15 = 2', '\\frac{26}{15}', 'wrong'); want('0', '2', 'wrong'); want('10', '1', 'wrong');
want('e^1/2', '\\sqrt{e}', 'brackets'); want('ln(3^1/2)', '\\frac{1}{2}\\ln 3', 'brackets'); want('e^1/2', '\\frac{e}{2}', 'right');
['', ' ', '26/', '(2', '2)', '2 + c', '26/15 + C', 'x', '2t', 'ln(-1)', '1/0', 'hello', '2 3', '*2', '|2', '\\frac{1}{'].forEach(t => want(t, '2', 'unclear'));
/* every answer in the bank: its own LaTeX is right, 1 bigger, 10% bigger and the opposite sign are wrong */
all.forEach(q => { want(q.ans, q.ans, 'right'); want('(' + q.ans + ')+1', q.ans, 'wrong'); want('1.1(' + q.ans + ')', q.ans, 'wrong'); want('-(' + q.ans + ')', q.ans, 'wrong');
  n++; const p = D.preview(q.ans); if (D.mark(p, q.ans).is !== 'right') { bad++; console.log('  preview of ' + q.id + ' reads differently: ' + p); }
  want(D.value(q.ans).toFixed(6), q.ans, Math.abs(D.value(q.ans) * 1e6 - Math.round(D.value(q.ans) * 1e6)) < 1e-6 ? 'right' : 'rounded'); });
/* the calendar: every question comes up once in 60 days, and the day turns over at midnight UK time */
D.LEVELS.forEach(l => { const s = new Set(); for (let i = 0; i < 60; i++) s.add(D.pick(D.addDays(D.START, i), l.id)); n++; if (s.size !== 60 || D.bank(l.id).length !== 60) { bad++; console.log('  level ' + l.id + ' does not cycle through 60'); } });
[['2027-07-01T22:59:00Z', '2027-07-01'], ['2027-07-01T23:00:00Z', '2027-07-02'], ['2027-01-01T23:59:00Z', '2027-01-01'], ['2027-01-02T00:00:00Z', '2027-01-02']].forEach(([t, d]) => { n++; if (D.today(new Date(t)) !== d) { bad++; console.log('  wrong UK day for ' + t); } });
/* KaTeX can draw all of it */
const katex = require('../katex/katex.min.js');
all.forEach(q => [q.q, q.ans].concat(q.steps.map(s => s.m), [q.hint].concat(q.steps.map(s => s.t)).flatMap(t => (t.match(/\$[^$]*\$/g) || []).map(x => x.slice(1, -1)))).forEach(t => { n++; try { katex.renderToString(t); } catch (e) { bad++; console.log('  ' + q.id + ' KaTeX: ' + e.message); } }));
all.forEach(q => [q.hint].concat(q.steps.map(s => s.t)).forEach(t => { if ((t.match(/\$/g) || []).length % 2) { bad++; console.log('  ' + q.id + ' unmatched $: ' + t); } }));
console.log(`Answer reader: ${n} checks, ${bad} problem${bad === 1 ? '' : 's'}`);
process.exit(bad ? 1 : 0);
