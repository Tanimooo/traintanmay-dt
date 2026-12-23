#!/usr/bin/env python3
"""Checks the Daily Integral bank (maths/data/daily.js). Run after any change:  pip install mpmath && python3 maths/tools/check-daily.py

Reads the same LaTeX the page shows, with a parser of its own (separate from the site's), and checks numerically that
  - the integral, worked out by numerical integration, equals the stated answer
  - every line of every solution equals it too, integrals and [F] brackets included
  - every identity written with \\equiv holds
Then runs check-daily.js for the part that reads typed answers. Needs Node."""
import json, os, re, subprocess, sys
from mpmath import mp, mpf, quad, inf, linspace
import mpmath as M
mp.dps = 80
HERE = os.path.dirname(os.path.abspath(__file__))
FN = {'sin': M.sin, 'cos': M.cos, 'tan': M.tan, 'sec': M.sec, 'cot': M.cot, 'cosec': M.csc, 'ln': M.log, 'arctan': M.atan, 'arcsin': M.asin,
      'sinh': M.sinh, 'cosh': M.cosh, 'tanh': M.tanh, 'sech': M.sech, 'arsinh': M.asinh, 'arcosh': M.acosh, 'artanh': M.atanh}
TOK = re.compile(r'\\left|\\right|\\,d(?=[a-z])|\\,|\\[a-z]+|\d+(?:\.\d+)?|[a-z]|[-+/^_{}()\[\]]|\s+')

class P:
    def __init__(s, t):
        t = re.sub(r'\\operatorname\{(\w+)\}', r'\\\1', t)
        s.t, i = [], 0
        while i < len(t):
            m = TOK.match(t, i)
            if not m: raise ValueError('cannot read %r' % t[i:])
            i = m.end(); w = m.group()
            if w.strip() and w not in ('\\left', '\\right', '\\,'): s.t.append(w)
        s.i = 0
    def pk(s): return s.t[s.i] if s.i < len(s.t) else ''
    def nx(s): s.i += 1; return s.t[s.i - 1]
    def eat(s, w):
        if s.pk() != w: raise ValueError('wanted %r at %r' % (w, s.t[s.i:]))
        s.i += 1
    def all(s):
        r = s.expr()
        if s.pk(): raise ValueError('left over %r' % s.t[s.i:])
        return r
    def expr(s):
        a = s.term()
        while s.pk() in ('+', '-'):
            o, x, y = s.nx(), a, s.term()
            a = (lambda e, x=x, y=y: x(e) + y(e)) if o == '+' else (lambda e, x=x, y=y: x(e) - y(e))
        return a
    def starts(s): p = s.pk(); return bool(p) and p not in ('+', '-', '/', '^', '_', '}', ')', ']', '\\cdot', '\\times', '\\,d')
    def term(s):
        if s.pk() == '-': s.nx(); a = s.term(); return lambda e: -a(e)
        a = s.power()
        while True:
            if s.pk() in ('\\cdot', '\\times'): s.nx()
            elif s.pk() == '/': s.nx(); x, y = a, s.power(); a = lambda e, x=x, y=y: x(e) / y(e); continue
            elif not s.starts(): return a
            x, y = a, s.power(); a = lambda e, x=x, y=y: x(e) * y(e)
    def group(s):
        if s.pk() == '{': s.nx(); r = s.expr(); s.eat('}'); return r
        w = s.pk()
        if len(w) > 1 and w[0].isdigit(): s.t[s.i] = w[1:]; v = mpf(w[0]); return lambda e: v
        return s.atom()
    def power(s):
        a = s.atom()
        if s.pk() == '^': s.nx(); b = s.group(); return lambda e: M.power(a(e), b(e))
        return a
    def limits(s): s.eat('_'); a = s.group(); s.eat('^'); return a, s.group()
    def arg(s):  # sin 2x, ln(1+x): brackets, or factors up to the next function, operator or bracket
        if s.pk() == '(': return s.atom()
        a = s.power()
        while s.starts() and (s.pk() in ('\\frac', '\\pi', '\\sqrt') or s.pk()[0] != '\\') and s.pk() not in ('(', '['):
            x, y = a, s.power(); a = lambda e, x=x, y=y: x(e) * y(e)
        return a
    def atom(s):
        w = s.nx()
        if w[0].isdigit(): return lambda e: mpf(w)
        if w == '(': r = s.expr(); s.eat(')'); return r
        if w == '[':
            F = s.expr(); s.eat(']'); a, b = s.limits(); return lambda e: at(F, b(e), a(e)) - at(F, a(e), b(e))
        if w == '\\frac': a, b = s.group(), s.group(); return lambda e: a(e) / b(e)
        if w == '\\sqrt':
            n = lambda e: mpf(2)
            if s.pk() == '[': s.nx(); n = s.expr(); s.eat(']')
            a = s.group(); return lambda e: M.sqrt(a(e)) if n(e) == 2 else M.power(a(e), 1 / n(e))
        if w == '\\int':
            a, b = s.limits(); f = s.expr(); s.eat('\\,d'); v = s.nx(); return lambda e: integral(f, v, a(e), b(e))
        if w == '\\pi': return lambda e: +M.pi
        if w == '\\infty': return lambda e: inf
        if w == 'e': return lambda e: +M.e
        if w[0] == '\\' and w[1:] in FN:
            f, p = FN[w[1:]], None
            if s.pk() == '^': s.nx(); p = s.group()
            a = s.arg(); return (lambda e: f(a(e)) ** p(e)) if p else (lambda e: f(a(e)))
        if len(w) == 1 and w.isalpha():
            def look(e):
                if w not in e: raise KeyError(w)
                return e[w]
            return look
        raise ValueError('cannot read %r' % w)

