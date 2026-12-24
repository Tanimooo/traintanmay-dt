#!/usr/bin/env python3
"""Writes the three differential equation drills (50 questions each) onto the end of maths/data/drills.js.
Run from anywhere:  pip install sympy && python3 maths/tools/make-de-drills.py
Safe to run again: it replaces its own line. Keep the order of the questions, because progress is saved by question number.

Nothing is written unless every check passes: each solution is put back into its differential equation (and its boundary
conditions), and each integral shown in the working is differentiated again."""
from sympy import *
from sympy.abc import x, y, t
import json, os, re  # after sympy, which has a re of its own
FILE = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'data', 'drills.js')
MARK = '/* differential equations: made by tools/make-de-drills.py */'
A, B, c = symbols('A B c'); lam, mu, nu = symbols('lambda mu nu')
E = exp; R = Rational

def L(e): return latex(e, ln_notation=True).replace(r'\log', r'\ln')
def zero(e, *free):
    """is this expression identically zero? checked at several points to 30 figures"""
    e = sympify(e)
    for k in range(1, 5):
        v = e.subs({s: R(3 * k + 2 * i + 1, 10) for i, s in enumerate(sorted(e.free_symbols, key=str))})
        if abs(N(v, 40)) > 1e-30: return False
    return True
def must(ok, *what):
    if not ok: raise SystemExit('CHECK FAILED: ' + ' '.join(map(str, what)))
def plus(e, k='c'): return L(e) + ' + ' + k if e != 0 else k
def bracket(e): return r'\left(' + L(e) + r'\right)' if e.is_Add or L(e).startswith('-') else L(e)

