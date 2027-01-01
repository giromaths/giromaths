from helpers import *
ID, TITRE, GLY = "ipa", "Intégrales à paramètre", "F(x)"
RESUME = "Continuité et dérivation sous le signe intégrale (domination locale), fonction gamma, transformée de Laplace, intégrale gaussienne. Preuves, méthodes, pièges, exercices niveau grandes prépas."
COURS = r"""<div class="cr-intro"><b>Synthèse.</b> Soit $F(x)=\int_If(x,t)\,dt$. <b>Continuité</b> : si $x\mapsto f(x,t)$ est continue pour tout $t$, $t\mapsto f(x,t)$ continue par morceaux, et $|f(x,t)|\le\varphi(t)$ pour tout $x$ dans un intervalle $J$ (ou tout segment de $J$) avec $\varphi$ intégrable, alors $F$ est continue sur $J$. <b>Dérivation</b> : si de plus $\partial_xf(x,t)$ existe, est continue en $x$, cpm en $t$, et $|\partial_xf(x,t)|\le\psi(t)$ (intégrable, sur tout segment de $J$), alors $F$ est $\mathcal C^1$ et $F'(x)=\int_I\partial_xf(x,t)\,dt$. Exemples : $\Gamma$, transformée de Laplace, intégrale de Gauss.
<br><b>Niveau.</b> <span class="pc-st">★</span> programme ; <span class="pc-st">★★★</span> concours.</div>
""" + th("p1", "1. Continuité sous l'intégrale") + r"""
<div class="th"><b>Théorème 1 (continuité, domination).</b> Soit $f:J\times I\to\mathbb K$ ($I,J$ intervalles) telle que : (i) $\forall t$, $x\mapsto f(x,t)$ est continue sur $J$ ; (ii) $\forall x$, $t\mapsto f(x,t)$ est continue par morceaux et intégrable ; (iii) il existe $\varphi$ continue par morceaux positive intégrable sur $I$ telle que $|f(x,t)|\le\varphi(t)$ pour tout $(x,t)\in J\times I$. Alors $F(x)=\int_If(x,t)dt$ est définie et continue sur $J$. <b>La domination peut se faire sur tout segment de $J$</b> (continuité étant locale).</div>
""" + pf(r"""<p><b>Hypothèses.</b> Fixons $x_0\in J$ et une suite $x_k\to x_0$ dans $J$. Posons $g_k(t)=f(x_k,t)$.</p><p>(1) Pour tout $t$, $g_k(t)\to f(x_0,t)$ par (i) (convergence simple), et $f(x_0,\cdot)$ est continue par morceaux.</p><p>(2) $|g_k|\le\varphi$ intégrable, indépendante de $k$.</p><p>(3) Par convergence dominée : $F(x_k)=\int g_k\to\int f(x_0,t)dt=F(x_0)$. Ceci pour toute suite $x_k\to x_0$ : $F$ est continue en $x_0$. ∎</p>""") + r"""
<div class="exm"><b>Exemple 1 (fonction $\Gamma$).</b> $\Gamma(x)=\int_0^\infty t^{x-1}e^{-t}dt$ est continue sur $]0,+\infty[$. Sur $[a,b]\subset]0,\infty[$ : $t^{x-1}e^{-t}\le\varphi(t)=t^{a-1}e^{-t}$ si $t\le1$ et $t^{b-1}e^{-t}$ si $t\ge1$ ; $\varphi$ est intégrable. Sur $]0,\infty[$ tout entier, aucune domination uniforme n'existe : il faut travailler sur des segments.</div>

""" + th("p2", "2. Dérivation sous l'intégrale") + r"""
<div class="th"><b>Théorème 2 (Leibniz).</b> Soit $f:J\times I\to\mathbb K$ telle que : (i) $\forall x$, $t\mapsto f(x,t)$ est intégrable ; (ii) $\forall t$, $x\mapsto f(x,t)$ est de classe $\mathcal C^1$ ; (iii) $\forall x$, $t\mapsto\partial_xf(x,t)$ est continue par morceaux ; (iv) hypothèse de domination : $\forall x\in J$ (ou $x$ dans tout segment de $J$), $|\partial_xf(x,t)|\le\psi(t)$ avec $\psi$ intégrable. Alors $F$ est de classe $\mathcal C^1$ sur $J$ et $F'(x)=\int_I\partial_xf(x,t)\,dt$. Par récurrence, si $f$ est $\mathcal C^k$ en $x$ avec dominations successives, $F$ est $\mathcal C^k$ et $F^{(k)}=\int\partial_x^kf\,dt$.</div>
""" + pf(r"""<p>(1) <b>Accroissements.</b> Pour $h\ne0$ avec $x,x+h\in J$ : $\frac{F(x+h)-F(x)}h=\int_I\frac{f(x+h,t)-f(x,t)}h\,dt$.</p><p>(2) <b>Limite simple.</b> Pour tout $t$, $\frac{f(x+h,t)-f(x,t)}h\to\partial_xf(x,t)$ quand $h\to0$.</p><p>(3) <b>Domination.</b> Par l'inégalité des accroissements finis, $\left|\frac{f(x+h,t)-f(x,t)}h\right|\le\sup_{y}|\partial_xf(y,t)|\le\psi(t)$, intégrable. </p><p>(4) <b>Conclusion.</b> Convergence dominée (le long de toute suite $h_k\to0$) : $F'(x)=\int\partial_xf(x,t)dt$. Cette fonction est continue par le Théorème 1 appliqué à $\partial_xf$, donc $F\in\mathcal C^1$. ∎</p>""") + r"""
<div class="exm"><b>Exemple 2 (Laplace).</b> $L(x)=\int_0^\infty e^{-xt}dt=\frac1x$ ($x>0$). Sur $[a,\infty[$, $|\partial_x^k e^{-xt}|=t^ke^{-xt}\le t^ke^{-at}$ intégrable : $L$ est $\mathcal C^\infty$ et $(-1)^kL^{(k)}(x)=\int_0^\infty t^ke^{-xt}dt=\frac{k!}{x^{k+1}}$ ✓ (on retrouve $\Gamma(k+1)=k!$ en $x=1$).</div>
<div class="exm"><b>Exemple 3.</b> $F(x)=\int_0^1\frac{\ln(1+xt)}t\,dt$ pour $x\ge0$ : $\partial_x\frac{\ln(1+xt)}t=\frac1{1+xt}\in]0,1]$, dominé par $1$ (intégrable sur $[0,1]$) ; donc $F'(x)=\int_0^1\frac{dt}{1+xt}=\frac{\ln(1+x)}x$ pour $x>0$. En particulier $F(1)=\int_0^1\frac{\ln(1+t)}t\,dt=\frac{\pi^2}{12}$ (série : $\sum\frac{(-1)^{n-1}}{n^2}$).</div>
<div class="exm"><b>Exemple 4 (intégrale de Gauss à paramètre).</b> On admet $\int_0^\infty e^{-t^2}dt=\frac{\sqrt\pi}2$. Soit $\varphi(x)=\int_0^\infty e^{-t^2}\cos(xt)dt$. Domination : $|\partial_x(\ldots)|=|te^{-t^2}\sin(xt)|\le te^{-t^2}$, intégrable ; donc $\varphi'(x)=-\int_0^\infty te^{-t^2}\sin(xt)dt$. IPP avec $u=-\frac12e^{-t^2}$ : $\varphi'(x)=-\frac x2\varphi(x)$. D'où $\varphi(x)=\frac{\sqrt\pi}2e^{-x^2/4}$.</div>
""" + piege([
 (r"Il suffit que $f(x,\cdot)$ soit intégrable pour chaque $x$", r"Il faut une <b>domination uniforme en $x$</b> par une fonction intégrable (sur des segments de $J$)."),
 (r"Dominer sur $]0,+\infty[$ entier", r"Échoue souvent ($\Gamma$, Laplace) : dominer sur tout segment $[a,b]$ ($0<a<b$) ou sur $[a,\infty[$."),
 (r"$F'(x)=\int\partial_xf$ toujours", r"Il faut la domination de $\partial_xf$ ; sinon l'échange peut être faux."),
 (r"La domination peut dépendre de $x$", r"$\varphi(t)$ ne dépend <b>pas</b> de $x$."),
 (r"Dominer par une constante sur $[0,+\infty[$", r"Une constante n'est pas intégrable sur une longueur infinie."),
 (r"Oublier de vérifier la continuité/cpm en $t$", r"Les hypothèses (ii)–(iii) font partie du théorème."),
 (r"Conclure à la limite $x\to\infty$ sans justifier", r"Utiliser la convergence dominée (suite $x_k\to\infty$) avec la même domination."),
 (r"La dérivée d'une intégrale à bornes variables est $\int\partial_x f$", r"Avec bornes dépendant de $x$ : $\frac d{dx}\int_a^{u(x)}f(t)dt=u'(x)f(u(x))$ (ou Leibniz général)."),
]) + savoir([
 r"Énoncer le théorème de continuité et la domination locale.",
 r"Énoncer le théorème de dérivation (classe $\mathcal C^1$).",
 r"$\Gamma$ et Laplace : $\mathcal C^\infty$ sur $]0,\infty[$ avec dominations.",
 r"Méthode « équation différentielle en le paramètre » (Gauss).",
]) + r"""<p class="pc-meta">Sources d'inspiration : programme officiel de deuxième année (PC). Rédaction, preuves et exemples propres à GiroMaths ; chaque exemple chiffré est recalculé avant publication.</p>
"""
METH = [
 M(1, "Établir qu'une intégrale à paramètre est définie", [r"Fixer $x$ ; étudier l'intégrabilité en $t$ aux bornes.", r"Déterminer l'ensemble des $x$ admissibles."], r"$\int_0^\infty\frac{e^{-xt}}{1+t^2}dt$ est définie pour $x\ge0$."),
 M(2, "Prouver la continuité", [r"Continuité de $x\mapsto f(x,t)$.", r"Domination $|f(x,t)|\le\varphi(t)$ sur un segment $[a,b]\subset J$.", r"Conclure sur tout segment, donc sur $J$."], r"$\Gamma$ continue sur $]0,\infty[$."),
 M(3, r"Prouver le caractère $\mathcal C^1$ (ou $\mathcal C^k$)", [r"Calculer $\partial_xf$.", r"Dominer $|\partial_xf|\le\psi(t)$ sur tout segment.", r"Appliquer Leibniz ; continuité de $F'$."], r"Laplace : $\mathcal C^\infty$."),
 M(4, "Trouver la limite en un point ou à l'infini", [r"Limite simple en $t$ de $f(x,t)$ quand $x\to x_0$.", r"Domination (suite $x_k$).", r"Permuter $\lim$ et $\int$."], r"$\int_0^\infty\frac{e^{-xt}}{1+t^2}dt\to0$ quand $x\to\infty$ (domination par $\frac1{1+t^2}$)."),
 M(5, "Obtenir une équation différentielle en $x$", [r"Dériver sous le signe ($\mathcal C^1$).", r"IPP pour relier $F'$ et $F$.", r"Résoudre l'équation linéaire ; constante par valeur particulière."], r"Gauss : $\varphi'=-\frac x2\varphi$, $\varphi(0)=\frac{\sqrt\pi}2$."),
 M(6, "Calculer une intégrale par dérivation sous l'intégrale", [r"Introduire un paramètre $x$ dans l'intégrande.", r"Dériver : l'intégrale obtenue est plus simple.", r"Primitiver en $x$ et fixer la constante."], r"$F(x)=\int_0^1\frac{\ln(1+xt)}t\,dt$, $F'(x)=\frac{\ln(1+x)}x$."),
 M(7, "Étudier le comportement asymptotique", [r"Majoration/minoration de l'intégrande.", r"Convergence dominée après changement de variable $t=u/x$."], r"$L(x)=\frac1x$ décroît vers $0$."),
 M(8, "Étudier les variations et la convexité de $F$", [r"$F'$ et $F''$ par dérivation sous le signe.", r"Signe de l'intégrande."], r"$\Gamma''=\int t^{x-1}(\ln t)^2e^{-t}dt>0$ : $\Gamma$ convexe."),
 M(9, "Permuter deux intégrales (Fubini, admis pour continues sur pavé)", [r"Vérifier l'intégrabilité de $|f|$ sur le produit.", r"Permuter."], r"$\int_0^1\int_0^1\frac{dt\,dx}{1+xt}$."),
 M(10, "Étudier la transformée de Laplace", [r"Domaine $x>x_0$.", r"Dérivées : $L^{(k)}=\int(-t)^kf(t)e^{-xt}dt$.", r"Limites en $\infty$."], r"$L[\sin](x)=\frac1{1+x^2}$."),
]
CHOIX = r"""<table class="cr-pieges"><thead><tr><th>Situation</th><th>Méthode</th></tr></thead><tbody>
<tr><td>Domaine de définition</td><td>Méthode 1</td></tr>
<tr><td>Continuité, limites</td><td>Méthodes 2 et 4</td></tr>
<tr><td>Dérivabilité, classe $\mathcal C^k$</td><td>Méthode 3</td></tr>
<tr><td>Calcul explicite</td><td>Méthodes 5 et 6</td></tr>
<tr><td>Variations, convexité</td><td>Méthode 8</td></tr>
</tbody></table>
"""
EXOS = [
 E(1, "Laplace", r"Calculer $\int_0^\infty t\,e^{-xt}dt$ pour $x>0$ en dérivant $\int_0^\infty e^{-xt}dt$.", r"$L(x)=\frac1x$. Domination de $\partial_xe^{-xt}=-te^{-xt}$ par $te^{-at}$ sur $[a,\infty[$ : $L'(x)=-\int te^{-xt}dt=-\frac1{x^2}$, donc $\int_0^\infty te^{-xt}dt=\frac1{x^2}$ ✓ (en $x=1$ : $1!=1$)."),
 E(2, "Continuité", r"Montrer que $F(x)=\int_0^{+\infty}\frac{e^{-xt}}{1+t^2}dt$ est continue sur $[0,+\infty[$ et que $F(x)\to0$ quand $x\to+\infty$.", r"Pour $x\ge0$ : $\left|\frac{e^{-xt}}{1+t^2}\right|\le\frac1{1+t^2}$, intégrable. Continuité sur $[0,\infty[$ ✓. Pour la limite : $\frac{e^{-xt}}{1+t^2}\to0$ pour tout $t>0$, même domination : $F(x)\to0$ ✓."),
 E(3, "Leibniz", r"Calculer $F(x)=\int_0^1\frac{\ln(1+xt)}t\,dt$ pour $x\ge0$ en fonction de $F'$.", r"Domination de $\frac1{1+xt}$ par $1$ : $F'(x)=\frac{\ln(1+x)}x$ pour $x>0$. Donc $F(x)=\int_0^x\frac{\ln(1+u)}u\,du$ ($F(0)=0$) ; $F(1)=\frac{\pi^2}{12}\approx0{,}822$ ✓."),
 E(4, "★★★ Gauss", r"On admet $\int_0^\infty e^{-t^2}dt=\frac{\sqrt\pi}2$. Montrer $\int_0^\infty e^{-t^2}\cos(xt)dt=\frac{\sqrt\pi}2e^{-x^2/4}$.", r"Domination de $\partial_x=-te^{-t^2}\sin(xt)$ par $te^{-t^2}$ : $\varphi'(x)=-\int_0^\infty te^{-t^2}\sin(xt)dt$. IPP ($u=-\frac12e^{-t^2}$, $v=\sin(xt)$) : $\varphi'(x)=-\left[-\frac12e^{-t^2}\sin(xt)\right]_0^\infty-\frac x2\int_0^\infty e^{-t^2}\cos(xt)dt=-\frac x2\varphi(x)$. Avec $\varphi(0)=\frac{\sqrt\pi}2$ : $\varphi(x)=\frac{\sqrt\pi}2e^{-x^2/4}$ ✓."),
 E(5, "★★★ Transformée de sinus cardinal", r"Montrer que $F(x)=\int_0^\infty e^{-xt}\frac{\sin t}t\,dt$ vérifie $F(x)=\frac\pi2-\arctan x$ pour $x>0$.", r"Sur $[a,\infty[$ ($a>0$) : $|\partial_xf|=|e^{-xt}\sin t|\le e^{-at}$, intégrable ; $F\in\mathcal C^1$ et $F'(x)=-\int_0^\infty e^{-xt}\sin t\,dt=-\frac1{1+x^2}$. Donc $F=c-\arctan x$. Limite en $+\infty$ : $|f|\le e^{-t}$ (pour $x\ge1$, car $\left|\frac{\sin t}t\right|\le1$), $f\to0$ : $F(x)\to0$, donc $c=\frac\pi2$ ✓."),
 E(6, r"★★★ $\Gamma$ convexe", r"Montrer que $\Gamma$ est de classe $\mathcal C^2$ sur $]0,+\infty[$ et convexe.", r"Sur $[a,b]\subset]0,\infty[$, $\left|\partial_x^2(t^{x-1}e^{-t})\right|=t^{x-1}(\ln t)^2e^{-t}$ est dominé par $\psi(t)=(\ln t)^2\max(t^{a-1},t^{b-1})e^{-t}$, intégrable ($(\ln t)^2t^{a-1}$ intégrable en $0$ car $a>0$). Donc $\Gamma''(x)=\int_0^\infty t^{x-1}(\ln t)^2e^{-t}dt>0$ : convexe ✓."),
 E(7, "Limite", r"Calculer $\lim_{x\to0^+}\int_0^1\frac{dt}{1+xt^2}$ et $\lim_{x\to+\infty}\int_0^1\frac{x\,dt}{1+x^2t^2}$.", r"Première : domination par $1$ ; limite $\int_0^11=1$. Seconde : $\int_0^1\frac{x\,dt}{1+x^2t^2}=\arctan x\to\frac\pi2$ (calcul direct, la domination échoue : $\frac x{1+x^2t^2}\to0$ pour $t>0$, limite des intégrales $\ne$ intégrale de la limite $0$) ✓."),
]
def verifier():
    import sympy as sp, mpmath as mp
    x, t = sp.symbols('x t', positive=True)
    assert sp.integrate(t*sp.exp(-x*t), (t, 0, sp.oo)) == 1/x**2
    assert abs(mp.quad(lambda u: mp.log(1+u)/u, [0, 1]) - mp.pi**2/12) < 1e-10
    phi = lambda xx: mp.quad(lambda u: mp.e**(-u*u)*mp.cos(xx*u), [0, mp.inf])
    for xx in (0.5, 1, 2): assert abs(phi(xx) - mp.sqrt(mp.pi)/2*mp.e**(-xx**2/4)) < 1e-8
    F = lambda xx: mp.quad(lambda u: mp.e**(-xx*u)*mp.sin(u)/u, [0, mp.inf])
    for xx in (0.5, 1, 3): assert abs(F(xx) - (mp.pi/2 - mp.atan(xx))) < 1e-6
    assert abs(float(sp.integrate(1/(1+x*t**2), (t, 0, 1)).subs(x, 0.001)) - 1) < 1e-3
    assert sp.integrate(sp.sin(t)*sp.exp(-x*t), (t, 0, sp.oo)) == 1/(1+x**2)
    assert sp.integrate(x/(1+x**2*t**2), (t, 0, 1)) == sp.atan(x)