class Env(dict): pass
def at(F, p, other):
    """F at an end point, or its limit there"""
    def go(p): return F({k: p for k in 'xut'})
    if p not in (inf, -inf):
        try:
            v = go(p)
            if M.isfinite(v): return v
        except (ZeroDivisionError, ValueError): pass
        return go(p + (1 if other > p else -1) * mpf(10) ** -70)
    return go(mpf(10) ** 30 * (1 if p > 0 else -1))
def integral(f, v, a, b):
    def g(x):
        try: return f({v: x})
        except ZeroDivisionError: return mpf(0)
    with mp.workdps(40):
        # split the range: infinite ones at growing points so nothing is missed
        pts = [a, a + 1, a + 4, a + 12, a + 40, inf] if b == inf else linspace(a, b, 4)
        return quad(g, pts, maxdegree=9)

out = subprocess.run(['node', os.path.join(HERE, 'check-daily.js'), '--dump'], capture_output=True, text=True, check=True).stdout
bad = lines = ids = 0; seen = {}
def fail(q, what, *more): global bad; bad += 1; print('  %s %s' % (q['id'], what), *more)
for q in json.loads(out):
    key = (q['a'], q['b'], q['f'])
    if key in seen: fail(q, 'is the same question as', seen[key])
    seen[key] = q['id']
    try:
        ans = P(q['ans']).all()({})
        if abs(ans - mpf(q['v'])) > abs(ans) * mpf(10) ** -13: fail(q, 'the site reads the answer as', q['v'])
        checks = [('question', '', q['q'])] + [('step %d' % (i + 1), s['k'], s['m']) for i, s in enumerate(q['steps'])]
        for name, k, m in checks:
            lines += 1; v = P(m).all()({}) / int(k or 1)
            tol = mpf(10) ** (-9 if '\\int' in m else -20)
            if not abs(v - ans) < tol: fail(q, name, m, '=', M.nstr(v, 15), 'not', M.nstr(ans, 15))
        lo, hi = (P(q[k]).all()({}) for k in 'ab')
        if hi == inf: hi = lo + 5
        for t in [q['hint']] + [s['t'] for s in q['steps']]:
            for m in re.findall(r'\$([^$]*\\equiv[^$]*)\$', t):
                ids += 1; parts = [P(x).all() for x in m.split('\\equiv')]
                for r in ('0.137', '0.481', '0.853'):
                    x = lo + (hi - lo) * mpf(r); vals = [p({k: x for k in 'xutan'}) for p in parts]
                    if any(abs(y - vals[0]) > mpf(10) ** -20 for y in vals): fail(q, 'identity is false:', m); break
    except Exception as e: fail(q, 'could not be checked: %r' % e)
print('Questions and solutions: %d questions, %d lines and %d identities checked, %d problem%s' % (len(seen), lines, ids, bad, '' if bad == 1 else 's'))
js = subprocess.run(['node', os.path.join(HERE, 'check-daily.js')]).returncode
sys.exit(1 if bad or js else 0)