# ---------------------------------------------------------------- first order: separable
SEP = []
def sep(d, g, f, ic=None, note=''):
    """dy/dx = f(x) g(y). g is one of the families below; ic = (x0, y0)"""
    fam, k = g if isinstance(g, tuple) else (g, 0)
    G, Phi = {'y': (y, log(y)), 'y+k': (y + k, log(y + k)), '1/y': (1/y, y**2/2), 'y2': (y**2, -1/y), 'e-y': (E(-y), E(y)), 'ey': (E(y), -E(-y)), 'rt': (sqrt(y), 2*sqrt(y)),
              'cos2': (cos(y)**2, tan(y)), 'sec': (1/cos(y), sin(y)), 'log': (y*(k - y), log(y/(k - y))/k)}[fam]
    F = expand_log(integrate(f, x), force=True); F = expand(F.replace(lambda e: e.func == log and e.args[0].is_Pow, lambda e: e.args[0].exp*log(e.args[0].base)))
    if f == 1/cos(x)**2: F = tan(x)
    must(zero(diff(F, x) - f), 'integral of', f); must(zero(diff(Phi, y) - 1/G), 'integral of 1/', G)
    lhs = {'y': r'\ln|y|', 'y+k': r'\ln\left|%s\right|' % L(y + k), 'log': r'\dfrac{1}{%s}\ln\left|\dfrac{y}{%s}\right|' % (k, L(k - y))}.get(fam, L(Phi))
    rhs = {'sec': r'\sec{\left(y \right)}'}.get(fam, L(G))
    q = r'\dfrac{dy}{dx} = ' + (L(f) + ' ' + rhs if fam == 'sec' else L(powsimp(f*G)))
    if f == 1/cos(x)**2: q = r'\dfrac{dy}{dx} = y \sec^{2}{\left(x \right)}'
    if fam in ('y+k', 'log'): q = r'\dfrac{dy}{dx} = ' + ('' if f == 1 else L(f) if not f.is_Add else bracket(f)) + (r'\left(%s\right)' % L(y + k) if fam == 'y+k' else r'y\left(%s\right)' % L(k - y))
    if f == 1/x and fam == 'log': q = r'\dfrac{dy}{dx} = \dfrac{y\left(%s\right)}{x}' % L(k - y)
    if note == 'factor': q = r'\dfrac{dy}{dx} = ' + L(expand(f*G))
    pos = f.has(log(x)) or bool(f.as_numer_denom()[1].has(x) and f.subs(x, 0) in (zoo, oo, -oo, nan))
    given = ' for $x > 0$' if pos else ' for $x > -1$' if f == 1/(x + 1) else ''
    one = {'y': r'\dfrac{1}{y}', 'y+k': r'\dfrac{1}{%s}' % L(y + k), '1/y': 'y', 'y2': r'\dfrac{1}{y^{2}}', 'e-y': 'e^{y}', 'ey': 'e^{- y}', 'rt': r'\dfrac{1}{\sqrt{y}}', 'cos2': r'\sec^{2}{\left(y \right)}', 'sec': r'\cos{\left(y \right)}', 'log': r'\dfrac{1}{y\left(%s\right)}' % L(k - y)}[fam]
    s = []
    if note == 'factor': s.append(r'Factorise the right-hand side: $\dfrac{dy}{dx} = %s\left(%s\right)$' % (bracket(f), L(G)))
    if fam in ('e-y', 'ey') and f.has(E): s.append(r'Split the exponential: $%s = %s \times %s$' % (L(powsimp(f*G)), L(f), L(G)))
    fl = r'\sec^{2}{\left(x \right)}' if f == 1/cos(x)**2 else L(f) if not f.is_Add else bracket(f)
    s.append(r'Separate the variables: $\displaystyle\int %s\,dy = \int %s\,dx$' % (one, fl))
    if fam == 'log': s.append(r'Partial fractions: $\dfrac{1}{y\left(%s\right)} = \dfrac{1}{%s}\left(\dfrac{1}{y} + \dfrac{1}{%s}\right)$' % (L(k - y), k, L(k - y)))
    if f == log(x): s.append(r'Integrate the right-hand side by parts, writing $\ln x = 1 \times \ln x$: $\displaystyle\int %s\,dx = %s$' % (L(f), plus(F)))
    if f.has(x) and f.is_Mul and (f.has(E) or f.has(cos) or f.has(sin) or f.has(log)) and f.as_independent(x)[1].is_Mul and not f.has(x**2 + 1): s.append(r'Integrate the right-hand side by parts: $\displaystyle\int %s\,dx = %s$' % (L(f), plus(F)))
    s.append(r'Integrate both sides: $%s = %s$' % (lhs, plus(F)))
    expF = lambda m: powsimp(simplify(E(m*F)))
    if ic:
        x0, y0 = map(sympify, ic); C = simplify(Phi.subs(y, y0) - F.subs(x, x0))
        s.append(r'Use $y = %s$ when $x = %s$: $c = %s$' % (L(y0), L(x0), L(C) if fam != 'log' or C == 0 else L(expand_log(C, force=True))))
    else: C = c
    if fam in ('y', 'y+k'):
        K = simplify((y0 + k)*E(-F.subs(x, x0))) if ic else A
        Y = simplify(K*expF(1)) - k if ic else A*expF(1) - k
        s.append((r'Take exponentials: $%s = %s$, with $A = %s$' % (L(y + k), L(A*expF(1)), L(K))) if ic else r'Take exponentials, writing $A = \pm e^{c}$: $%s = %s$' % (L(y + k), L(A*expF(1))))
        P, Q = y, Y
    elif fam == '1/y':
        P, Q = y**2, expand(2*F) + (2*C if ic else c); s.append('Multiply by 2' + ('' if ic else r' ($2c$ is still just a constant, so call it $c$)') + ': $y^{2} = %s$' % (L(Q) if ic else plus(expand(2*F))))
    elif fam == 'y2':
        P, Q = y, (together(-1/(F + C)) if ic else -1/(F + c)); Q = 1/(2 - x**3) if Q == -1/(x**3 - 2) else E(x)/(1 - 2*E(x)) if Q.equals(E(x)/(1 - 2*E(x))) else Q; s.append(r'Turn both sides over and change the sign: $y = %s$' % L(Q))
    elif fam == 'e-y': P, Q = y, log(F + C); s.append(r'Take logs: $y = %s$' % L(Q))
    elif fam == 'ey': P, Q = y, expand_log(-log(-F - C), force=True); s.append(r'Change the sign and take logs: $%s = %s$, so $y = %s$' % (L(E(-y)), L(-F - C), L(Q)))
    elif fam == 'rt': P, Q = y, factor((F + C)**2/4) if ic else (F + c)**2/4; s.append(r'Halve both sides and square: $y = %s$' % L(Q))
    elif fam in ('cos2', 'sec'): P, Q = Phi, F + C; s.append('This is the solution in the form asked for.' if not ic else r'So $%s = %s$' % (L(P), L(Q)))
    else:
        K = simplify(y0/(k - y0)*E(-k*F.subs(x, x0))) if ic else A; W = K*expF(k)
        s.append(r'Multiply by $%s$ and take exponentials: $\dfrac{y}{%s} = %s$' % (k, L(k - y), L(W))); P, Q = y, k*W/(1 + W)
        if ic: Q = simplify(Q); Q = simplify(k/(1 + 1/W)) if Q.has(E) else Q
        s.append(r'Make $y$ the subject: $y = %s$' % L(Q))
    # put it back into the equation
    if P == y: must(zero((diff(Q, x) - f*G.subs(y, Q)).subs({A: R(1, 7), c: -8 if fam in ('ey',) else 9})), q, 'solution', Q)
    else: must(zero(diff(Q, x) - diff(P, y)*f*G), q, 'solution', Q)
    if ic: must(zero(P.subs(y, y0) - Q.subs(x, x0)), q, 'condition'); must(zero(C - (Phi.subs(y, y0) - F.subs(x, x0))), q, 'constant')
    form = {'1/y': ', giving your answer in the form $y^{2} = f(x)$', 'cos2': r', giving your answer in the form $\tan y = f(x)$', 'sec': r', giving your answer in the form $\sin y = f(x)$'}.get(fam, ', giving $y$ in terms of $x$')
    ask = ('Find the general solution of $%s$%s%s.' % (q, given, form)) if not ic else 'Solve $%s$%s, given that $y = %s$ when $x = %s$%s.' % (q, given, L(y0), L(x0), form.replace(', giving', '. Give', 1))
    a = L(P) + ' = ' + L(Q)
    SEP.append((d, ask, '$' + a + '$', s))

