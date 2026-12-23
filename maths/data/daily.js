/* The question bank for the Daily Integral (#daily). 60 per level: E = AS only, M = full A level, H = Core Pure.
   One question per block, blocks separated by a blank line:
     lower limit ; upper limit ; integrand ; exact answer ; hint
     solution lines: words @ maths     (the maths must equal the whole integral; "@2 maths" means it equals 2I)
   Shorthand:  «f» = the integral of f over the question's limits     «u;0;1;f» = integral of f du from 0 to 1
               ‹F› = [F] over the question's limits                   ‹0;1;F› = [F] from 0 to 1
   Use \equiv for identities in the words, so they get checked too. The last line "= answer" is added by the page.
   After ANY change run:  python3 maths/tools/check-daily.py   (it checks every line of every solution numerically).
   Only add questions in place of old ones, or change N in js/daily.js with care: the day decides the position in the list. */
window.DAILY_BANK = {
E: String.raw`
1;4;\frac{(x-2)^2}{\sqrt{x}};\frac{26}{15};Expand the top, then divide every term by $x^{1/2}$.
Expand and divide each term by $x^{1/2}$. @ «x^{3/2}-4x^{1/2}+4x^{-1/2}»
Integrate term by term. @ ‹\frac{2}{5}x^{5/2}-\frac{8}{3}x^{3/2}+8x^{1/2}›

1;2;\frac{x^4-1}{x^2(x^2+1)};\frac{1}{2};The top is a difference of two squares.
Factorise: $x^4-1\equiv(x^2-1)(x^2+1)$, so $x^2+1$ cancels. @ «1-x^{-2}»
Integrate term by term. @ ‹x+x^{-1}›

0;1;(1-\sqrt{x})^4;\frac{1}{15};Use the binomial expansion with $\sqrt{x}$ as the second term.
Binomial expansion. @ «1-4x^{1/2}+6x-4x^{3/2}+x^2»
Integrate term by term. @ ‹x-\frac{8}{3}x^{3/2}+3x^2-\frac{8}{5}x^{5/2}+\frac{1}{3}x^3›

4;9;\frac{x-1}{\sqrt{x}-1};\frac{53}{3};Think of $x-1$ as a difference of two squares in $\sqrt{x}$.
$x-1\equiv(\sqrt{x}-1)(\sqrt{x}+1)$, so the bottom cancels. @ «x^{1/2}+1»
Integrate term by term. @ ‹\frac{2}{3}x^{3/2}+x›

0;1;\frac{x^3-8}{x-2};\frac{16}{3};$x=2$ makes the top zero, so $x-2$ is a factor.
By the factor theorem, $x^3-8\equiv(x-2)(x^2+2x+4)$. @ «x^2+2x+4»
Integrate term by term. @ ‹\frac{1}{3}x^3+x^2+4x›

1;8;\left(x^{1/3}+x^{-1/3}\right)^2;\frac{178}{5};Expand. The middle term is a constant.
Expand: the middle term is $2x^{1/3}x^{-1/3}\equiv 2$. @ «x^{2/3}+2+x^{-2/3}»
Integrate term by term. @ ‹\frac{3}{5}x^{5/3}+2x+3x^{1/3}›

1;4;\frac{(x+1)(x+2)}{x\sqrt{x}};\frac{38}{3};Write $x\sqrt{x}$ as a single power of $x$.
Expand the top and divide by $x\sqrt{x}\equiv x^{3/2}$. @ «x^{1/2}+3x^{-1/2}+2x^{-3/2}»
Integrate term by term. @ ‹\frac{2}{3}x^{3/2}+6x^{1/2}-4x^{-1/2}›

0;4;(2-\sqrt{x})^3;\frac{16}{5};Binomial expansion, keeping powers of $x^{1/2}$.
Binomial expansion. @ «8-12x^{1/2}+6x-x^{3/2}»
Integrate term by term. @ ‹8x-8x^{3/2}+3x^2-\frac{2}{5}x^{5/2}›

1;3;\left(x-\frac{3}{x}\right)^2;\frac{8}{3};Expand the square first.
Expand. @ «x^2-6+9x^{-2}»
Integrate term by term. @ ‹\frac{1}{3}x^3-6x-9x^{-1}›

-1;2;(x+1)^2(2-x);\frac{27}{4};Multiply out completely, and take care with the negative limit.
Expand and collect like terms. @ «-x^3+3x+2»
Integrate term by term. @ ‹-\frac{1}{4}x^4+\frac{3}{2}x^2+2x›

1;4;\left(\sqrt{x}-\frac{1}{x}\right)^2;\frac{17}{4};For the middle term, combine $\sqrt{x}\times\frac{1}{x}$ into one power.
Expand, using $x^{1/2}x^{-1}\equiv x^{-1/2}$. @ «x-2x^{-1/2}+x^{-2}»
Integrate term by term. @ ‹\frac{1}{2}x^2-4x^{1/2}-x^{-1}›

1;2;\frac{(x^3+2)^2}{x^2};\frac{71}{5};Expand the top before dividing.
Expand and divide each term by $x^2$. @ «x^4+4x+4x^{-2}»
Integrate term by term. @ ‹\frac{1}{5}x^5+2x^2-4x^{-1}›

9;16;\frac{x^2-5x+4}{(\sqrt{x}-1)(\sqrt{x}-2)};\frac{351}{2};Factorise the top, then treat each bracket as a difference of two squares.
$x^2-5x+4\equiv(x-1)(x-4)\equiv(\sqrt{x}-1)(\sqrt{x}+1)(\sqrt{x}-2)(\sqrt{x}+2)$, so two brackets cancel. @ «(\sqrt{x}+1)(\sqrt{x}+2)»
Expand. @ «x+3x^{1/2}+2»
Integrate term by term. @ ‹\frac{1}{2}x^2+2x^{3/2}+2x›

0;1;x(1-x)^4;\frac{1}{30};Binomial expansion, then multiply through by $x$.
Expand $(1-x)^4$ and multiply by $x$. @ «x-4x^2+6x^3-4x^4+x^5»
Integrate term by term. @ ‹\frac{1}{2}x^2-\frac{4}{3}x^3+\frac{3}{2}x^4-\frac{4}{5}x^5+\frac{1}{6}x^6›

1;9;\frac{(1+\sqrt{x})^3}{\sqrt{x}};120;Expand the cube, then divide each term by $\sqrt{x}$.
Expand and divide by $x^{1/2}$. @ «x^{-1/2}+3+3x^{1/2}+x»
Integrate term by term. @ ‹2x^{1/2}+3x+2x^{3/2}+\frac{1}{2}x^2›

1;2;\frac{(x^2-1)(x^2-4)}{x^2};-\frac{2}{3};Expand first. A negative answer is fine: the curve is below the axis here.
Expand and divide each term by $x^2$. @ «x^2-5+4x^{-2}»
Integrate term by term. @ ‹\frac{1}{3}x^3-5x-4x^{-1}›

1;16;\sqrt{x\sqrt{x}};\frac{508}{7};Write it as a single power of $x$, working from the inside out.
$x\sqrt{x}\equiv x^{3/2}$, and the square root halves the power. @ «x^{3/4}»
Integrate. Remember $16^{7/4}\equiv 2^7$. @ ‹\frac{4}{7}x^{7/4}›

0;1;\sqrt{x}(1-x)^2;\frac{16}{105};Expand the bracket, then add the indices.
Expand and multiply by $x^{1/2}$. @ «x^{1/2}-2x^{3/2}+x^{5/2}»
Integrate term by term. @ ‹\frac{2}{3}x^{3/2}-\frac{4}{5}x^{5/2}+\frac{2}{7}x^{7/2}›

0;1;\frac{x^4-16}{x-2};\frac{131}{12};Use the difference of two squares twice.
$x^4-16\equiv(x-2)(x+2)(x^2+4)$. @ «(x+2)(x^2+4)»
Expand. @ «x^3+2x^2+4x+8»
Integrate term by term. @ ‹\frac{1}{4}x^4+\frac{2}{3}x^3+2x^2+8x›

1;4;\frac{x^3-\sqrt{x}}{x^2};\frac{13}{2};Split into two fractions and subtract the indices.
Divide each term by $x^2$. @ «x-x^{-3/2}»
Integrate, taking care with the sign of the second term. @ ‹\frac{1}{2}x^2+2x^{-1/2}›

1;2;\left(x+\frac{1}{x^2}\right)\left(x-\frac{1}{x^2}\right);\frac{49}{24};Difference of two squares.
Difference of two squares. @ «x^2-x^{-4}»
Integrate term by term. @ ‹\frac{1}{3}x^3+\frac{1}{3}x^{-3}›

1;8;\left(2-\sqrt[3]{x}\right)^2;\frac{8}{5};Write the cube root as $x^{1/3}$ and expand.
Expand with $\sqrt[3]{x}\equiv x^{1/3}$. @ «4-4x^{1/3}+x^{2/3}»
Integrate term by term. @ ‹4x-3x^{4/3}+\frac{3}{5}x^{5/3}›

1;4;\frac{(2x-1)^2}{\sqrt{x}};\frac{494}{15};Expand, then divide each term by $x^{1/2}$.
Expand and divide by $x^{1/2}$. @ «4x^{3/2}-4x^{1/2}+x^{-1/2}»
Integrate term by term. @ ‹\frac{8}{5}x^{5/2}-\frac{8}{3}x^{3/2}+2x^{1/2}›

-1;1;(1-x^2)^3;\frac{32}{35};Binomial expansion with $x^2$ as the second term.
Binomial expansion. @ «1-3x^2+3x^4-x^6»
Integrate term by term. @ ‹x-x^3+\frac{3}{5}x^5-\frac{1}{7}x^7›

1;2;\frac{(x^2+2)^2}{x^2};\frac{25}{3};Expand the top first.
Expand and divide by $x^2$. @ «x^2+4+4x^{-2}»
Integrate term by term. @ ‹\frac{1}{3}x^3+4x-4x^{-1}›

1;4;\frac{4x^2-9}{2\sqrt{x}(2x+3)};\frac{5}{3};Factorise the top and look for something to cancel.
$4x^2-9\equiv(2x-3)(2x+3)$, so $2x+3$ cancels. @ «\frac{2x-3}{2\sqrt{x}}»
Split the fraction. @ «x^{1/2}-\frac{3}{2}x^{-1/2}»
Integrate term by term. @ ‹\frac{2}{3}x^{3/2}-3x^{1/2}›

0;1;(x^2+x+1)(x^2-x+1);\frac{23}{15};Group it as $((x^2+1)+x)((x^2+1)-x)$.
Difference of two squares: $(x^2+1)^2-x^2\equiv x^4+x^2+1$. @ «x^4+x^2+1»
Integrate term by term. @ ‹\frac{1}{5}x^5+\frac{1}{3}x^3+x›

2;4;(x-2)^2(4-x);\frac{4}{3};Expand fully, then substitute the limits carefully.
Expand and collect terms. @ «-x^3+8x^2-20x+16»
Integrate term by term. @ ‹-\frac{1}{4}x^4+\frac{8}{3}x^3-10x^2+16x›

1;4;\frac{(1+x)(1-x)}{\sqrt{x}};-\frac{52}{5};Expand the top, then divide by $x^{1/2}$.
The top is $1-x^2$. Divide by $x^{1/2}$. @ «x^{-1/2}-x^{3/2}»
Integrate term by term. @ ‹2x^{1/2}-\frac{2}{5}x^{5/2}›

1;2;\left(x^{3/2}-x^{-3/2}\right)^2;\frac{17}{8};Expand. The powers in the middle term cancel out.
Expand: the middle term is $-2x^{3/2}x^{-3/2}\equiv-2$. @ «x^3-2+x^{-3}»
Integrate term by term. @ ‹\frac{1}{4}x^4-2x-\frac{1}{2}x^{-2}›

0;4;\sqrt{x}(\sqrt{x}-1)^2;\frac{32}{15};Expand the bracket, then multiply by $x^{1/2}$.
Expand and multiply through. @ «x^{3/2}-2x+x^{1/2}»
Integrate term by term. @ ‹\frac{2}{5}x^{5/2}-x^2+\frac{2}{3}x^{3/2}›

1;2;\frac{x^4+x^2+1}{x^2+x+1};\frac{11}{6};Write the top as $(x^2+1)^2-x^2$, or use algebraic division.
$x^4+x^2+1\equiv(x^2+1)^2-x^2\equiv(x^2+x+1)(x^2-x+1)$. @ «x^2-x+1»
Integrate term by term. @ ‹\frac{1}{3}x^3-\frac{1}{2}x^2+x›

1;4;\frac{x^2-16}{\sqrt{x}+2};-\frac{119}{15};Factorise the top twice.
$x^2-16\equiv(x+4)(x-4)\equiv(x+4)(\sqrt{x}-2)(\sqrt{x}+2)$. @ «(x+4)(\sqrt{x}-2)»
Expand. @ «x^{3/2}-2x+4x^{1/2}-8»
Integrate term by term. @ ‹\frac{2}{5}x^{5/2}-x^2+\frac{8}{3}x^{3/2}-8x›

1;2;\left(x^2+\frac{1}{x^2}\right)^2;\frac{1019}{120};Expand, then be patient with the fractions.
Expand. @ «x^4+2+x^{-4}»
Integrate term by term. @ ‹\frac{1}{5}x^5+2x-\frac{1}{3}x^{-3}›

-1;1;(1+x)^2(1+x^2);\frac{56}{15};Expand. Odd powers give zero between $-1$ and $1$.
Expand and collect terms. @ «1+2x+2x^2+2x^3+x^4»
Integrate term by term. @ ‹x+x^2+\frac{2}{3}x^3+\frac{1}{2}x^4+\frac{1}{5}x^5›

4;9;\frac{x-4}{\sqrt{x}(\sqrt{x}+2)};1;The top is a difference of two squares in $\sqrt{x}$.
$x-4\equiv(\sqrt{x}-2)(\sqrt{x}+2)$, so one bracket cancels. @ «\frac{\sqrt{x}-2}{\sqrt{x}}»
Split the fraction. @ «1-2x^{-1/2}»
Integrate term by term. @ ‹x-4x^{1/2}›

0;1;\left(1-\sqrt[3]{x}\right)^3;\frac{1}{20};Binomial expansion with $x^{1/3}$.
Binomial expansion. @ «1-3x^{1/3}+3x^{2/3}-x»
Integrate term by term. @ ‹x-\frac{9}{4}x^{4/3}+\frac{9}{5}x^{5/3}-\frac{1}{2}x^2›

1;2;\frac{(x-1)^3}{x^5};\frac{1}{64};Expand the top. Every term becomes a negative power.
Expand and divide by $x^5$. @ «x^{-2}-3x^{-3}+3x^{-4}-x^{-5}»
Integrate term by term. @ ‹-x^{-1}+\frac{3}{2}x^{-2}-x^{-3}+\frac{1}{4}x^{-4}›

1;4;\frac{6x^2-5x-4}{\sqrt{x}(2x+1)};6;Factorise the quadratic: one factor is on the bottom.
$6x^2-5x-4\equiv(2x+1)(3x-4)$. @ «3x^{1/2}-4x^{-1/2}»
Integrate term by term. @ ‹2x^{3/2}-8x^{1/2}›

0;3;(x^2-3x)^2;\frac{81}{10};Square the bracket first. You can't just integrate and square.
Expand. @ «x^4-6x^3+9x^2»
Integrate term by term. @ ‹\frac{1}{5}x^5-\frac{3}{2}x^4+3x^3›

1;4;\frac{(x^2+\sqrt{x})^2}{x^3};\frac{49}{4};Expand the top: $x^2\sqrt{x}$ is one power of $x$.
The top is $x^4+2x^{5/2}+x$. Divide by $x^3$. @ «x+2x^{-1/2}+x^{-2}»
Integrate term by term. @ ‹\frac{1}{2}x^2+4x^{1/2}-x^{-1}›

8;27;\frac{x-1}{\sqrt[3]{x}-1};\frac{3887}{20};Think of $x-1$ as a difference of two cubes.
With $a=x^{1/3}$, $a^3-1\equiv(a-1)(a^2+a+1)$. @ «x^{2/3}+x^{1/3}+1»
Integrate term by term. @ ‹\frac{3}{5}x^{5/3}+\frac{3}{4}x^{4/3}+x›

1;2;\frac{(2x^2-1)(x^2+3)}{x^2};\frac{49}{6};Expand the top before dividing.
Expand to $2x^4+5x^2-3$ and divide by $x^2$. @ «2x^2+5-3x^{-2}»
Integrate term by term. @ ‹\frac{2}{3}x^3+5x+3x^{-1}›

0;1;(x^2-x)^3;-\frac{1}{140};Binomial expansion, then a common denominator.
Binomial expansion. @ «x^6-3x^5+3x^4-x^3»
Integrate term by term. @ ‹\frac{1}{7}x^7-\frac{1}{2}x^6+\frac{3}{5}x^5-\frac{1}{4}x^4›

1;4;\sqrt{x}\left(3-\frac{2}{x}\right)^2;22;Expand the square, then multiply by $x^{1/2}$.
Expand and multiply through. @ «9x^{1/2}-12x^{-1/2}+4x^{-3/2}»
Integrate term by term. @ ‹6x^{3/2}-24x^{1/2}-8x^{-1/2}›

-1;1;(x^2+x)^2;\frac{16}{15};Expand, then use the symmetry of the limits.
Expand. @ «x^4+2x^3+x^2»
Integrate term by term. @ ‹\frac{1}{5}x^5+\frac{1}{2}x^4+\frac{1}{3}x^3›

1;2;\frac{x^8-1}{x^4(x^4+1)};\frac{17}{24};Difference of two squares with $x^4$.
$x^8-1\equiv(x^4-1)(x^4+1)$. @ «1-x^{-4}»
Integrate term by term. @ ‹x+\frac{1}{3}x^{-3}›

1;4;\frac{(\sqrt{x}+3)(\sqrt{x}-1)}{\sqrt{x}};\frac{14}{3};Expand the top as a quadratic in $\sqrt{x}$.
Expand to $x+2\sqrt{x}-3$ and divide by $\sqrt{x}$. @ «x^{1/2}+2-3x^{-1/2}»
Integrate term by term. @ ‹\frac{2}{3}x^{3/2}+2x-6x^{1/2}›

0;2;x^2(2-x)^3;\frac{16}{15};Expand the cube, then multiply by $x^2$.
Expand and multiply through. @ «8x^2-12x^3+6x^4-x^5»
Integrate term by term. @ ‹\frac{8}{3}x^3-3x^4+\frac{6}{5}x^5-\frac{1}{6}x^6›

1;64;\frac{1+\sqrt{x}}{\sqrt[3]{x}};\frac{1839}{14};Subtract the indices: $\frac{1}{2}-\frac{1}{3}$.
Divide each term by $x^{1/3}$. @ «x^{-1/3}+x^{1/6}»
Integrate. Remember $64\equiv 2^6$. @ ‹\frac{3}{2}x^{2/3}+\frac{6}{7}x^{7/6}›

1;4;\frac{(x^3-1)\sqrt{x}}{x^2+x+1};\frac{116}{15};Factorise $x^3-1$.
$x^3-1\equiv(x-1)(x^2+x+1)$. @ «x^{3/2}-x^{1/2}»
Integrate term by term. @ ‹\frac{2}{5}x^{5/2}-\frac{2}{3}x^{3/2}›

1;3;\frac{x^3+27}{x+3};\frac{44}{3};$x=-3$ makes the top zero.
By the factor theorem, $x^3+27\equiv(x+3)(x^2-3x+9)$. @ «x^2-3x+9»
Integrate term by term. @ ‹\frac{1}{3}x^3-\frac{3}{2}x^2+9x›

1;2;\left(\frac{x^3-2}{x}\right)^2;\frac{11}{5};Divide inside the bracket first, then square.
Inside the bracket is $x^2-2x^{-1}$. Square it. @ «x^4-4x+4x^{-2}»
Integrate term by term. @ ‹\frac{1}{5}x^5-2x^2-4x^{-1}›

4;9;\frac{x^2-x}{x+\sqrt{x}};\frac{119}{6};Take $\sqrt{x}$ out of the bottom and factorise the top.
$x^2-x\equiv x(\sqrt{x}-1)(\sqrt{x}+1)$ and $x+\sqrt{x}\equiv\sqrt{x}(\sqrt{x}+1)$. @ «\sqrt{x}(\sqrt{x}-1)»
Expand. @ «x-x^{1/2}»
Integrate term by term. @ ‹\frac{1}{2}x^2-\frac{2}{3}x^{3/2}›

0;1;(1+\sqrt{x})(1-\sqrt{x})(1+x);\frac{2}{3};Difference of two squares, more than once.
Use the difference of two squares on the first two brackets. @ «(1-x)(1+x)»
And again. @ «1-x^2»
Integrate term by term. @ ‹x-\frac{1}{3}x^3›

1;2;\frac{(x+1)^4-(x-1)^4}{x};\frac{80}{3};Expand both. The even powers cancel.
$(x+1)^4-(x-1)^4\equiv 8x^3+8x$. @ «8x^2+8»
Integrate term by term. @ ‹\frac{8}{3}x^3+8x›

1;4;\frac{(x+\sqrt{x})^2-x}{x\sqrt{x}};\frac{32}{3};Expand the top and see what cancels.
The top simplifies to $x^2+2x^{3/2}$. Divide by $x^{3/2}$. @ «x^{1/2}+2»
Integrate term by term. @ ‹\frac{2}{3}x^{3/2}+2x›

0;1;(2x+1)^4-(2x-1)^4;24;Expand both brackets. Half the terms cancel.
Expand and subtract. @ «64x^3+16x»
Integrate term by term. @ ‹16x^4+8x^2›

1;4;\frac{\sqrt{x}(x-3)^2}{x^2};\frac{5}{3};Combine the powers of $x$ outside the bracket first.
$\frac{\sqrt{x}}{x^2}\equiv x^{-3/2}$. Expand and multiply through. @ «x^{1/2}-6x^{-1/2}+9x^{-3/2}»
Integrate term by term. @ ‹\frac{2}{3}x^{3/2}-12x^{1/2}-18x^{-1/2}›

0;1;\frac{x^6-64}{x^2-4};\frac{263}{15};Let $y=x^2$. Then the top is $y^3-64$.
Difference of two cubes in $x^2$: $x^6-64\equiv(x^2-4)(x^4+4x^2+16)$. @ «x^4+4x^2+16»
Integrate term by term. @ ‹\frac{1}{5}x^5+\frac{4}{3}x^3+16x›
`,
M: String.raw`
0;1;e^{\sqrt{x}};2;Substitute $u=\sqrt{x}$, then use parts.
Let $u=\sqrt{x}$, so $x=u^2$ and $dx=2u\,du$. @ «u;0;1;2u e^{u}»
Integrate by parts. @ ‹0;1;2u e^{u}-2e^{u}›

0;\frac{\pi}{2};\sin^3 x;\frac{2}{3};Split off one $\sin x$ and use $\sin^2 x+\cos^2 x\equiv 1$.
$\sin^3 x\equiv(1-\cos^2 x)\sin x$. @ «\sin x-\cos^2 x\sin x»
Reverse chain rule on the second term. @ ‹-\cos x+\frac{1}{3}\cos^3 x›

0;1;x e^{2x};\frac{e^2+1}{4};Integration by parts, differentiating $x$.
Parts with $u=x$ and $\frac{dv}{dx}=e^{2x}$. @ ‹\frac{1}{2}x e^{2x}› - «\frac{1}{2}e^{2x}»
Integrate again. @ ‹\frac{1}{2}x e^{2x}-\frac{1}{4}e^{2x}›

1;e;x^2\ln x;\frac{2e^3+1}{9};Integration by parts, differentiating $\ln x$.
Parts with $u=\ln x$ and $\frac{dv}{dx}=x^2$. @ ‹\frac{1}{3}x^3\ln x› - «\frac{1}{3}x^2»
Integrate again. @ ‹\frac{1}{3}x^3\ln x-\frac{1}{9}x^3›

0;\frac{\pi}{4};\tan^2 x;1-\frac{\pi}{4};Which identity links $\tan^2 x$ to something you can integrate?
$\tan^2 x\equiv\sec^2 x-1$. @ «\sec^2 x-1»
$\sec^2 x$ integrates to $\tan x$. @ ‹\tan x-x›

3;4;\frac{1}{x^2-3x+2};\ln\frac{4}{3};Factorise the bottom and use partial fractions.
Partial fractions: $\frac{1}{(x-1)(x-2)}\equiv\frac{1}{x-2}-\frac{1}{x-1}$. @ «\frac{1}{x-2}-\frac{1}{x-1}»
Integrate each part. @ ‹\ln(x-2)-\ln(x-1)›
Substitute the limits. @ \ln\frac{2}{3}-\ln\frac{1}{2}

0;1;\frac{x}{(1+x)^2};\ln 2-\frac{1}{2};Substitute $u=1+x$, or write the top as $(1+x)-1$.
Let $u=1+x$. @ «u;1;2;\frac{u-1}{u^2}»
Split the fraction. @ «u;1;2;\frac{1}{u}-u^{-2}»
Integrate. @ ‹1;2;\ln u+\frac{1}{u}›

0;\frac{\pi}{2};x^2\cos x;\frac{\pi^2}{4}-2;Integration by parts, twice.
Parts with $u=x^2$. @ ‹x^2\sin x› - «2x\sin x»
Parts again on the second integral. @ ‹x^2\sin x+2x\cos x-2\sin x›

0;1;x\sqrt{1-x};\frac{4}{15};Substitute $u=1-x$ and watch the limits.
Let $u=1-x$, so $dx=-du$, which swaps the limits back. @ «u;0;1;(1-u)\sqrt{u}»
Expand. @ «u;0;1;u^{1/2}-u^{3/2}»
Integrate. @ ‹0;1;\frac{2}{3}u^{3/2}-\frac{2}{5}u^{5/2}›

0;\frac{\pi}{4};\sec^4 x;\frac{4}{3};Turn two of the four $\sec x$ factors into $\tan x$.
$\sec^4 x\equiv(1+\tan^2 x)\sec^2 x$. @ «\sec^2 x+\tan^2 x\sec^2 x»
Let $u=\tan x$, so $du=\sec^2 x\,dx$. @ «u;0;1;1+u^2»
Integrate. @ ‹0;1;u+\frac{1}{3}u^3›

1;e;(\ln x)^2;e-2;Integration by parts with $\frac{dv}{dx}=1$.
Parts with $u=(\ln x)^2$ and $\frac{dv}{dx}=1$. @ ‹x(\ln x)^2› - «2\ln x»
Parts again: $\ln x$ integrates to $x\ln x-x$. @ ‹x(\ln x)^2-2x\ln x+2x›

0;\frac{\pi}{2};\frac{\sin 2x}{1+\sin^2 x};\ln 2;Differentiate the bottom.
The derivative of $1+\sin^2 x$ is $2\sin x\cos x\equiv\sin 2x$, which is the top. @ ‹\ln(1+\sin^2 x)›

0;\ln 2;\frac{e^{2x}}{1+e^x};1-\ln\frac{3}{2};Substitute $u=1+e^x$.
Let $u=1+e^x$, so $du=e^x\,dx$ and the other $e^x$ is $u-1$. @ «u;2;3;\frac{u-1}{u}»
Split the fraction. @ «u;2;3;1-\frac{1}{u}»
Integrate. @ ‹2;3;u-\ln u›

0;1;\sqrt{4-x^2};\frac{\pi}{3}+\frac{\sqrt{3}}{2};Substitute $x=2\sin t$.
Let $x=2\sin t$, so $dx=2\cos t\,dt$. @ «t;0;\frac{\pi}{6};4\cos^2 t»
Use $2\cos^2 t\equiv 1+\cos 2t$. @ «t;0;\frac{\pi}{6};2+2\cos 2t»
Integrate. @ ‹0;\frac{\pi}{6};2t+\sin 2t›

0;\frac{\pi}{2};\sin^2 x\cos^2 x;\frac{\pi}{16};Use the double angle formula for $\sin 2x$ first.
$\sin x\cos x\equiv\frac{1}{2}\sin 2x$. @ «\frac{1}{4}\sin^2 2x»
$\sin^2 2x\equiv\frac{1}{2}(1-\cos 4x)$. @ «\frac{1}{8}-\frac{1}{8}\cos 4x»
Integrate. @ ‹\frac{1}{8}x-\frac{1}{32}\sin 4x›

0;\frac{\pi}{2};\sin^2 x\cos^3 x;\frac{2}{15};Split off one $\cos x$.
$\cos^3 x\equiv(1-\sin^2 x)\cos x$. Let $u=\sin x$. @ «u;0;1;u^2(1-u^2)»
Integrate. @ ‹0;1;\frac{1}{3}u^3-\frac{1}{5}u^5›

0;1;\frac{x^3}{x^2+1};\frac{1-\ln 2}{2};Substitute $u=x^2+1$, or divide first.
Let $u=x^2+1$, so $x\,dx=\frac{1}{2}du$ and $x^2=u-1$. @ «u;1;2;\frac{u-1}{2u}»
Integrate. @ ‹1;2;\frac{1}{2}u-\frac{1}{2}\ln u›

0;1;\frac{3x+5}{(x+1)(x+2)};\ln 6;Partial fractions.
$\frac{3x+5}{(x+1)(x+2)}\equiv\frac{2}{x+1}+\frac{1}{x+2}$. @ «\frac{2}{x+1}+\frac{1}{x+2}»
Integrate. @ ‹2\ln(x+1)+\ln(x+2)›
Substitute the limits. @ 2\ln 2+\ln 3-\ln 2

0;1;\frac{1}{(x+1)^2(x+2)};\frac{1}{2}+\ln\frac{3}{4};Partial fractions with a repeated factor: you need three terms.
$\frac{1}{(x+1)^2(x+2)}\equiv\frac{1}{x+2}-\frac{1}{x+1}+\frac{1}{(x+1)^2}$. @ «\frac{1}{x+2}-\frac{1}{x+1}+\frac{1}{(x+1)^2}»
Integrate. @ ‹\ln(x+2)-\ln(x+1)-\frac{1}{x+1}›

0;\frac{\pi}{3};x\sec^2 x;\frac{\pi\sqrt{3}}{3}-\ln 2;Integration by parts. What does $\sec^2 x$ integrate to?
Parts with $u=x$ and $\frac{dv}{dx}=\sec^2 x$. @ ‹x\tan x› - «\tan x»
$\tan x$ integrates to $-\ln(\cos x)$ here. @ ‹x\tan x+\ln(\cos x)›

1;4;\frac{1}{x+\sqrt{x}};2\ln\frac{3}{2};Substitute $u=\sqrt{x}$.
Let $u=\sqrt{x}$, so $dx=2u\,du$. @ «u;1;2;\frac{2u}{u^2+u}»
Cancel $u$. @ «u;1;2;\frac{2}{u+1}»
Integrate. @ ‹1;2;2\ln(u+1)›

0;\frac{\pi}{2};e^x\sin x;\frac{e^{\pi/2}+1}{2};Integrate by parts twice, then look for the original integral.
Call the integral $I$. Parts once. @ ‹e^x\sin x› - «e^x\cos x»
Parts again brings back $-I$. Add $I$ to both sides. @2 ‹e^x\sin x-e^x\cos x›
Substitute the limits. @2 e^{\pi/2}+1

0;1;\ln(1+x);2\ln 2-1;Integration by parts with $\frac{dv}{dx}=1$.
Parts with $u=\ln(1+x)$ and $\frac{dv}{dx}=1$. @ ‹x\ln(1+x)› - «\frac{x}{1+x}»
$\frac{x}{1+x}\equiv 1-\frac{1}{1+x}$. @ ‹x\ln(1+x)-x+\ln(1+x)›

0;1;\frac{1}{1+e^x};\ln\frac{2e}{e+1};Multiply the top and bottom by $e^{-x}$.
Multiply the top and bottom by $e^{-x}$. @ «\frac{e^{-x}}{e^{-x}+1}»
The top is minus the derivative of the bottom. @ ‹-\ln(1+e^{-x})›
Substitute the limits. @ \ln 2-\ln(1+e^{-1})

0;\frac{\pi}{4};(\sin x+\cos x)^2;\frac{\pi}{4}+\frac{1}{2};Expand and use two identities.
$(\sin x+\cos x)^2\equiv 1+\sin 2x$. @ «1+\sin 2x»
Integrate. @ ‹x-\frac{1}{2}\cos 2x›

0;\frac{\pi}{4};\frac{1-\tan x}{1+\tan x};\frac{1}{2}\ln 2;Multiply the top and bottom by $\cos x$.
Multiply the top and bottom by $\cos x$. @ «\frac{\cos x-\sin x}{\cos x+\sin x}»
The top is the derivative of the bottom. @ ‹\ln(\cos x+\sin x)›
Substitute the limits. @ \ln\sqrt{2}

e;e^2;\frac{1}{x\ln x};\ln 2;What is the derivative of $\ln x$?
Let $u=\ln x$, so $du=\frac{1}{x}\,dx$. @ «u;1;2;\frac{1}{u}»
Integrate. @ ‹1;2;\ln u›

0;1;x^2e^{-x};2-\frac{5}{e};Integration by parts, twice.
Parts with $u=x^2$. @ ‹-x^2e^{-x}› + «2x e^{-x}»
Parts again. @ ‹-x^2e^{-x}-2x e^{-x}-2e^{-x}›

0;\frac{\pi}{2};e^{\sin x}\sin 2x;2;Write $\sin 2x$ in terms of $\sin x$ and $\cos x$, then substitute.
$\sin 2x\equiv 2\sin x\cos x$. Let $u=\sin x$. @ «u;0;1;2u e^{u}»
Integrate by parts. @ ‹0;1;2u e^{u}-2e^{u}›

0;3;\frac{x}{\sqrt{x+1}};\frac{8}{3};Substitute $u=x+1$.
Let $u=x+1$. @ «u;1;4;\frac{u-1}{\sqrt{u}}»
Split the fraction. @ «u;1;4;u^{1/2}-u^{-1/2}»
Integrate. @ ‹1;4;\frac{2}{3}u^{3/2}-2u^{1/2}›

1;e;\frac{\ln x}{x^2};1-\frac{2}{e};Integration by parts, differentiating $\ln x$.
Parts with $u=\ln x$ and $\frac{dv}{dx}=x^{-2}$. @ ‹-\frac{\ln x}{x}› + «x^{-2}»
Integrate again. @ ‹-\frac{\ln x}{x}-\frac{1}{x}›

0;\frac{\pi}{4};\tan^3 x;\frac{1-\ln 2}{2};Swap $\tan^2 x$ for $\sec^2 x-1$.
$\tan^3 x\equiv\tan x\sec^2 x-\tan x$. @ «\tan x\sec^2 x-\tan x»
Reverse chain rule on the first term. @ ‹\frac{1}{2}\tan^2 x+\ln(\cos x)›
Substitute the limits. @ \frac{1}{2}+\ln\frac{1}{\sqrt{2}}

0;\frac{\pi}{2};\sin x\sin 2x;\frac{2}{3};Use the double angle formula.
$\sin x\sin 2x\equiv 2\sin^2 x\cos x$. @ «2\sin^2 x\cos x»
Reverse chain rule. @ ‹\frac{2}{3}\sin^3 x›

0;1;\frac{x}{\sqrt{4-x^2}};2-\sqrt{3};Differentiate $4-x^2$ and compare with the top.
Reverse chain rule: $\sqrt{4-x^2}$ differentiates to $\frac{-x}{\sqrt{4-x^2}}$. @ ‹-\sqrt{4-x^2}›

0;1;\frac{1}{4-x^2};\frac{1}{4}\ln 3;Factorise the bottom and use partial fractions.
$\frac{1}{(2-x)(2+x)}\equiv\frac{1}{4(2-x)}+\frac{1}{4(2+x)}$. @ «\frac{1}{4(2-x)}+\frac{1}{4(2+x)}»
Integrate, watching the sign on the first term. @ ‹-\frac{1}{4}\ln(2-x)+\frac{1}{4}\ln(2+x)›

4;9;\frac{1}{\sqrt{x}(\sqrt{x}-1)};2\ln 2;Substitute $u=\sqrt{x}-1$ or $u=\sqrt{x}$.
Let $u=\sqrt{x}-1$, so $\frac{1}{\sqrt{x}}\,dx=2\,du$. @ «u;1;2;\frac{2}{u}»
Integrate. @ ‹1;2;2\ln u›

\frac{\pi}{6};\frac{\pi}{2};\cot^2 x;\sqrt{3}-\frac{\pi}{3};Use the identity with $\operatorname{cosec}^2 x$.
$\cot^2 x\equiv\operatorname{cosec}^2 x-1$. @ «\operatorname{cosec}^2 x-1»
$\operatorname{cosec}^2 x$ integrates to $-\cot x$. @ ‹-\cot x-x›

0;\pi;x\sin^2 x;\frac{\pi^2}{4};Use a double angle formula before parts.
$\sin^2 x\equiv\frac{1}{2}(1-\cos 2x)$. @ «\frac{1}{2}x-\frac{1}{2}x\cos 2x»
Use parts on $x\cos 2x$. @ ‹\frac{1}{4}x^2-\frac{1}{4}x\sin 2x-\frac{1}{8}\cos 2x›

1;4;\frac{\ln x}{\sqrt{x}};8\ln 2-4;Integration by parts, differentiating $\ln x$.
Parts with $u=\ln x$ and $\frac{dv}{dx}=x^{-1/2}$. @ ‹2\sqrt{x}\ln x› - «2x^{-1/2}»
Integrate again. @ ‹2\sqrt{x}\ln x-4\sqrt{x}›
Substitute, using $\ln 4\equiv 2\ln 2$. @ 4\ln 4-8+4

0;1;x\,2^x;\frac{2}{\ln 2}-\frac{1}{(\ln 2)^2};Integrate $2^x$ first: divide by $\ln 2$.
$2^x$ integrates to $\frac{2^x}{\ln 2}$. Use parts with $u=x$. @ ‹\frac{x\,2^x}{\ln 2}› - «\frac{2^x}{\ln 2}»
Integrate again. @ ‹\frac{x\,2^x}{\ln 2}-\frac{2^x}{(\ln 2)^2}›

0;1;x^3e^{x^2};\frac{1}{2};Substitute $u=x^2$, then use parts.
Let $u=x^2$, so $x\,dx=\frac{1}{2}du$. @ «u;0;1;\frac{1}{2}u e^{u}»
Integrate by parts. @ ‹0;1;\frac{1}{2}u e^{u}-\frac{1}{2}e^{u}›

0;\frac{\pi}{2};\cos^4 x;\frac{3\pi}{16};Write it as $(\cos^2 x)^2$ and use double angles twice.
$\cos^2 x\equiv\frac{1}{2}(1+\cos 2x)$. @ «\frac{1}{4}(1+2\cos 2x+\cos^2 2x)»
$\cos^2 2x\equiv\frac{1}{2}(1+\cos 4x)$. @ «\frac{3}{8}+\frac{1}{2}\cos 2x+\frac{1}{8}\cos 4x»
Integrate. @ ‹\frac{3}{8}x+\frac{1}{4}\sin 2x+\frac{1}{32}\sin 4x›

0;\frac{\pi}{2};\frac{\sin 2x}{(1+\cos x)^2};2\ln 2-1;Substitute $u=1+\cos x$ after using a double angle formula.
$\sin 2x\equiv 2\sin x\cos x$. Let $u=1+\cos x$, so $\sin x\,dx=-du$. @ «u;1;2;\frac{2(u-1)}{u^2}»
Split the fraction. @ «u;1;2;\frac{2}{u}-\frac{2}{u^2}»
Integrate. @ ‹1;2;2\ln u+\frac{2}{u}›

1;2;\frac{x^2+1}{x(x+1)};1+\ln\frac{8}{9};The fraction is improper, so divide first.
$\frac{x^2+1}{x(x+1)}\equiv 1+\frac{1}{x}-\frac{2}{x+1}$. @ «1+\frac{1}{x}-\frac{2}{x+1}»
Integrate. @ ‹x+\ln x-2\ln(x+1)›
Substitute the limits. @ 1+\ln 2-2\ln 3+2\ln 2

0;1;\frac{1}{(1+x^2)^{3/2}};\frac{\sqrt{2}}{2};Substitute $x=\tan t$.
Let $x=\tan t$, so $dx=\sec^2 t\,dt$ and $(1+x^2)^{3/2}=\sec^3 t$. @ «t;0;\frac{\pi}{4};\cos t»
Integrate. @ ‹0;\frac{\pi}{4};\sin t›

\frac{\pi}{4};\frac{\pi}{3};\frac{1}{\sin x\cos x};\frac{1}{2}\ln 3;Divide the top and bottom by $\cos^2 x$.
Divide the top and bottom by $\cos^2 x$. @ «\frac{\sec^2 x}{\tan x}»
The top is the derivative of the bottom. @ ‹\ln(\tan x)›
Substitute the limits. @ \ln\sqrt{3}

0;\ln 3;e^x\sqrt{1+e^x};\frac{16-4\sqrt{2}}{3};Substitute $u=1+e^x$.
Let $u=1+e^x$, so $du=e^x\,dx$. @ «u;2;4;\sqrt{u}»
Integrate. @ ‹2;4;\frac{2}{3}u^{3/2}›

0;1;x\ln(1+x);\frac{1}{4};Parts, then algebraic division.
Parts with $u=\ln(1+x)$. @ ‹\frac{1}{2}x^2\ln(1+x)› - «\frac{x^2}{2(1+x)}»
Divide: $\frac{x^2}{1+x}\equiv x-1+\frac{1}{1+x}$. @ ‹\frac{1}{2}x^2\ln(1+x)-\frac{1}{4}x^2+\frac{1}{2}x-\frac{1}{2}\ln(1+x)›

0;\frac{\pi}{2};\sqrt{1-\cos x};2\sqrt{2}-2;Use $\cos x\equiv 1-2\sin^2\frac{x}{2}$.
$1-\cos x\equiv 2\sin^2\frac{x}{2}$, and $\sin\frac{x}{2}$ is positive here. @ «\sqrt{2}\sin\frac{x}{2}»
Integrate. @ ‹-2\sqrt{2}\cos\frac{x}{2}›

0;\frac{\pi}{3};\sin x\tan x;\ln(2+\sqrt{3})-\frac{\sqrt{3}}{2};Write everything in terms of $\cos x$.
$\sin x\tan x\equiv\frac{1-\cos^2 x}{\cos x}$. @ «\sec x-\cos x»
Integrate ($\sec x$ is in the formula booklet). @ ‹\ln(\sec x+\tan x)-\sin x›

2;5;\frac{x}{\sqrt{x-1}};\frac{20}{3};Substitute $u=x-1$.
Let $u=x-1$. @ «u;1;4;\frac{u+1}{\sqrt{u}}»
Split the fraction. @ «u;1;4;u^{1/2}+u^{-1/2}»
Integrate. @ ‹1;4;\frac{2}{3}u^{3/2}+2u^{1/2}›

0;1;\frac{e^x}{e^{2x}+3e^x+2};\ln\frac{3(e+1)}{2(e+2)};Substitute $u=e^x$, then factorise.
Let $u=e^x$. @ «u;1;e;\frac{1}{(u+1)(u+2)}»
Partial fractions. @ «u;1;e;\frac{1}{u+1}-\frac{1}{u+2}»
Integrate. @ ‹1;e;\ln(u+1)-\ln(u+2)›

0;\frac{\pi}{2};\cos^5 x;\frac{8}{15};Split off one $\cos x$ and write the rest in $\sin x$.
$\cos^5 x\equiv(1-\sin^2 x)^2\cos x$. Let $u=\sin x$. @ «u;0;1;(1-u^2)^2»
Expand and integrate. @ ‹0;1;u-\frac{2}{3}u^3+\frac{1}{5}u^5›

1;e^2;\frac{(\ln x)^3}{x};4;Reverse chain rule: spot the derivative of $\ln x$.
Let $u=\ln x$, so $du=\frac{1}{x}\,dx$. @ «u;0;2;u^3»
Integrate. @ ‹0;2;\frac{1}{4}u^4›

0;1;\frac{(x+1)^2}{x^2+1};1+\ln 2;Expand the top and compare it with the bottom.
$(x+1)^2\equiv(x^2+1)+2x$. @ «1+\frac{2x}{x^2+1}»
The second top is the derivative of its bottom. @ ‹x+\ln(x^2+1)›

0;\frac{\pi}{6};\frac{1}{1-\sin x};\sqrt{3}-1;Multiply the top and bottom by $1+\sin x$.
Multiply the top and bottom by $1+\sin x$. @ «\frac{1+\sin x}{\cos^2 x}»
Split the fraction. @ «\sec^2 x+\sec x\tan x»
Both are standard results. @ ‹\tan x+\sec x›

0;9;\frac{1}{1+\sqrt{x}};6-4\ln 2;Substitute $u=\sqrt{x}$ or $u=1+\sqrt{x}$.
Let $u=\sqrt{x}$, so $dx=2u\,du$. @ «u;0;3;\frac{2u}{1+u}»
$\frac{2u}{1+u}\equiv 2-\frac{2}{1+u}$. @ «u;0;3;2-\frac{2}{1+u}»
Integrate. @ ‹0;3;2u-2\ln(1+u)›

0;\frac{\pi}{2};x\sin x\cos x;\frac{\pi}{8};Combine the trig first, then use parts.
$\sin x\cos x\equiv\frac{1}{2}\sin 2x$. @ «\frac{1}{2}x\sin 2x»
Integrate by parts. @ ‹-\frac{1}{4}x\cos 2x+\frac{1}{8}\sin 2x›

2;3;\frac{x^3}{x^2-1};\frac{5}{2}+\frac{1}{2}\ln\frac{8}{3};Divide first, then look for the derivative of the bottom.
$\frac{x^3}{x^2-1}\equiv x+\frac{x}{x^2-1}$. @ «x+\frac{x}{x^2-1}»
Integrate. @ ‹\frac{1}{2}x^2+\frac{1}{2}\ln(x^2-1)›

1;2;\frac{\ln x}{x^3};\frac{3}{16}-\frac{1}{8}\ln 2;Integration by parts, differentiating $\ln x$.
Parts with $u=\ln x$ and $\frac{dv}{dx}=x^{-3}$. @ ‹-\frac{\ln x}{2x^2}› + «\frac{1}{2x^3}»
Integrate again. @ ‹-\frac{\ln x}{2x^2}-\frac{1}{4x^2}›
`,
H: String.raw`
0;\infty;\frac{1}{(x+1)(x^2+1)};\frac{\pi}{4};Partial fractions: $\frac{A}{x+1}+\frac{Bx+C}{x^2+1}$.
$\frac{1}{(x+1)(x^2+1)}\equiv\frac{1}{2(x+1)}+\frac{1-x}{2(x^2+1)}$. @ «\frac{1}{2(x+1)}-\frac{x}{2(x^2+1)}+\frac{1}{2(x^2+1)}»
Integrate and combine the logs. The log tends to $\ln 1$ at infinity. @ ‹\frac{1}{2}\ln\frac{x+1}{\sqrt{x^2+1}}+\frac{1}{2}\arctan x›

0;\infty;x^2e^{-x};2;Parts twice. What does $x^2e^{-x}$ tend to at infinity?
Parts once: the bracket is zero at both ends. @ «2x e^{-x}»
Parts again. Each $x^ne^{-x}$ tends to $0$. @ ‹-2x e^{-x}-2e^{-x}›

0;1;\arsinh x;1-\sqrt{2}+\ln(1+\sqrt{2});Integration by parts with $\frac{dv}{dx}=1$.
Parts with $u=\arsinh x$ and $\frac{dv}{dx}=1$. @ ‹x\arsinh x› - «\frac{x}{\sqrt{x^2+1}}»
Reverse chain rule. @ ‹x\arsinh x-\sqrt{x^2+1}›
Use $\arsinh 1\equiv\ln(1+\sqrt{2})$. @ \ln(1+\sqrt{2})-\sqrt{2}+1

-2;\infty;\frac{1}{x^2+4x+13};\frac{\pi}{6};Complete the square.
$x^2+4x+13\equiv(x+2)^2+9$. @ «\frac{1}{(x+2)^2+3^2}»
Standard arctan result with $a=3$. @ ‹\frac{1}{3}\arctan\frac{x+2}{3}›

0;1;\arctan x;\frac{\pi}{4}-\frac{1}{2}\ln 2;Integration by parts with $\frac{dv}{dx}=1$.
Parts with $u=\arctan x$. @ ‹x\arctan x› - «\frac{x}{1+x^2}»
Reverse chain rule. @ ‹x\arctan x-\frac{1}{2}\ln(1+x^2)›

0;\frac{1}{2};\arcsin x;\frac{\pi}{12}+\frac{\sqrt{3}}{2}-1;Integration by parts with $\frac{dv}{dx}=1$.
Parts with $u=\arcsin x$. @ ‹x\arcsin x› - «\frac{x}{\sqrt{1-x^2}}»
Reverse chain rule. @ ‹x\arcsin x+\sqrt{1-x^2}›

1;3;\frac{1}{\sqrt{x^2-2x+5}};\ln(1+\sqrt{2});Complete the square and match it to a standard result.
$x^2-2x+5\equiv(x-1)^2+4$. @ «\frac{1}{\sqrt{(x-1)^2+2^2}}»
Standard arsinh result. @ ‹\arsinh\frac{x-1}{2}›

0;2;\frac{1}{\sqrt{4x-x^2}};\frac{\pi}{2};Complete the square under the root. It's improper at $x=0$.
$4x-x^2\equiv 4-(x-2)^2$. @ «\frac{1}{\sqrt{4-(x-2)^2}}»
Standard arcsin result. It has a finite limit as $x\to 0$. @ ‹\arcsin\frac{x-2}{2}›

0;\ln 2;\sinh^2 x;\frac{15}{32}-\frac{1}{2}\ln 2;Use $\cosh 2x\equiv 1+2\sinh^2 x$.
$\sinh^2 x\equiv\frac{1}{2}(\cosh 2x-1)$. @ «\frac{1}{2}\cosh 2x-\frac{1}{2}»
Integrate, then use $\sinh(2\ln 2)\equiv\frac{15}{8}$. @ ‹\frac{1}{4}\sinh 2x-\frac{1}{2}x›

0;\ln 3;\cosh^3 x;\frac{172}{81};Split off one $\cosh x$.
$\cosh^3 x\equiv(1+\sinh^2 x)\cosh x$. @ «\cosh x+\sinh^2 x\cosh x»
Integrate, then use $\sinh(\ln 3)\equiv\frac{4}{3}$. @ ‹\sinh x+\frac{1}{3}\sinh^3 x›

0;\infty;\frac{1}{\cosh x};\frac{\pi}{2};Write $\cosh x$ in exponentials and multiply through by $e^x$.
$\frac{1}{\cosh x}\equiv\frac{2}{e^x+e^{-x}}$. @ «\frac{2e^x}{e^{2x}+1}»
Let $u=e^x$. @ «u;1;\infty;\frac{2}{u^2+1}»
Integrate. @ ‹1;\infty;2\arctan u›

0;1;x\arctan x;\frac{\pi}{4}-\frac{1}{2};Parts, differentiating $\arctan x$.
Parts with $u=\arctan x$. @ ‹\frac{1}{2}x^2\arctan x› - «\frac{x^2}{2(1+x^2)}»
$\frac{x^2}{1+x^2}\equiv 1-\frac{1}{1+x^2}$. @ ‹\frac{1}{2}x^2\arctan x-\frac{1}{2}x+\frac{1}{2}\arctan x›

0;3;\sqrt{x^2+9};\frac{9}{2}\left(\sqrt{2}+\ln(1+\sqrt{2})\right);Substitute $x=3\sinh u$.
Let $x=3\sinh u$. The top limit is $u=\arsinh 1$. @ «u;0;\ln(1+\sqrt{2});9\cosh^2 u»
$\cosh^2 u\equiv\frac{1}{2}(1+\cosh 2u)$ and $\frac{1}{2}\sinh 2u\equiv\sinh u\cosh u$. @ ‹0;\ln(1+\sqrt{2});\frac{9}{2}(u+\sinh u\cosh u)›
At the top limit $\sinh u=1$ and $\cosh u=\sqrt{2}$. @ \frac{9}{2}(\ln(1+\sqrt{2})+\sqrt{2})

0;\infty;e^{-x}\cos x;\frac{1}{2};Parts twice brings the original integral back.
Call the integral $I$. Parts once. @ ‹-e^{-x}\cos x› - «e^{-x}\sin x»
Parts again gives $I=1-I$. Add $I$ to both sides. @2 ‹e^{-x}(\sin x-\cos x)›
$e^{-x}$ tends to $0$ at infinity. @2 1

0;1;\frac{\ln x}{\sqrt{x}};-4;Improper at $x=0$. Use parts, then the limit of $\sqrt{x}\ln x$.
Parts with $u=\ln x$ and $\frac{dv}{dx}=x^{-1/2}$. @ ‹2\sqrt{x}\ln x-4\sqrt{x}›
As $x\to 0$, $\sqrt{x}\ln x\to 0$, so only the top limit counts. @ 0-4

0;1;\frac{x^4}{1+x^2};\frac{\pi}{4}-\frac{2}{3};Divide until the remainder is a constant.
$\frac{x^4}{1+x^2}\equiv x^2-1+\frac{1}{1+x^2}$. @ «x^2-1+\frac{1}{1+x^2}»
Integrate. @ ‹\frac{1}{3}x^3-x+\arctan x›

1;\infty;\frac{1}{x(x^2+1)};\frac{1}{2}\ln 2;Partial fractions, then combine the logs before taking the limit.
$\frac{1}{x(x^2+1)}\equiv\frac{1}{x}-\frac{x}{x^2+1}$. @ «\frac{1}{x}-\frac{x}{x^2+1}»
Integrate and combine the logs. @ ‹\ln\frac{x}{\sqrt{x^2+1}}›
The log tends to $\ln 1$ at infinity. @ 0-\ln\frac{1}{\sqrt{2}}

0;1;\frac{1+x}{1+x^2};\frac{\pi}{4}+\frac{1}{2}\ln 2;Split into two fractions, each with a different method.
Split the fraction. @ «\frac{1}{1+x^2}+\frac{x}{1+x^2}»
One gives arctan, the other a log. @ ‹\arctan x+\frac{1}{2}\ln(1+x^2)›

0;2;\frac{1}{(x^2+4)^2};\frac{\pi+2}{64};Substitute $x=2\tan t$.
Let $x=2\tan t$, so $dx=2\sec^2 t\,dt$ and $x^2+4=4\sec^2 t$. @ «t;0;\frac{\pi}{4};\frac{1}{8}\cos^2 t»
$\cos^2 t\equiv\frac{1}{2}(1+\cos 2t)$. @ ‹0;\frac{\pi}{4};\frac{1}{16}t+\frac{1}{32}\sin 2t›

0;\frac{1}{2};\artanh x;\frac{1}{4}\ln 3+\frac{1}{2}\ln\frac{3}{4};Integration by parts with $\frac{dv}{dx}=1$.
Parts with $u=\artanh x$. @ ‹x\artanh x› - «\frac{x}{1-x^2}»
Reverse chain rule. @ ‹x\artanh x+\frac{1}{2}\ln(1-x^2)›
Use $\artanh\frac{1}{2}\equiv\frac{1}{2}\ln 3$. @ \frac{1}{4}\ln 3+\frac{1}{2}\ln\frac{3}{4}

3;4;\frac{1}{\sqrt{x^2-4x+3}};\ln(2+\sqrt{3});Complete the square. It's improper at $x=3$.
$x^2-4x+3\equiv(x-2)^2-1$. @ «\frac{1}{\sqrt{(x-2)^2-1}}»
Standard arcosh result, with $\arcosh 1\equiv 0$. @ ‹\arcosh(x-2)›

0;\infty;\frac{1}{(x^2+1)(x^2+4)};\frac{\pi}{12};Treat $x^2$ as the variable when you split it.
$\frac{1}{(x^2+1)(x^2+4)}\equiv\frac{1}{3(x^2+1)}-\frac{1}{3(x^2+4)}$. @ «\frac{1}{3(x^2+1)}-\frac{1}{3(x^2+4)}»
Two arctan results. @ ‹\frac{1}{3}\arctan x-\frac{1}{6}\arctan\frac{x}{2}›

0;1;\frac{2x}{(x+1)(x^2+1)};\frac{\pi}{4}-\frac{1}{2}\ln 2;Partial fractions with a quadratic factor.
$\frac{2x}{(x+1)(x^2+1)}\equiv\frac{x+1}{x^2+1}-\frac{1}{x+1}$. @ «\frac{x}{x^2+1}+\frac{1}{x^2+1}-\frac{1}{x+1}»
Integrate. @ ‹\frac{1}{2}\ln(x^2+1)+\arctan x-\ln(x+1)›

0;\ln 2;e^x\sinh x;\frac{3}{4}-\frac{1}{2}\ln 2;Write $\sinh x$ in exponentials. Parts goes round in circles.
$e^x\sinh x\equiv\frac{1}{2}(e^{2x}-1)$. @ «\frac{1}{2}e^{2x}-\frac{1}{2}»
Integrate. @ ‹\frac{1}{4}e^{2x}-\frac{1}{2}x›

0;\infty;x^3e^{-x^2};\frac{1}{2};Substitute $u=x^2$.
Let $u=x^2$, so $x\,dx=\frac{1}{2}du$. @ «u;0;\infty;\frac{1}{2}u e^{-u}»
Integrate by parts. @ ‹0;\infty;-\frac{1}{2}u e^{-u}-\frac{1}{2}e^{-u}›

-1;1;\frac{1}{\sqrt{3-2x-x^2}};\frac{\pi}{2};Complete the square under the root. It's improper at $x=1$.
$3-2x-x^2\equiv 4-(x+1)^2$. @ «\frac{1}{\sqrt{4-(x+1)^2}}»
Standard arcsin result. @ ‹\arcsin\frac{x+1}{2}›

0;1;\frac{x+3}{\sqrt{4-x^2}};2-\sqrt{3}+\frac{\pi}{2};Split into two fractions.
Split the fraction. @ «\frac{x}{\sqrt{4-x^2}}+\frac{3}{\sqrt{4-x^2}}»
Reverse chain rule on the first, arcsin for the second. @ ‹-\sqrt{4-x^2}+3\arcsin\frac{x}{2}›

0;\frac{4}{3};\frac{1}{\sqrt{9x^2+16}};\frac{1}{3}\ln(1+\sqrt{2});Take the 9 out of the root, or substitute $u=3x$.
Let $u=3x$. @ «u;0;4;\frac{1}{3\sqrt{u^2+16}}»
Standard arsinh result. @ ‹0;4;\frac{1}{3}\arsinh\frac{u}{4}›

0;\infty;\frac{1}{(x+1)(x+2)(x+3)};\ln 2-\frac{1}{2}\ln 3;Partial fractions, then combine the logs before letting $x\to\infty$.
$\frac{1}{(x+1)(x+2)(x+3)}\equiv\frac{1}{2(x+1)}-\frac{1}{x+2}+\frac{1}{2(x+3)}$. @ «\frac{1}{2(x+1)}-\frac{1}{x+2}+\frac{1}{2(x+3)}»
Integrate and combine the logs. @ ‹\ln\frac{\sqrt{(x+1)(x+3)}}{x+2}›
The log tends to $\ln 1$ at infinity. @ 0-\ln\frac{\sqrt{3}}{2}

0;1;x\arsinh x;\frac{3}{4}\ln(1+\sqrt{2})-\frac{\sqrt{2}}{4};Substitute $x=\sinh u$, then use parts.
Let $x=\sinh u$. The top limit is $u=\arsinh 1$. @ «u;0;\ln(1+\sqrt{2});u\sinh u\cosh u»
$\sinh u\cosh u\equiv\frac{1}{2}\sinh 2u$, then parts. @ ‹0;\ln(1+\sqrt{2});\frac{1}{4}u\cosh 2u-\frac{1}{8}\sinh 2u›
At the top limit $\cosh 2u=3$ and $\sinh 2u=2\sqrt{2}$. @ \frac{3}{4}\ln(1+\sqrt{2})-\frac{2\sqrt{2}}{8}

0;\ln 2;\tanh^2 x;\ln 2-\frac{3}{5};Use the hyperbolic version of $\tan^2 x\equiv\sec^2 x-1$.
$\tanh^2 x\equiv 1-\sech^2 x$ (Osborn's rule changes the sign). @ «1-\sech^2 x»
Integrate, then use $\tanh(\ln 2)\equiv\frac{3}{5}$. @ ‹x-\tanh x›

0;1;\frac{1}{x^2+x+1};\frac{\pi\sqrt{3}}{9};Complete the square.
$x^2+x+1\equiv\left(x+\frac{1}{2}\right)^2+\frac{3}{4}$. @ «\frac{1}{\left(x+\frac{1}{2}\right)^2+\frac{3}{4}}»
Standard arctan result with $a=\frac{\sqrt{3}}{2}$. @ ‹\frac{2}{\sqrt{3}}\arctan\frac{2x+1}{\sqrt{3}}›
$\arctan\sqrt{3}\equiv\frac{\pi}{3}$ and $\arctan\frac{1}{\sqrt{3}}\equiv\frac{\pi}{6}$. @ \frac{2}{\sqrt{3}}\left(\frac{\pi}{3}-\frac{\pi}{6}\right)

1;\infty;\frac{\ln x}{x^2};1;Parts, then think about $\frac{\ln x}{x}$ at infinity.
Parts with $u=\ln x$. @ ‹-\frac{\ln x}{x}-\frac{1}{x}›
Both terms tend to $0$ at infinity. @ 0-(-1)

0;\infty;\frac{1}{e^x+e^{-x}+2};\frac{1}{2};Multiply the top and bottom by $e^x$ and factorise.
Multiply the top and bottom by $e^x$. @ «\frac{e^x}{(e^x+1)^2}»
Reverse chain rule. @ ‹-\frac{1}{e^x+1}›

0;1;\sqrt{\frac{1+x}{1-x}};\frac{\pi}{2}+1;Multiply inside the root by $\frac{1+x}{1+x}$. It's improper at $x=1$.
$\sqrt{\frac{1+x}{1-x}}\equiv\frac{1+x}{\sqrt{1-x^2}}$ on this interval. @ «\frac{1}{\sqrt{1-x^2}}+\frac{x}{\sqrt{1-x^2}}»
Integrate. @ ‹\arcsin x-\sqrt{1-x^2}›

0;3;\frac{x^2}{\sqrt{x^2+9}};\frac{9}{2}\left(\sqrt{2}-\ln(1+\sqrt{2})\right);Substitute $x=3\sinh u$.
Let $x=3\sinh u$. The top limit is $u=\arsinh 1$. @ «u;0;\ln(1+\sqrt{2});9\sinh^2 u»
$\sinh^2 u\equiv\frac{1}{2}(\cosh 2u-1)$. @ ‹0;\ln(1+\sqrt{2});\frac{9}{2}(\sinh u\cosh u-u)›

1;2;\frac{1}{x\sqrt{x^2-1}};\frac{\pi}{3};Substitute $u=\sqrt{x^2-1}$. It's improper at $x=1$.
Let $u=\sqrt{x^2-1}$, so $x\,dx=u\,du$ and $x^2=u^2+1$. @ «u;0;\sqrt{3};\frac{1}{u^2+1}»
Integrate. @ ‹0;\sqrt{3};\arctan u›

0;1;\frac{4}{(x+1)^2(x^2+1)};1+\ln 2;Partial fractions: a repeated factor and a quadratic factor.
$\frac{4}{(x+1)^2(x^2+1)}\equiv\frac{2}{x+1}+\frac{2}{(x+1)^2}-\frac{2x}{x^2+1}$. @ «\frac{2}{x+1}+\frac{2}{(x+1)^2}-\frac{2x}{x^2+1}»
Integrate. @ ‹2\ln(x+1)-\frac{2}{x+1}-\ln(x^2+1)›

0;\infty;e^{-2x}\sin x;\frac{1}{5};Parts twice brings the original integral back.
Call the integral $I$. Parts once. @ ‹-e^{-2x}\cos x› - «2e^{-2x}\cos x»
Parts again gives $I=1-4I$. Add $4I$ to both sides. @5 ‹-e^{-2x}(\cos x+2\sin x)›
$e^{-2x}$ tends to $0$ at infinity. @5 1

-\ln 2;\infty;\frac{1}{5\cosh x+3\sinh x};\frac{\pi}{8};Write it in exponentials, then substitute $u=e^x$.
$5\cosh x+3\sinh x\equiv 4e^x+e^{-x}$. @ «\frac{e^x}{4e^{2x}+1}»
Let $u=2e^x$. @ «u;1;\infty;\frac{1}{2(u^2+1)}»
Integrate. @ ‹1;\infty;\frac{1}{2}\arctan u›

0;\frac{1}{2};\frac{x^2}{\sqrt{1-x^2}};\frac{\pi}{12}-\frac{\sqrt{3}}{8};Substitute $x=\sin t$.
Let $x=\sin t$. @ «t;0;\frac{\pi}{6};\sin^2 t»
$\sin^2 t\equiv\frac{1}{2}(1-\cos 2t)$. @ ‹0;\frac{\pi}{6};\frac{1}{2}t-\frac{1}{4}\sin 2t›

0;1;x^2\arctan x;\frac{\pi}{12}-\frac{1}{6}+\frac{1}{6}\ln 2;Parts, then algebraic division.
Parts with $u=\arctan x$. @ ‹\frac{1}{3}x^3\arctan x› - «\frac{x^3}{3(1+x^2)}»
$\frac{x^3}{1+x^2}\equiv x-\frac{x}{1+x^2}$. @ ‹\frac{1}{3}x^3\arctan x-\frac{1}{6}x^2+\frac{1}{6}\ln(1+x^2)›

1;2;\arcosh x;2\ln(2+\sqrt{3})-\sqrt{3};Integration by parts with $\frac{dv}{dx}=1$.
Parts with $u=\arcosh x$. @ ‹x\arcosh x› - «\frac{x}{\sqrt{x^2-1}}»
Reverse chain rule. @ ‹x\arcosh x-\sqrt{x^2-1}›

0;\infty;\frac{2x}{(x+1)^2(x^2+1)};\frac{\pi}{2}-1;Compare $(x+1)^2$ with $x^2+1$.
$(x+1)^2-(x^2+1)\equiv 2x$, so the fraction splits neatly. @ «\frac{1}{x^2+1}-\frac{1}{(x+1)^2}»
Integrate. @ ‹\arctan x+\frac{1}{x+1}›

0;1;\frac{1}{\sqrt{x}(1+x)};\frac{\pi}{2};Substitute $u=\sqrt{x}$. It's improper at $x=0$.
Let $u=\sqrt{x}$, so $\frac{1}{\sqrt{x}}\,dx=2\,du$. @ «u;0;1;\frac{2}{1+u^2}»
Integrate. @ ‹0;1;2\arctan u›

0;\infty;\frac{\arctan x}{1+x^2};\frac{\pi^2}{8};What is the derivative of $\arctan x$?
Let $u=\arctan x$, so $du=\frac{1}{1+x^2}\,dx$. @ «u;0;\frac{\pi}{2};u»
Integrate. @ ‹0;\frac{\pi}{2};\frac{1}{2}u^2›

0;\ln 2;x\sinh x;\frac{5}{4}\ln 2-\frac{3}{4};Integration by parts.
Parts with $u=x$ and $\frac{dv}{dx}=\sinh x$. @ ‹x\cosh x› - «\cosh x»
Integrate, then use $\cosh(\ln 2)\equiv\frac{5}{4}$ and $\sinh(\ln 2)\equiv\frac{3}{4}$. @ ‹x\cosh x-\sinh x›

0;\ln 2;\cosh 2x\sinh x;\frac{37}{96};Write $\cosh 2x$ in terms of $\cosh x$.
$\cosh 2x\equiv 2\cosh^2 x-1$. Let $u=\cosh x$. @ «u;1;\frac{5}{4};2u^2-1»
Integrate. @ ‹1;\frac{5}{4};\frac{2}{3}u^3-u›

3;\infty;\frac{1}{x^2-4};\frac{1}{4}\ln 5;Partial fractions, then combine the logs.
$\frac{1}{x^2-4}\equiv\frac{1}{4(x-2)}-\frac{1}{4(x+2)}$. @ «\frac{1}{4(x-2)}-\frac{1}{4(x+2)}»
Integrate and combine the logs. @ ‹\frac{1}{4}\ln\frac{x-2}{x+2}›
The log tends to $\ln 1$ at infinity. @ 0-\frac{1}{4}\ln\frac{1}{5}

0;4;\frac{1}{(x^2+9)^{3/2}};\frac{4}{45};Substitute $x=3\tan t$ or $x=3\sinh u$.
Let $x=3\sinh u$, so $dx=3\cosh u\,du$ and $(x^2+9)^{3/2}=27\cosh^3 u$. @ «u;0;\ln 3;\frac{1}{9}\sech^2 u»
Integrate, then use $\tanh(\ln 3)\equiv\frac{4}{5}$. @ ‹0;\ln 3;\frac{1}{9}\tanh u›

-1;0;\frac{2x+3}{x^2+2x+2};\ln 2+\frac{\pi}{4};Write the top as the derivative of the bottom plus a constant.
$2x+3\equiv(2x+2)+1$ and $x^2+2x+2\equiv(x+1)^2+1$. @ «\frac{2x+2}{x^2+2x+2}+\frac{1}{(x+1)^2+1}»
Integrate. @ ‹\ln(x^2+2x+2)+\arctan(x+1)›

0;2;\frac{x^3}{\sqrt{4-x^2}};\frac{16}{3};Substitute $x=2\sin t$. It's improper at $x=2$.
Let $x=2\sin t$. @ «t;0;\frac{\pi}{2};8\sin^3 t»
$\sin^3 t\equiv(1-\cos^2 t)\sin t$. @ ‹0;\frac{\pi}{2};-8\cos t+\frac{8}{3}\cos^3 t›

0;\infty;e^{-x}\sin^2 x;\frac{2}{5};Use a double angle formula first.
$\sin^2 x\equiv\frac{1}{2}(1-\cos 2x)$. @ «\frac{1}{2}e^{-x}» - «\frac{1}{2}e^{-x}\cos 2x»
Parts twice on the second integral. @ ‹-\frac{1}{2}e^{-x}› - ‹\frac{1}{10}e^{-x}(2\sin 2x-\cos 2x)›
$e^{-x}$ tends to $0$ at infinity. @ \frac{1}{2}-\frac{1}{10}

0;1;\ln(1+x^2);\ln 2-2+\frac{\pi}{2};Integration by parts with $\frac{dv}{dx}=1$.
Parts with $u=\ln(1+x^2)$. @ ‹x\ln(1+x^2)› - «\frac{2x^2}{1+x^2}»
$\frac{2x^2}{1+x^2}\equiv 2-\frac{2}{1+x^2}$. @ ‹x\ln(1+x^2)-2x+2\arctan x›

0;1;(\ln x)^2;2;Parts twice. It's improper at $x=0$, where $x\ln x\to 0$.
Parts with $u=(\ln x)^2$ and $\frac{dv}{dx}=1$. The bracket is zero at both ends. @ «-2\ln x»
$\ln x$ integrates to $x\ln x-x$. @ ‹-2x\ln x+2x›

0;\frac{1}{\sqrt{3}};\frac{1}{1-x^4};\frac{1}{4}\ln(2+\sqrt{3})+\frac{\pi}{12};Split it using $1-x^4\equiv(1-x^2)(1+x^2)$.
$\frac{1}{1-x^4}\equiv\frac{1}{2(1-x^2)}+\frac{1}{2(1+x^2)}$. @ «\frac{1}{2(1-x^2)}+\frac{1}{2(1+x^2)}»
Standard results. @ ‹\frac{1}{4}\ln\frac{1+x}{1-x}+\frac{1}{2}\arctan x›
$\frac{\sqrt{3}+1}{\sqrt{3}-1}\equiv 2+\sqrt{3}$. @ \frac{1}{4}\ln(2+\sqrt{3})+\frac{1}{2}\times\frac{\pi}{6}

0;1;\frac{e^{\arctan x}}{1+x^2};e^{\pi/4}-1;What is the derivative of the power?
Let $u=\arctan x$, so $du=\frac{1}{1+x^2}\,dx$. @ «u;0;\frac{\pi}{4};e^{u}»
Integrate. @ ‹0;\frac{\pi}{4};e^{u}›

2;\infty;\frac{1}{x^3-x};\frac{1}{2}\ln\frac{4}{3};Factorise fully, then combine the logs before taking the limit.
$\frac{1}{x(x-1)(x+1)}\equiv\frac{1}{2(x-1)}+\frac{1}{2(x+1)}-\frac{1}{x}$. @ «\frac{1}{2(x-1)}+\frac{1}{2(x+1)}-\frac{1}{x}»
Integrate and combine the logs. @ ‹\frac{1}{2}\ln\frac{x^2-1}{x^2}›
The log tends to $\ln 1$ at infinity. @ 0-\frac{1}{2}\ln\frac{3}{4}

0;\ln 3;\sech^2 x\tanh^2 x;\frac{64}{375};What is the derivative of $\tanh x$?
Let $u=\tanh x$, and use $\tanh(\ln 3)\equiv\frac{4}{5}$. @ «u;0;\frac{4}{5};u^2»
Integrate. @ ‹0;\frac{4}{5};\frac{1}{3}u^3›

0;\infty;\frac{x^2}{(x^2+1)(x^2+4)};\frac{\pi}{6};Treat $x^2$ as the variable when you split it.
$\frac{x^2}{(x^2+1)(x^2+4)}\equiv\frac{4}{3(x^2+4)}-\frac{1}{3(x^2+1)}$. @ «\frac{4}{3(x^2+4)}-\frac{1}{3(x^2+1)}»
Two arctan results. @ ‹\frac{2}{3}\arctan\frac{x}{2}-\frac{1}{3}\arctan x›
`
};
