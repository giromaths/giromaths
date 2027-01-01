from helpers import *
ID, TITRE, GLY = "sf", "Suites et séries de fonctions", "fₙ→f"
RESUME = "Convergences simple, uniforme et normale, continuité, intégration et dérivation de la limite, séries de fonctions. Preuves, méthodes, pièges, exercices niveau grandes prépas."
COURS = r"""<div class="cr-intro"><b>Synthèse.</b> $f_n\to f$ <em>simplement</em> si $f_n(x)\to f(x)$ pour tout $x$ ; <em>uniformément</em> sur $I$ si $\|f_n-f\|_\infty=\sup_I|f_n-f|\to0$. Uniforme $\Rightarrow$ simple. Pour $\sum f_n$ : <em>normale</em> sur $I$ si $\sum\|f_n\|_{\infty,I}<\infty$ $\Rightarrow$ uniforme $\Rightarrow$ simple. Limite uniforme de continues est continue ; sur un segment, on intègre terme à terme ; si $f_n\in\mathcal C^1$, $f_n\to f$ simplement et $f_n'\to g$ uniformément, alors $f$ est $\mathcal C^1$ et $f'=g$.
<br><b>Niveau.</b> <span class="pc-st">★</span> programme ; <span class="pc-st">★★★</span> concours.</div>
""" + th("f1", "1. Modes de convergence") + r"""
<div class="df"><b>Définition 1.</b> Soit $f_n,f:I\to\mathbb K$. (i) $f_n\to f$ simplement sur $I$ si $\forall x\in I,\ f_n(x)\to f(x)$. (ii) $f_n\to f$ uniformément sur $I$ si $\|f_n-f\|_{\infty,I}=\sup_{x\in I}|f_n(x)-f(x)|\xrightarrow[n\to\infty]{}0$. (iii) $\sum f_n$ converge normalement sur $I$ si $\sum\|f_n\|_{\infty,I}$ converge.</div>
<div class="th"><b>Proposition 2.</b> Normale $\Rightarrow$ uniforme $\Rightarrow$ simple (pour les séries : normale $\Rightarrow$ absolue et uniforme). Aucune réciproque.</div>
""" + pf(r"""<p>Uniforme $\Rightarrow$ simple : $|f_n(x)-f(x)|\le\|f_n-f\|_\infty\to0$. Normale $\Rightarrow$ uniforme : pour tout $x$, $\sum|f_n(x)|\le\sum\|f_n\|_\infty<\infty$, donc $\sum f_n(x)$ converge absolument, de somme $S(x)$, et $|S(x)-S_N(x)|\le\sum_{n>N}\|f_n\|_\infty$, reste d'une série convergente $\to0$, indépendamment de $x$. ∎</p>""") + r"""
<div class="exm"><b>Exemple 1.</b> $f_n(x)=x^n$ sur $[0,1]$ : limite simple $f=0$ sur $[0,1[$ et $f(1)=1$ ; $\|f_n-f\|_\infty=1$ (sup sur $[0,1[$ de $x^n$), pas uniforme. Sur $[0,a]$ avec $a<1$ : $\|f_n\|_\infty=a^n\to0$, uniforme.</div>
<div class="exm"><b>Exemple 2.</b> $\sum\frac{\sin(nx)}{n^2}$ converge normalement sur $\mathbb R$ car $\|\cdot\|_\infty\le\frac1{n^2}$. $\sum x^n$ converge simplement sur $]-1,1[$, normalement sur $[-a,a]$ ($a<1$), mais pas uniformément sur $]-1,1[$ (reste $\frac{x^{N+1}}{1-x}$ non borné).</div>

""" + th("f2", "2. Continuité, intégration, dérivation") + r"""
<div class="th"><b>Théorème 3 (continuité).</b> Si $f_n$ sont continues sur $I$ et $f_n\to f$ uniformément, alors $f$ est continue sur $I$. Si $\sum f_n$ converge uniformément (par exemple normalement) sur $I$ et chaque $f_n$ est continue, la somme est continue. (Il suffit d'une convergence uniforme sur tout segment de $I$.)</div>
""" + pf(r"""<p><b>Hypothèses.</b> $f_n\in\mathcal C(I)$, $\|f_n-f\|_\infty\to0$, $a\in I$, $\varepsilon>0$.</p><p>(1) Choisissons $n$ tel que $\|f_n-f\|_\infty\le\varepsilon/3$. (2) Par continuité de $f_n$ en $a$, il existe $\delta>0$ tel que $|x-a|<\delta\Rightarrow|f_n(x)-f_n(a)|\le\varepsilon/3$. (3) Alors $|f(x)-f(a)|\le|f(x)-f_n(x)|+|f_n(x)-f_n(a)|+|f_n(a)-f(a)|\le\varepsilon$. ∎</p>""") + r"""
<div class="th"><b>Théorème 4 (intégration sur un segment).</b> Si $f_n\to f$ uniformément sur $[a,b]$, $f_n$ continues, alors $\int_a^bf_n\to\int_a^bf$. Pour une série normalement convergente de continues sur $[a,b]$ : $\int_a^b\sum f_n=\sum\int_a^bf_n$.</div>
""" + pf(r"""<p>$f$ est continue (Théorème 3). $\left|\int_a^bf_n-\int_a^bf\right|\le\int_a^b|f_n-f|\le(b-a)\|f_n-f\|_\infty\to0$. Pour les séries, appliquer ceci à $S_N=\sum_{n\le N}f_n$ et utiliser la linéarité. ∎</p>""") + r"""
<div class="th"><b>Théorème 5 (dérivation).</b> Soit $f_n\in\mathcal C^1(I)$ ($I$ intervalle) telles que $f_n\to f$ simplement et $f_n'\to g$ uniformément sur tout segment de $I$. Alors $f$ est de classe $\mathcal C^1$ et $f'=g$. Pour les séries : si $\sum f_n$ converge simplement et $\sum f_n'$ converge normalement (ou uniformément) sur tout segment, alors $S=\sum f_n$ est $\mathcal C^1$ et $S'=\sum f_n'$.</div>
""" + pf(r"""<p>Fixons $a\in I$. Pour $x\in I$ : $f_n(x)=f_n(a)+\int_a^xf_n'(t)\,dt$. Comme $f_n'\to g$ uniformément sur le segment d'extrémités $a,x$, $g$ est continue (Théorème 3) et $\int_a^xf_n'\to\int_a^xg$ (Théorème 4). Par convergence simple de $f_n(x)$ et $f_n(a)$ : $f(x)=f(a)+\int_a^xg$. Donc $f$ est $\mathcal C^1$ et $f'=g$ (théorème fondamental). ∎</p>""") + r"""
<div class="exm"><b>Exemple 3.</b> $S(x)=\sum_{n\ge1}\frac{\sin(nx)}{n^3}$ est de classe $\mathcal C^1$ sur $\mathbb R$ : $\sum\frac{\sin nx}{n^3}$ converge simplement, et $\sum\frac{\cos nx}{n^2}$ converge normalement sur $\mathbb R$. Ainsi $S'(x)=\sum\frac{\cos nx}{n^2}$ et $S'(0)=\frac{\pi^2}6$.</div>
<div class="exm"><b>Exemple 4 (intégration terme à terme).</b> Pour $x\in[0,\frac12]$, $\frac1{1-x}=\sum_{n\ge0}x^n$ converge normalement ($\|x^n\|_\infty=2^{-n}$) ; donc $\ln2=\int_0^{1/2}\frac{dx}{1-x}=\sum_{n\ge0}\frac{(1/2)^{n+1}}{n+1}=\sum_{n\ge1}\frac1{n\,2^n}$ ($\approx0{,}693$).</div>
<div class="exm"><b>Exemple 5 (l'interversion peut échouer sans uniformité).</b> $f_n(x)=n^2xe^{-nx}$ sur $[0,1]$ converge simplement vers $0$ mais $\int_0^1f_n=1-(n+1)e^{-n}\to1\ne0=\int_0^1\lim f_n$. La convergence n'est pas uniforme : $f_n(1/n)=ne^{-1}\to\infty$.</div>
""" + piege([
 (r"Convergence simple $\Rightarrow$ la limite est continue", r"Faux : $x^n$ sur $[0,1]$ a une limite discontinue en $1$."),
 (r"Convergence uniforme sur $]a,b[$ se teste en chaque point", r"Il faut calculer le $\sup$ sur tout l'intervalle ; un point est insuffisant."),
 (r"$\|f_n\|_\infty\to0$ suffit pour la convergence normale", r"Il faut la <b>convergence de la série</b> $\sum\|f_n\|_\infty$."),
 (r"La convergence uniforme est nécessaire pour intervertir", r"Elle est suffisante ; il existe des interversions valables sans elle (convergence dominée)."),
 (r"$f_n\to f$ uniformément $\Rightarrow f_n'\to f'$", r"Faux : $f_n=\frac{\sin nx}{n}\to0$ uniformément mais $f_n'=\cos nx\not\to0$."),
 (r"La convergence uniforme sur tout segment équivaut à l'uniforme sur $I$", r"Non : $\sum x^n$ est uniforme sur tout $[-a,a]$, $a<1$, pas sur $]-1,1[$."),
 (r"Normale $\iff$ uniforme", r"Normale $\Rightarrow$ uniforme seulement : $\sum\frac{(-1)^n}{n+x^2}$ converge uniformément sur $\mathbb R$ (reste majoré par $\frac1{N+1}$) mais $\sum\|f_n\|_\infty=\sum\frac1n$ diverge."),
 (r"On dérive terme à terme sans condition", r"Il faut la convergence uniforme de la série des dérivées sur les segments."),
]) + savoir([
 r"Définitions simple / uniforme / normale, et implications.",
 r"Limite uniforme de continues est continue (preuve $\varepsilon/3$).",
 r"Intégration terme à terme sur un segment ; condition.",
 r"Théorème de dérivation (le cas $\mathcal C^1$).",
 r"Trouver un contre-exemple à la convergence uniforme ($\sup$ non nul en $x_n$).",
]) + r"""<p class="pc-meta">Sources d'inspiration : programme officiel de deuxième année (PC). Rédaction, preuves et exemples propres à GiroMaths ; chaque exemple chiffré est recalculé avant publication.</p>
"""
METH = [
 M(1, "Déterminer la limite simple", [r"Fixer $x$ et faire tendre $n\to\infty$.", r"Discuter selon les valeurs de $x$ (cas particuliers)."], r"$x^n$ : limite $0$ sur $[0,1[$, $1$ en $x=1$."),
 M(2, "Étudier la convergence uniforme par le sup", [r"Calculer (ou majorer) $\|f_n-f\|_\infty$ : étude de variation.", r"Si $\to0$ : uniforme.", r"Sinon : non uniforme."], r"$f_n=x^ne^{-nx}$ sur $\mathbb R_+$ : max en $x=1$, valeur $e^{-n}\to0$ ; uniforme."),
 M(3, "Réfuter la convergence uniforme", [r"Trouver $x_n$ avec $|f_n(x_n)-f(x_n)|\not\to0$.", r"Ou argument par continuité : limite uniforme de continues doit être continue."], r"$x^n$ sur $[0,1]$ : limite discontinue."),
 M(4, "Prouver la convergence normale", [r"Majorer $\|f_n\|_{\infty,I}$ par un $a_n$ indépendant de $x$ avec $\sum a_n<\infty$.", r"Restreindre $I$ à $[a,+\infty[$ ou $[-a,a]$ si nécessaire."], r"$\frac{\cos(nx)}{n^2}$ : $\|\cdot\|_\infty\le\frac1{n^2}$."),
 M(5, "Montrer qu'une somme est continue", [r"Chaque $f_n$ continue.", r"Convergence normale (ou uniforme) sur tout segment.", r"Conclure par le théorème de continuité."], r"$\zeta(x)=\sum\frac1{n^x}$ est continue sur $]1,+\infty[$ (normale sur $[a,+\infty[$, $a>1$)."),
 M(6, "Intégrer terme à terme sur un segment", [r"Uniformité sur $[a,b]$ (souvent normale).", r"Échanger $\int$ et $\sum$.", r"Calculer la série numérique obtenue."], r"$\ln2=\sum\frac1{n2^n}$."),
 M(7, "Dériver une somme de série", [r"$\sum f_n$ converge simplement.", r"$\sum f_n'$ converge normalement sur tout segment.", r"Conclure $S\in\mathcal C^1$ et $S'=\sum f_n'$."], r"$S(x)=\sum\frac{\sin nx}{n^3}$, $S'(0)=\frac{\pi^2}6$."),
 M(8, "Étudier une suite d'intégrales par interversion", [r"Limite simple de $f_n$.", r"Uniformité, ou domination (chapitre intégrales).", r"Vérifier par un calcul explicite si possible."], r"$\int_0^1n^2xe^{-nx}dx\to1$, pas $0$."),
 M(9, "Utiliser le critère de Cauchy uniforme / des séries alternées uniforme", [r"Série alternée de fonctions : $|R_N(x)|\le|f_{N+1}(x)|$ (CSSA, pour tout $x$).", r"Majorer $|f_{N+1}(x)|$ uniformément en $x$ : $\|R_N\|_\infty\to0$."], r"$\sum\frac{(-1)^n}{n+x^2}$ sur $\mathbb R$ : $\|R_N\|_\infty\le\frac1{N+1}$, uniforme sans être normale."),
 M(10, "Étudier une fonction définie par une série (domaine, limites, équivalent)", [r"Domaine de convergence.", r"Continuité, dérivabilité (méthodes 5 et 7).", r"Comportement aux bornes par comparaison série-intégrale."], r"$\zeta(x)\sim\frac1{x-1}$ en $1^+$."),
]
CHOIX = r"""<table class="cr-pieges"><thead><tr><th>Situation</th><th>Méthode</th></tr></thead><tbody>
<tr><td>Trouver la limite</td><td>Méthode 1</td></tr>
<tr><td>Tester l'uniformité</td><td>Méthodes 2 et 3</td></tr>
<tr><td>Série de fonctions</td><td>Méthodes 4, 5, 7</td></tr>
<tr><td>Interchanger $\int$ et $\sum$ ou $\lim$</td><td>Méthodes 6 et 8</td></tr>
<tr><td>Fonction définie par une série</td><td>Méthode 10</td></tr>
</tbody></table>
"""
EXOS = [
 E(1, "Convergence uniforme par le sup", r"Étudier la convergence de $f_n(x)=\dfrac{x}{1+n^2x^2}$ sur $\mathbb R_+$.", r"Limite simple $0$. $f_n$ croît jusqu'à $x=\frac1n$ puis décroît : $\|f_n\|_\infty=f_n(\frac1n)=\frac{1}{2n}\to0$. Convergence uniforme ✓."),
 E(2, "Non uniforme mais intégrale convergente", r"Soit $f_n(x)=nxe^{-nx}$ sur $[0,1]$. Étudier la convergence simple et uniforme, puis $\int_0^1f_n$.", r"Limite simple $0$. $\sup f_n=f_n(\frac1n)=e^{-1}\not\to0$ : non uniforme. $\int_0^1nxe^{-nx}dx=\frac1n-e^{-n}\left(1+\frac1n\right)\to0=\int_0^1\lim f_n$ ✓ : l'interversion reste vraie, mais on ne l'obtient pas par l'uniformité."),
 E(3, "Normale", r"Montrer que $\sum\frac{x}{n^2+x^2}$ converge normalement sur tout $[-A,A]$ mais pas sur $\mathbb R$.", r"Sur $[-A,A]$ : $\left|\frac x{n^2+x^2}\right|\le\frac A{n^2}$. Sur $\mathbb R$ : $\sup_x\frac{|x|}{n^2+x^2}=\frac1{2n}$ (atteint en $|x|=n$), terme général d'une série divergente ✓."),
 E(4, r"★★★ $\zeta$ est $\mathcal C^1$", r"Montrer que $\zeta(x)=\sum_{n\ge1}n^{-x}$ est de classe $\mathcal C^1$ sur $]1,+\infty[$ avec $\zeta'(x)=-\sum\frac{\ln n}{n^x}$.", r"Soit $a>1$. Sur $[a,+\infty[$, $\left|\frac{d}{dx}n^{-x}\right|=\frac{\ln n}{n^x}\le\frac{\ln n}{n^a}$ et $\sum\frac{\ln n}{n^a}$ converge (Riemann avec $a'\in]1,a[$ : $\ln n=o(n^{a-a'})$). Convergence normale de la série des dérivées sur $[a,\infty[$, simple de $\sum n^{-x}$ : $\zeta\in\mathcal C^1$ et $\zeta'=-\sum\frac{\ln n}{n^x}$ ✓."),
 E(5, "★★★ Interversion sur série géométrique", r"Calculer $\sum_{n\ge1}\frac1{n2^n}$.", r"Pour $x\in[0,\frac12]$, $\sum_{n\ge0}x^n=\frac1{1-x}$ (normale). En intégrant de $0$ à $\frac12$ : $\sum_{n\ge0}\frac{(1/2)^{n+1}}{n+1}=\int_0^{1/2}\frac{dx}{1-x}=\ln2$ ✓ (contrôle numérique : $0{,}5+0{,}125+0{,}0417+0{,}0156+\dots\approx0{,}693$)."),
 E(6, "★★★ Interversion et limite", r"Calculer $\lim\int_0^1\frac{n\,x}{1+n^2x^2}dx$.", r"Calcul direct : $\int_0^1\frac{nx}{1+n^2x^2}dx=\frac1{2n}\ln(1+n^2)\to0$. Remarque : $\frac{nx}{1+n^2x^2}\to0$ simplement, mais $\sup=\frac12\not\to0$ : pas uniforme, et pourtant la limite des intégrales est l'intégrale de la limite ✓."),
 E(7, "Dérivation", r"Montrer que $S(x)=\sum_{n\ge1}\frac{\sin(nx)}{n^3}$ est de classe $\mathcal C^1$ et calculer $S'(0)$.", r"$\left|\frac{\sin nx}{n^3}\right|\le\frac1{n^3}$ : convergence simple. $\left|\frac{\cos nx}{n^2}\right|\le\frac1{n^2}$ : normale sur $\mathbb R$ pour la série des dérivées. Donc $S\in\mathcal C^1$ et $S'(x)=\sum\frac{\cos nx}{n^2}$ ; $S'(0)=\sum\frac1{n^2}=\frac{\pi^2}6$ ✓."),
]
def verifier():
    import sympy as sp
    x, n = sp.symbols('x n', positive=True)
    f = n**2*x*sp.exp(-n*x); I = sp.integrate(f, (x, 0, 1)); assert sp.simplify(I - (1 - (n+1)*sp.exp(-n))) == 0
    g = n*x*sp.exp(-n*x); assert sp.simplify(sp.integrate(g, (x, 0, 1)) - (1/n - sp.exp(-n)*(1 + 1/n))) == 0
    assert abs(float(sum(sp.Rational(1, k*2**k) for k in range(1, 60))) - float(sp.log(2))) < 1e-12
    h = x/(1 + n**2*x**2); assert sp.simplify(h.subs(x, 1/n) - 1/(2*n)) == 0
    assert sp.simplify(sp.integrate(n*x/(1 + n**2*x**2), (x, 0, 1)) - sp.log(1 + n**2)/(2*n)) == 0
    t = x/(n**2 + x**2); assert sp.simplify(t.subs(x, n) - 1/(2*n)) == 0