e, m, h = 'easy', 'medium', 'hard'
sep(e, 'y', sympify(3)); sep(e, 'y', 2*x); sep(e, '1/y', x**2 * 3); sep(e, 'y2', 2*x); sep(e, 'e-y', 4*x)
sep(m, 'y', cos(x)); sep(m, 'y', 3/x); sep(m, 'y', 6*x**2, (0, 5)); sep(m, 'y', E(x)); sep(m, 'y', 1/(x + 1), (0, 4)); sep(m, 'y', -2/x, (1, 3))
sep(m, 'y', 4*x**3 - 1, (0, 2)); sep(m, 'y', 2*x/(x**2 + 1), (0, 3)); sep(m, 'y', -sin(x), (0, 2)); sep(m, 'y', 1/cos(x)**2)
sep(m, '1/y', cos(x), (0, 3)); sep(m, '1/y', E(2*x), (0, 1)); sep(m, '1/y', 6*x + 1, (1, 4)); sep(m, '1/y', 1/x, (1, 2))
sep(m, 'y2', cos(x)); sep(m, 'y2', 3*x**2, (0, R(1, 2))); sep(m, 'y2', 1/x**2, (1, 1)); sep(m, 'y2', E(-x), (0, -1))
sep(m, 'e-y', E(x)); sep(m, 'e-y', 3*x**2, (0, 0)); sep(m, 'e-y', E(2*x), (0, 0)); sep(m, 'e-y', cos(x), (0, log(2))); sep(m, 'ey', 2*x, (0, 0)); sep(m, 'ey', -E(x), (0, 0))
sep(m, ('y+k', 2), 2*x); sep(m, ('y+k', -3), cos(x), (0, 5)); sep(m, ('y+k', 1), 2/x, (1, 3)); sep(m, ('y+k', 4), 3*x**2, (0, -1)); sep(m, ('y+k', -5), sympify(-2), (0, 9))
sep(m, 'rt', 2*x, (0, 4)); sep(m, 'rt', 6*x**2, (1, 9)); sep(m, 'cos2', 2*x); sep(m, 'cos2', E(x), (0, pi/4)); sep(m, 'sec', 2*x, (0, pi/6)); sep(m, 'sec', cos(x))
sep(h, 'y', x*E(x), (0, 1)); sep(h, 'y', x*cos(x), (0, 2)); sep(h, 'y', log(x)); sep(h, ('y+k', 2), 2*x + 1, (0, 1), 'factor'); sep(h, 'e-y', x*E(x), (0, 0))
sep(h, ('log', 2), sympify(1), (0, 1)); sep(h, ('log', 3), 2*x, (0, 1)); sep(h, ('log', 4), 1/x, (1, 2)); sep(h, '1/y', x*sin(x), (0, 2))
# Newton's law of cooling, exact working then 3 s.f.
_k = log(2)/10; must(zero(20 + 60*E(-_k*10) - 50), 'cooling k'); _t = log(4)/_k; must(_t.equals(20) and zero(20 + 60*E(-_k*_t) - 35), 'cooling t')
SEP.append((h, r'A drink cools so that $\dfrac{dT}{dt} = -k(T - 20)$, where $T$ is its temperature in °C after $t$ minutes and $k$ is a positive constant. It starts at 80°C and is at 50°C after 10 minutes. Find how long it takes to cool to 35°C.', '$t = 20$ minutes',
    [r'Separate and integrate: $\ln|T - 20| = -kt + c$, so $T = 20 + A e^{-kt}$', r'$T = 80$ when $t = 0$: $A = 60$', r'$T = 50$ when $t = 10$: $30 = 60 e^{-10k}$, so $e^{10k} = 2$ and $k = \dfrac{\ln 2}{10}$', r'Set $T = 35$: $15 = 60 e^{-kt}$, so $e^{kt} = 4$ and $kt = \ln 4 = 2\ln 2$', r'$t = \dfrac{2\ln 2}{k} = 20$ minutes']))

# ---------------------------------------------------------------- first order: integrating factor
IFS = []
def ifac(d, P, I, Q, ic=None, mult=None):
    """dy/dx + P y = Q with integrating factor I. mult = write the question multiplied through by this"""
    must(zero(diff(I, x) - P*I), 'integrating factor', P, I)
    IQ = powsimp(expand(simplify(I*Q))) if not (I.has(cos) or I.has(sin)) else simplify(I*Q)
    H = integrate(IQ, x); H = H if H.has(log) else expand(simplify(H))
    must(not H.has(Integral) and zero(diff(H, x) - IQ), 'integral of', IQ, H); must(zero(IQ - I*Q), 'IQ')
    def side(co, lead):
        if co.is_Pow and co.exp == -1: tail = r'\frac{y}{%s}' % L(co.base)
        elif co.is_Add or co.func in (tan, cot) : tail = r'%s y' % (L(co) if not co.is_Add else r'\left(%s\right)' % L(co))
        else: tail = L(co*y) if not co.could_extract_minus_sign() else L(-co*y)
        return lead + (' - ' if co.could_extract_minus_sign() else ' + ') + (tail if not (co.could_extract_minus_sign() and co.func in (tan, cot)) else L(-co) + ' y')
    dy = r'\dfrac{dy}{dx}'; std = side(P, dy) + ' = ' + L(Q); s = []
    if mult is None: q = std
    else:
        q = side(simplify(P*mult), (r'\left(%s\right)' % L(mult) if mult.is_Add else L(mult)) + dy) + ' = ' + L(expand(simplify(Q*mult)))
        s.append('Divide by $%s$ to get the standard form: $%s$' % (L(mult), std))
    intP = L(P) if not P.is_Add else bracket(P)
    s.append(r'Integrating factor: $e^{\int %s\,dx} = %s$' % (intP, L(I)))
    s.append(r'Multiply through; the left-hand side is now an exact derivative: $\dfrac{d}{dx}\left(%s\right) = %s$' % (L(I*y), L(IQ)))
    s.append(r'Integrate%s: $%s = %s$' % (r' by parts, using $u = x^{2}$ and $\dfrac{dv}{dx} = 2 x e^{x^{2}}$' if IQ == 2*x**3*E(x**2) else '' if IQ.has(E(x**3)) else ' by parts' if IQ.is_Mul and IQ.as_independent(x)[1].is_Mul and (IQ.has(E) or IQ.has(log) or IQ.has(cos) or IQ.has(sin)) and IQ.has(x) and not IQ.has(E(x**2)) and any(z == x or (z.is_Pow and z.base == x) for z in IQ.as_independent(x)[1].args) else '', L(I*y), plus(H)))
    K = c
    if ic:
        x0, y0 = map(sympify, ic); K = simplify((I*y0 - H).subs(x, x0)); s.append(r'Use $y = %s$ when $x = %s$: $c = %s$' % (L(y0), L(x0), L(K)))
    trig = I.has(cos) or I.has(sin)
    Y = expand(powsimp(expand((H)/I))) + K/I if not trig else (H + K)/I
    if trig and ic: Y = simplify(Y)
    if trig and Y.has(tan): Y = sin(x) + K*cos(x)
    must(zero(diff(Y, x) + P*Y - Q), 'solution of', q, Y)
    if ic: must(zero(Y.subs(x, x0) - y0), 'condition', q)
    s.append('Divide by $%s$: $y = %s$' % (L(I), L(Y)))
    rng = r' for $x > 0$' if I.is_Pow and I.base == x or I in (x, x*E(x)) else r' for $0 < x < \pi$' if I == sin(x) else r' for $-\dfrac{\pi}{2} < x < \dfrac{\pi}{2}$' if I in (1/cos(x), cos(x)) or I.has(1/cos(x)) else ' for $x > -1$' if I.has(x + 1) else ''
    ask = 'Find the general solution of $%s$%s.' % (q, rng) if not ic else 'Solve $%s$%s, given that $y = %s$ when $x = %s$.' % (q, rng, L(y0), L(x0))
    IFS.append((d, ask, '$y = ' + L(Y) + '$', s))
S = lambda v: sympify(v)
def k_(d, k, Q, ic=None): ifac(d, S(k), E(k*x), S(Q), ic)
def n_(d, n, Q, ic=None, div=True): ifac(d, S(n)/x, x**n, S(Q), ic, x if div else None)
k_(e, 2, 6); k_(e, 1, E(x)); k_(e, 3, E(-x)); n_(e, 1, x, None, False); n_(e, 2, S(1)/x, None, False)
k_(m, 4, E(-4*x)); k_(m, -1, E(3*x), (0, 2)); k_(m, 2, x); k_(m, 1, x, (0, 1)); k_(m, 3, 9*x, (0, 0)); k_(m, -2, E(2*x), (0, 5)); k_(m, 5, 10, (0, 3)); k_(m, 1, 2*x*E(-x), (0, 4)); k_(m, 2, cos(x)*E(-2*x)); k_(m, -3, 6*x**2*E(3*x), (0, 1))
n_(m, 1, x**2); n_(m, 3, x, (1, 1)); n_(m, 2, cos(x)/x**2); n_(m, 1, E(x)/x, (1, 0)); n_(m, -1, x**2, (1, 2)); n_(m, -2, x**3); n_(m, -3, x**4, (1, 0)); n_(m, 2, 5*x**2, (1, 3)); n_(m, 4, x**(-3)); n_(m, 1, 4*x**2 - 3, (1, 2)); n_(m, -1, S(3), (1, 4)); n_(m, 2, E(x)/x**2, (1, E(1)))
ifac(m, 2*x, E(x**2), x); ifac(m, 2*x, E(x**2), 4*x, (0, 5)); ifac(m, 2*x, E(x**2), cos(x)*E(-x**2)); ifac(m, 3*x**2, E(x**3), 6*x**2, (0, 1)); ifac(m, -2*x, E(-x**2), 3*x**2*E(x**2), (0, 2))
ifac(m, 1/(x + 1), x + 1, 1/(x + 1)); ifac(m, 1/(x + 1), x + 1, 2*x/(x + 1), (0, 3), x + 1); ifac(m, 2*x/(x**2 + 1), x**2 + 1, 3*x**2/(x**2 + 1), (0, 2), x**2 + 1)
ifac(m, tan(x), 1/cos(x), cos(x)); ifac(m, tan(x), 1/cos(x), 2*x*cos(x), (0, 1)); ifac(m, cot(x), sin(x), 1/sin(x)); ifac(m, cot(x), sin(x), E(x)/sin(x)); ifac(m, cos(x), E(sin(x)), 3*cos(x), (0, 4))
ifac(h, tan(x), 1/cos(x), 1/cos(x), (0, 2)); ifac(h, cot(x), sin(x), 2*cos(x), (pi/2, 3)); ifac(h, -tan(x), cos(x), x/cos(x)*2, (0, 3)); ifac(h, tan(x), 1/cos(x), cos(x)**2, (0, 4))
n_(h, 1, log(x), (1, 1)); n_(h, 2, sin(x)/x, None); n_(h, -1, x**2*E(x), (1, 0)); k_(h, 1, x**2, (0, 3)); ifac(h, 1 + 1/x, x*E(x), 1/x, (1, 1), x); ifac(h, 2*x, E(x**2), 2*x**3, (0, 0))

# ---------------------------------------------------------------- second order, constant coefficients
SEC = []
def terms(co, names):
    out = ''
    for k, n in zip(co, names):
        k = sympify(k)
        if k == 0: continue
        body = ('' if abs(k) == 1 and n else L(abs(k))) + n
        out += (' - ' if k < 0 else ' + ') + body if out else ('-' if k < 0 else '') + body
    return out
def second(d, co, f=0, ic=None, v=x, dep='y'):
    """a y'' + b y' + c y = f, ic = (y0, y'0) at 0"""
    a, b, k = map(sympify, co); f = sympify(f); w = symbols('m'); s = []
    D1, D2 = r'\dfrac{d%s}{d%s}' % (dep, v), r'\dfrac{d^{2}%s}{d%s^{2}}' % (dep, v)
    q = terms(co, [D2, D1, dep]) + ' = ' + L(f)
    disc = b*b - 4*a*k; r1, r2 = (-b + sqrt(disc))/(2*a), (-b - sqrt(disc))/(2*a)
    aux = terms(co, ['m^{2}', 'm', '']) + ' = 0'
    if disc > 0:
        r1, r2 = sorted((r1, r2), reverse=True); cf = A*E(r1*v) + B*E(r2*v); roots = r'm = %s$ or $m = %s' % (L(r1), L(r2)); why = 'two different real roots'; cfs = L(A*E(r1*v)) + ' + ' + L(B*E(r2*v))
    elif disc == 0: cf = (A + B*v)*E(r1*v); roots = 'm = %s$ (repeated)$' % L(r1); why = 'repeated root'; cfs = L(cf)
    else:
        p, om = -b/(2*a), sqrt(-disc)/(2*a); trig = A*cos(om*v) + B*sin(om*v); cf = E(p*v)*trig; why = 'complex roots'
        roots = r'm = ' + ((L(p) + r' \pm ') if p else r'\pm ') + ('' if om == 1 else L(om)) + 'i'; cfs = L(trig) if p == 0 else L(E(p*v)) + r'\left(' + L(trig) + r'\right)'
    roots = roots.replace('$ (repeated)$', r'\text{ (repeated)}')
    op = lambda u: a*diff(u, v, 2) + b*diff(u, v) + k*u
    must(zero(op(cf)), 'complementary function', q)
    s.append('Auxiliary equation: $%s$, so $%s$' % (aux, roots))
    s.append(('The general solution (%s) is ' if f == 0 else 'Complementary function (%s): ') % why + '$%s = %s$' % (dep, cfs))
    pi_ = Integer(0)
    if f != 0:
        ex = [z for z in f.atoms(exp)]; tr = f.atoms(sin, cos); un = [lam, mu, nu]; clash = 0
        if ex: g = ex[0].args[0].coeff(v); base = lam*E(g*v); clash = 2 if (g == r1 and g == r2) else 1 if g in (r1, r2) else 0; use = [lam]
        elif tr: om2 = list(tr)[0].args[0]; base = lam*cos(om2) + mu*sin(om2); use = [lam, mu]; clash = 1 if b == 0 and zero(op(cos(om2))) else 0
        else: n = Poly(f, v).degree(); use = un[:n + 1]; base = sum(u*v**(n - i) for i, u in enumerate(use)); clash = 1 if k == 0 else 0
        trial = expand(base*v**clash) if not tr else base*v**clash
        ts = L(trial) if not (tr and clash) else str(v) + r'\left(' + L(base) + r'\right)'
        tail = '' if not clash else (r' (an extra factor of $%s$ is needed, because the usual form is already in the complementary function)' % L(v**clash))
        s.append('For the particular integral try $%s = %s$%s' % (dep, ts, tail))
        lhs = expand(op(trial)); eqs = []; rel = []
        z = expand(lhs - f)
        if ex: eqs = [expand(z*E(-g*v))]
        elif tr: eqs = [z.coeff(cos(om2)), z.coeff(sin(om2))]
        else: eqs = Poly(z, v).coeffs()
        sol = solve(eqs, use, dict=True)[0]; must(all(u in sol for u in use), 'coefficients', q); pi_ = trial.subs(sol); must(zero(op(pi_) - f), 'particular integral', q)
        s.append(r"Differentiate twice: $%s = %s$ and $%s = %s$" % (D1, L(collect(expand(diff(trial, v)), E(v)) if not ex else factor(diff(trial, v))), D2, L(expand(diff(trial, v, 2)) if not ex else factor(diff(trial, v, 2)))))
        if tr: rel = [(lhs.coeff(fn), f.coeff(fn)) for fn in (cos(om2), sin(om2))]
        elif not ex: P1, P2 = Poly(lhs, v), Poly(f, v); rel = [(P1.coeff_monomial(v**i), P2.coeff_monomial(v**i)) for i in range(P1.degree(), -1, -1)]
        if tr: show = L(collect(expand(lhs), [cos(om2), sin(om2)]))
        elif ex: show = L(factor(lhs))
        else: show = Poly(lhs, v); show = ' + '.join((L(k1) if not k1.is_Add or i == 0 else r'\left(%s\right)' % L(k1)) + ('' if i == 0 else ' ' + L(v**i)) for (i,), k1 in show.terms()).replace('+ - ', '- ')
        vals = '$, $'.join('%s = %s' % (L(u), L(sol[u])) for u in use)
        s.append('Substitute in: $%s = %s$' % (show, L(f)) + (', so $%s$' % vals if len(use) == 1 else ''))
        if len(use) > 1: eqs = '$, $'.join('%s = %s' % (L(i), L(j)) for i, j in rel); s.append('Compare coefficients: $%s$' % eqs + ('' if eqs == vals else '. So $%s$' % vals))
        gen = cfs + (' - ' + L(-pi_) if (pi_.could_extract_minus_sign() and not pi_.is_Add) else ' + ' + L(pi_) if not L(pi_).startswith('-') else ' ' + re.sub(r'^-\s*', '- ', L(pi_)))
        s.append('General solution: $%s = %s$' % (dep, gen))
    else: gen = cfs
    full = cf + pi_; must(zero(op(full) - f), 'general solution', q); must(simplify(wronskian([diff(cf, A), diff(cf, B)], v)) != 0, 'two constants', q)
    if ic is None: SEC.append((d, 'Find the general solution of $%s$.' % q, '$%s = %s$' % (dep, gen), s)); return
    y0, y1 = map(sympify, ic); e1 = expand(full.subs(v, 0)); dd = diff(full, v); e2 = expand(dd.subs(v, 0)); sol = solve([e1 - y0, e2 - y1], [A, B], dict=True)[0]
    s.append('Use $%s = %s$ when $%s = 0$: $%s = %s$' % (dep, L(y0), v, L(e1), L(y0)))
    s.append('Differentiate and use $%s = %s$ when $%s = 0$: $%s = %s$' % (D1, L(y1), v, L(e2), L(y1)))
    s.append('Solve: $A = %s$, $B = %s$' % (L(sol[A]), L(sol[B])))
    ans = full.subs(sol); a1, b1 = sol[A], sol[B]
    # written in the same order as the general solution, e.g. e^x(3cos x - 2sin x)
    if disc < 0: parts, env = [a1*cos(om*v), b1*sin(om*v)], E(p*v)
    elif disc == 0: parts, env = [a1, b1*v] , E(r1*v)
    else: parts, env = [a1*E(r1*v), b1*E(r2*v)], Integer(1)
    add = lambda ts: ''.join((' - ' + L(-z) if L(z).startswith('-') else ' + ' + L(z)) for z in ts if z != 0)
    tidy = lambda u: u[3:] if u.startswith(' + ') else '-' + u[3:]
    inner = tidy(add(parts)); joined = inner if env == 1 else (r'\left(%s\right) %s' % (inner, L(env)) if disc == 0 else r'%s\left(%s\right)' % (L(env), inner))
    must(zero(env*Add(*parts) + pi_ - ans), 'written form', q); joined += add(pi_.as_ordered_terms())
    must(zero(op(ans) - f) and zero(ans.subs(v, 0) - y0) and zero(diff(ans, v).subs(v, 0) - y1), 'solution', q)
    SEC.append((d, 'Solve $%s$, given that $%s = %s$ and $%s = %s$ when $%s = 0$.' % (q, dep, L(y0), D1, L(y1), v), '$%s = %s$' % (dep, joined), s))
second(e, (1, -5, 6)); second(e, (1, 1, -12)); second(e, (1, 6, 9)); second(e, (1, 0, 4)); second(e, (1, 3, 0))
second(m, (2, -5, 2)); second(m, (4, -4, 1)); second(m, (1, -4, 13)); second(m, (1, 2, 5)); second(m, (1, 0, -16)); second(m, (3, 7, 2)); second(m, (1, 4, 20)); second(m, (4, 0, 9))
second(m, (1, -3, 2), 0, (3, 4)); second(m, (1, 4, 4), 0, (2, -1)); second(m, (1, 0, 9), 0, (2, 6)); second(m, (1, 2, 10), 0, (1, 5), t, 'x'); second(m, (1, 1, -6), 0, (5, 0)); second(m, (1, -6, 9), 0, (1, 5)); second(m, (1, -2, 2), 0, (3, 1))
second(m, (1, -3, 2), 8); second(m, (1, 5, 6), E(x)); second(m, (1, -4, 3), 6*x + 1); second(m, (1, 2, 1), 9*E(2*x)); second(m, (1, 0, 4), 12*E(-2*x)); second(m, (1, 0, 1), 3*x - 2); second(m, (1, -1, -2), 4*x**2); second(m, (1, 4, 5), 10*x + 3)
second(m, (1, 3, 2), 10*sin(x)); second(m, (1, -2, 1), 25*cos(2*x)); second(m, (1, 0, 9), 10*cos(2*x)); second(m, (1, 2, -3), 20*cos(x)); second(m, (2, 3, 1), 6*E(-3*x) * R(5, 3)); second(m, (1, -6, 13), 26); second(m, (1, 4, 4), 8*x**2 + 4)
second(m, (1, -5, 4), 12, (4, 7)); second(m, (1, 3, 2), 6*E(x), (4, -3)); second(m, (1, 0, 4), 8*x, (1, 4)); second(m, (1, 2, 2), 4, (3, 0), t, 'x'); second(m, (1, -2, -3), 5*E(4*x), (3, 6))
second(h, (1, -5, 6), E(2*x)); second(h, (1, 1, -2), 6*E(x), (2, 1)); second(h, (1, -4, 4), 10*E(2*x)); second(h, (1, 2, 1), 6*E(-x), (1, 2)); second(h, (1, 0, 9), 12*cos(3*x)); second(h, (1, 0, 4), 8*sin(2*x), (3, 0)); second(h, (1, 3, 0), 9*x); second(h, (1, 5, 6), 10*cos(t), (2, 0), t, 'x'); second(h, (1, 2, 5), 20*sin(t) , (0, 3), t, 'x'); second(h, (1, -2, 0), 8, (1, 0))

out = []
for key, name, items in [('desep', 'First order: separating variables', SEP), ('deif', 'First order: integrating factor', IFS), ('desecond', 'Second order differential equations', SEC)]:
    lv = [i[0] for i in items]; must((lv.count(e), lv.count(m), lv.count(h)) == (5, 35, 10) and lv == [e]*5 + [m]*35 + [h]*10, key, 'has', lv.count(e), lv.count(m), lv.count(h)); must(len({i[1] for i in items}) == 50, key, 'repeats a question')
    out.append({'key': key, 'name': name, 'area': 'Differential equations', 'items': [{'q': q, 'a': a, 's': s, 'd': d, 'id': '%s-%03d' % (key, n + 1)} for n, (d, q, a, s) in enumerate(items)]})
src = open(FILE, encoding='utf8').read().split('\n' + MARK)[0].rstrip()
open(FILE, 'w', encoding='utf8').write(src + '\n' + MARK + '\nwindow.DRILLS.push(...' + json.dumps(out, ensure_ascii=False, separators=(',', ':')) + ');\n')
print('Wrote 150 questions; every solution satisfies its equation and conditions.')
