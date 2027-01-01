from helpers import *
ID, TITRE, GLY = "se", "Séries entières", "Σaₙxⁿ"
RESUME = "Rayon de convergence, lemme d'Abel, opérations, dérivation et intégration terme à terme, développements usuels, équations différentielles. Preuves, méthodes, pièges, exercices niveau grandes prépas."
COURS = r"""<div class="cr-intro"><b>Synthèse.</b> Il existe $R\in[0,+\infty]$ tel que $\sum a_nz^n$ converge absolument pour $|z|<R$ et diverge grossièrement pour $|z|>R$. Sur $]-R,R[$ la somme $f$ est $\mathcal C^\infty$, dérivable et intégrable terme à terme (même rayon), et $a_n=\frac{f^{(n)}(0)}{n!}$ (unicité du développement). Développements usuels : $e^x=\sum\frac{x^n}{n!}$ ($R=\infty$), $\frac1{1-x}=\sum x^n$, $\ln(1+x)=\sum_{n\ge1}\frac{(-1)^{n-1}x^n}n$, $\arctan x=\sum\frac{(-1)^nx^{2n+1}}{2n+1}$ ($R=1$).
<br><b>Niveau.</b> <span class="pc-st">★</span> programme ; <span class="pc-st">★★★</span> concours.</div>
""" + th("a1", "1. Rayon de convergence") + r"""
<div class="df"><b>Définition (série entière).</b> Une <b>série entière</b> est une série de fonctions $\sum_{n\ge0}a_nz^n$ où $(a_n)$ est une suite de scalaires (réels ou complexes) et $z$ la variable ; $a_n$ est son $n$-ième coefficient. Sa somme $f(z)=\sum_{n=0}^{+\infty}a_nz^n$ est définie sur l'ensemble des $z$ où la série converge, qui contient toujours $0$.</div>
<div class="th"><b>Lemme 1 (Abel).</b> Si la suite $(a_nz_0^n)$ est bornée, alors pour tout $z$ avec $|z|<|z_0|$, $\sum a_nz^n$ converge absolument.</div>
""" + pf(r"""<p>Soit $M\ge0$ avec $|a_nz_0^n|\le M$ pour tout $n$, et $q=\frac{|z|}{|z_0|}<1$. Alors $|a_nz^n|=|a_nz_0^n|\,q^n\le Mq^n$, terme général d'une série géométrique convergente : comparaison. ∎</p>""") + r"""
<div class="df"><b>Définition 2.</b> Le <em>rayon de convergence</em> est $R=\sup\{r\ge0:(a_nr^n)\text{ bornée}\}\in[0,+\infty]$. La série converge absolument si $|z|<R$ et diverge grossièrement si $|z|>R$ ; $]-R,R[$ est l'<em>intervalle de convergence</em> (sur $\mathbb R$).</div>
<div class="th"><b>Proposition 3 (calcul de $R$).</b> (i) Si $|a_n|\le|b_n|$ (ou $a_n=O(b_n)$), $R_a\ge R_b$ ; si $a_n\sim b_n$ (ou $|a_n|\sim|b_n|$), $R_a=R_b$. (ii) Si $\left|\frac{a_{n+1}}{a_n}\right|\to\ell\in[0,\infty]$, alors $R=\frac1\ell$. (iii) Pour $\alpha\in\mathbb R$, $\sum n^\alpha z^n$ a pour rayon $1$ ; $\sum\frac{z^n}{n!}$ a pour rayon $\infty$ ; $\sum n!z^n$ a pour rayon $0$.</div>
""" + pf(r"""<p>(i) Si $|a_n|\le|b_n|$ et $(b_nr^n)$ est bornée, alors $(a_nr^n)$ l'est aussi : $R_a\ge R_b$ ; l'équivalence donne les deux inégalités. (ii) Pour $z\ne0$, $\left|\frac{a_{n+1}z^{n+1}}{a_nz^n}\right|\to\ell|z|$ ; d'après d'Alembert, convergence si $\ell|z|<1$ et divergence si $\ell|z|>1$ : $R=\frac1\ell$. (iii) Ce sont des applications de (ii). ∎</p>""") + r"""
<div class="exm"><b>Exemple 1.</b> $\sum\frac{x^{2n}}{4^n}$ : en posant $X=x^2$, géométrique de raison $\frac X4$ : converge $\iff|x|<2$, $R=2$ (d'Alembert ne s'applique pas directement sur $a_n$ car $a_{2n+1}=0$). $\sum\frac{n^2+1}{2^n}x^n$ : $\frac{a_{n+1}}{a_n}\to\frac12$, $R=2$.</div>

""" + th("a2", "2. Régularité de la somme") + r"""
<div class="th"><b>Théorème 4.</b> Soit $f(x)=\sum a_nx^n$ de rayon $R>0$. (i) La série converge normalement sur tout $[-r,r]$, $r<R$ ; $f$ est continue sur $]-R,R[$. (ii) $f$ est de classe $\mathcal C^\infty$ et $f^{(k)}(x)=\sum_{n\ge k}n(n-1)\cdots(n-k+1)a_nx^{n-k}$, de même rayon $R$. (iii) Une primitive est $\sum\frac{a_n}{n+1}x^{n+1}$, de rayon $R$. (iv) $a_n=\frac{f^{(n)}(0)}{n!}$ ; si $f=0$ sur un voisinage de $0$, tous les $a_n$ sont nuls.</div>
""" + pf(r"""<p>(1) <b>Normalité.</b> Pour $r<R$, choisissons $\rho\in]r,R[$ : $(a_n\rho^n)$ est bornée par $M$, donc $\sup_{[-r,r]}|a_nx^n|=|a_n|r^n\le M(r/\rho)^n$, terme général convergent : convergence normale, donc continuité (Théorème 3 de « Suites et séries de fonctions »).</p><p>(2) <b>Même rayon pour la série dérivée.</b> $n|a_n|r^{n-1}\le\frac Mr\cdot n(r/\rho)^n$ et $\sum nq^n$ converge pour $q<1$. Donc $\sum na_nx^{n-1}$ a un rayon $\ge R$ ; comme $|a_n|\le n|a_n|$ pour $n\ge1$, son rayon est $\le R$. </p><p>(3) <b>Dérivation.</b> Les dérivées $na_nx^{n-1}$ convergent normalement sur $[-r,r]$ : théorème de dérivation terme à terme, d'où $f'=\sum na_nx^{n-1}$, puis $\mathcal C^\infty$ par récurrence. L'intégration terme à terme (même rayon, par (2) appliqué à la primitive) suit. (4) $f^{(n)}(0)=n!a_n$ par évaluation en $0$. ∎</p>""") + r"""
<div class="exm"><b>Exemple 2.</b> À partir de $\frac1{1-x}=\sum x^n$ ($|x|<1$), en dérivant : $\frac1{(1-x)^2}=\sum_{n\ge0}(n+1)x^n$ ; $\sum_{n\ge1}nx^n=\frac x{(1-x)^2}$ ; $\sum_{n\ge1}n^2x^n=\frac{x(1+x)}{(1-x)^3}$ (contrôle en $x=\frac12$ : $\sum\frac{n^2}{2^n}=\frac{(1/2)(3/2)}{1/8}=6$). En intégrant : $-\ln(1-x)=\sum_{n\ge1}\frac{x^n}n$, et $\ln(1+x)=\sum_{n\ge1}\frac{(-1)^{n-1}x^n}n$.</div>
<div class="exm"><b>Exemple 3.</b> $\arctan x=\int_0^x\frac{dt}{1+t^2}=\sum_{n\ge0}\frac{(-1)^nx^{2n+1}}{2n+1}$ pour $|x|<1$. Pour $x=\frac12$ : $\arctan\frac12=\frac12-\frac1{24}+\frac1{160}-\dots\approx0{,}4636$.</div>

""" + th("a3", "3. Développement en série entière, équations différentielles") + r"""
<div class="df"><b>Définition 5.</b> $f$ est <em>développable en série entière</em> en $0$ s'il existe $R>0$ et une suite $(a_n)$ avec $f(x)=\sum a_nx^n$ sur $]-R,R[$. Alors $a_n=\frac{f^{(n)}(0)}{n!}$ (unicité).</div>
<div class="th"><b>Proposition 6 (développements usuels).</b> Pour $x$ réel : $e^x=\sum\frac{x^n}{n!}$, $\cos x=\sum\frac{(-1)^nx^{2n}}{(2n)!}$, $\sin x=\sum\frac{(-1)^nx^{2n+1}}{(2n+1)!}$, $\mathrm{ch}\,x=\sum\frac{x^{2n}}{(2n)!}$, $\mathrm{sh}\,x=\sum\frac{x^{2n+1}}{(2n+1)!}$ (toute la droite) ; pour $|x|<1$ : $\frac1{1-x}$, $\ln(1+x)$, $\arctan x$, $(1+x)^\alpha=\sum_{n\ge0}\frac{\alpha(\alpha-1)\cdots(\alpha-n+1)}{n!}x^n$.</div>
""" + pf(r"""<p>Exponentielle : le reste de Taylor-Lagrange en $0$ vérifie $\left|e^x-\sum_{k\le n}\frac{x^k}{k!}\right|\le\frac{|x|^{n+1}}{(n+1)!}e^{|x|}\to0$. Sinus et cosinus : dérivées successives bornées par $1$, même majoration. $(1+x)^\alpha$ : la fonction $g$ somme de la série vérifie $(1+x)g'=\alpha g$ et $g(0)=1$ (calcul coefficient par coefficient), donc $g(x)=(1+x)^\alpha$ par unicité de la solution d'une équation linéaire d'ordre $1$. ∎</p>""") + r"""
<div class="exm"><b>Exemple 4 (équation de Bessel).</b> On cherche $y=\sum a_nx^n$ avec $xy''+y'+xy=0$, $y(0)=1$. Le coefficient de $x^k$ donne $(k+1)^2a_{k+1}+a_{k-1}=0$ ; avec $a_0=1$, $y'(0)=a_1=0$ : $a_{2n+1}=0$ et $a_{2n}=\frac{(-1)^n}{4^n(n!)^2}$, soit $J_0(x)=\sum_{n\ge0}\frac{(-1)^n}{(n!)^2}\left(\frac x2\right)^{2n}$, de rayon $+\infty$ ($a_2=-\frac14$, $a_4=\frac1{64}$).</div>
<div class="exm"><b>Exemple 5 (récurrence et série génératrice).</b> $\frac1{1-x-x^2}=\sum_{n\ge0}F_{n+1}x^n$ (nombres de Fibonacci, $F_1=F_2=1$) de rayon $\frac1\varphi=\frac{\sqrt5-1}2\approx0{,}618$, plus petite racine en module de $1-x-x^2$ : en effet $(1-x-x^2)\sum F_{n+1}x^n=1$ équivaut à $F_{n+1}=F_n+F_{n-1}$ pour $n\ge2$.</div>
""" + piege([
 (r"Le rayon de $\sum a_{2n}x^{2n}$ se lit avec $\frac{a_{n+1}}{a_n}$ directement", r"Les $a_{2n+1}$ sont nuls : poser $X=x^2$ ou utiliser d'Alembert sur $|a_{2n+2}x^{2n+2}/(a_{2n}x^{2n})|$."),
 (r"La série converge sur le bord $|x|=R$", r"Rien n'est dit au bord : il faut l'étudier séparément ($\sum x^n$ diverge en $\pm1$, $\sum\frac{x^n}n$ converge en $-1$)."),
 (r"$f$ est $\mathcal C^\infty$ sur $\mathbb R$ $\Rightarrow f$ est DSE", r"Faux : $e^{-1/x^2}$ est $\mathcal C^\infty$ de série de Taylor nulle mais non nulle."),
 (r"La dérivée d'une série entière de rayon $R$ a un rayon plus petit", r"Même rayon $R$ pour la dérivée et pour la primitive."),
 (r"$\frac{a_{n+1}}{a_n}\to\ell\Rightarrow R=\ell$", r"$R=\frac1\ell$ (inverse) avec $\frac10=\infty$, $\frac1\infty=0$."),
 (r"La série de $f\cdot g$ est le produit des coefficients", r"C'est le <b>produit de Cauchy</b> : $c_n=\sum_{k=0}^na_kb_{n-k}$."),
 (r"$\sum a_nx^n$ converge uniformément sur $]-R,R[$", r"Seulement sur tout $[-r,r]$, $r<R$ (ex. $\sum x^n$)."),
 (r"Le rayon de $f+g$ vaut $\min(R_f,R_g)$ toujours", r"$R_{f+g}\ge\min(R_f,R_g)$, égalité si $R_f\ne R_g$."),
]) + savoir([
 r"Lemme d'Abel et définition du rayon ; calcul par d'Alembert et comparaison.",
 r"Continuité, dérivation, intégration terme à terme (même rayon).",
 r"Unicité du développement : $a_n=f^{(n)}(0)/n!$.",
 r"Développements usuels, à refaire en quelques lignes.",
 r"Résoudre une ED par série entière (relation de récurrence).",
]) + r"""<p class="pc-meta">Sources d'inspiration : programme officiel de deuxième année (PC). Rédaction, preuves et exemples propres à GiroMaths ; chaque exemple chiffré est recalculé avant publication.</p>
"""
METH = [
 M(1, "Calculer un rayon de convergence", [r"Essayer d'Alembert sur $|a_{n+1}/a_n|$ (termes non nuls).", r"Sinon : encadrement ou comparaison $a_n=O(b_n)$, ou lemme d'Abel.", r"Séries lacunaires : poser $X=x^2$ ou travailler sur $|a_nx^n|$."], r"$\sum\frac{n^2+1}{2^n}x^n$ : $R=2$."),
 M(2, "Étudier le bord de l'intervalle de convergence", [r"Remplacer $x=\pm R$ et étudier la série numérique (CSSA, Riemann, équivalent)."], r"$\sum\frac{x^n}{n}$ : diverge en $1$, converge en $-1$."),
 M(3, "Trouver la somme d'une série entière", [r"Se ramener à une série connue (géométrique, exp) par dérivation/intégration, décalage d'indices.", r"Exprimer $n$ ou $\frac1n$ par dérivation ou intégration.", r"Vérifier en un point numérique."], r"$\sum_{n\ge1}n^2x^n=\frac{x(1+x)}{(1-x)^3}$, valeur $6$ en $\frac12$."),
 M(4, "Développer en série entière", [r"Décomposer (éléments simples) en fonctions usuelles.", r"Ou dériver/intégrer un développement connu.", r"Ou résoudre une équation différentielle vérifiée par $f$."], r"$\arctan x=\sum\frac{(-1)^nx^{2n+1}}{2n+1}$."),
 M(5, "Utiliser le produit de Cauchy", [r"$c_n=\sum_{k=0}^na_kb_{n-k}$, rayon $\ge\min(R_a,R_b)$."], r"$\frac1{(1-x)^2}$ : $c_n=\sum_{k=0}^n1\cdot1=n+1$."),
 M(6, "Résoudre une ED par série entière", [r"Poser $y=\sum a_nx^n$ (rayon inconnu).", r"Reporter, identifier les coefficients de $x^k$ : relation de récurrence.", r"Déterminer les $a_n$, puis le rayon, puis justifier."], r"Bessel : $a_{2n}=\frac{(-1)^n}{4^n(n!)^2}$."),
 M(7, "Calculer la somme d'une série numérique avec une série entière", [r"Reconnaître $\sum a_nx_0^n$ avec $x_0$ dans l'intervalle de convergence.", r"Évaluer $f(x_0)$."], r"$\sum\frac{n}{2^n}=2$ ; $\sum\frac1{n2^n}=\ln2$."),
 M(8, "Série génératrice d'une suite récurrente", [r"Écrire $G(x)=\sum u_nx^n$.", r"Multiplier la relation de récurrence par $x^n$ et sommer.", r"Exprimer $G$ comme fraction rationnelle ; retrouver $u_n$ par décomposition."], r"$\sum F_{n+1}x^n=\frac1{1-x-x^2}$."),
 M(9, "Montrer qu'une fonction est DSE", [r"Majorer le reste de Taylor ; ou", r"Exhiber une série entière solution d'une ED avec unicité ; ou", r"Se ramener aux usuels."], r"$e^x$ : reste $\le\frac{|x|^{n+1}}{(n+1)!}e^{|x|}$."),
 M(10, "Calculer une valeur approchée", [r"Écrire la somme de la série entière.", r"Majorer le reste (alterné : premier terme omis).", r"Arrêter quand le reste est $<\varepsilon$."], r"$\arctan\frac12\approx\frac12-\frac1{24}+\frac1{160}=0{,}4646$ ; erreur $\le\frac{1}{7\cdot2^7}$."),
]
CHOIX = r"""<table class="cr-pieges"><thead><tr><th>Situation</th><th>Méthode</th></tr></thead><tbody>
<tr><td>Rayon, bord</td><td>Méthodes 1 et 2</td></tr>
<tr><td>Somme d'une série entière ou numérique</td><td>Méthodes 3 et 7</td></tr>
<tr><td>Développement d'une fonction</td><td>Méthodes 4, 5, 9</td></tr>
<tr><td>Équation différentielle</td><td>Méthode 6</td></tr>
<tr><td>Suite récurrente, combinatoire</td><td>Méthode 8</td></tr>
<tr><td>Valeur approchée</td><td>Méthode 10</td></tr>
</tbody></table>
"""
EXOS = [
 E(1, "Rayons de convergence", r"Déterminer le rayon de $\sum\frac{n!}{n^n}x^n$, $\sum\frac{x^{2n}}{4^n}$ et $\sum\sin(n)\,x^n$.", r"(a) $\frac{a_{n+1}}{a_n}=\left(\frac n{n+1}\right)^n\to\frac1e$ : $R=e$. (b) $R=2$. (c) $|\sin n|\le1$ donc $R\ge1$ ; $\sin n\not\to0$ (sinon $\sin(n+1)-\sin(n-1)=2\sin1\cos n\to0$ forcerait $\cos n\to0$, impossible car $\sin^2n+\cos^2n=1$), donc divergence grossière pour $|x|=1$ : $R=1$ ✓."),
 E(2, "Somme", r"Calculer $\sum_{n\ge1}\frac{n^2}{2^n}$.", r"$\sum n^2x^n=\frac{x(1+x)}{(1-x)^3}$ ; en $x=\frac12$ : $\frac{\frac12\cdot\frac32}{\frac18}=6$ ✓ (contrôle : $0{,}5+1+1{,}125+1+0{,}78+0{,}56+\dots\to6$)."),
 E(3, "DSE par décomposition", r"Développer $f(x)=\dfrac1{(1-x)(1-2x)}$ en série entière et donner le rayon.", r"$f=\frac{2}{1-2x}-\frac1{1-x}$, donc $f(x)=\sum(2^{n+1}-1)x^n$ ; $R=\frac12$ (pôle en $\frac12$). Contrôle : $a_0=1$, $a_1=3$ ($f(x)=(1+x+\dots)(1+2x+\dots)=1+3x+\dots$) ✓."),
 E(4, "★★★ Fibonacci", r"Montrer que $\sum_{n\ge0}F_{n+1}x^n=\frac1{1-x-x^2}$ sur $]-\frac1\varphi,\frac1\varphi[$ et en déduire $F_n$.", r"Posons $G(x)=\sum F_{n+1}x^n$ de rayon $R>0$ ($F_n\le2^n$). $(1-x-x^2)G=F_1+(F_2-F_1)x+\sum_{n\ge2}(F_{n+1}-F_n-F_{n-1})x^n=1$ ✓. Comme $1-x-x^2=-(x-\frac1\varphi)(x+\varphi)$ (racines $\frac1\varphi\approx0{,}618$ et $-\varphi$), $R=\frac1\varphi$, et une décomposition en éléments simples redonne $F_n=\frac{\varphi^n-\psi^n}{\sqrt5}$ ✓."),
 E(5, "★★★ Bessel", r"Trouver la série entière $y=\sum a_nx^n$ solution de $xy''+y'+xy=0$ avec $y(0)=1$.", r"$xy''=\sum_{k\ge1}k(k-1)a_kx^{k-1}$, $y'=\sum k\,a_kx^{k-1}$, $xy=\sum a_kx^{k+1}$. Le coefficient de $x^{k}$ ($k\ge1$) : $(k+1)^2a_{k+1}+a_{k-1}=0$, et pour $k=0$ : $a_1=0$. Donc $a_{2n+1}=0$, $a_{2n}=-\frac{a_{2n-2}}{(2n)^2}$, soit $a_{2n}=\frac{(-1)^n}{4^n(n!)^2}$ ✓ ; rayon infini (d'Alembert)."),
 E(6, "★★★ Série numérique", r"Calculer $\sum_{n\ge1}\frac{(-1)^{n-1}}{n\,2^n}$.", r"$\ln(1+x)=\sum\frac{(-1)^{n-1}x^n}{n}$ pour $|x|<1$ : en $x=\frac12$, la somme vaut $\ln\frac32\approx0{,}4055$ ✓ (contrôle : $0{,}5-0{,}125+0{,}0417-0{,}0156\approx0{,}401$)."),
 E(7, "DSE et équation", r"Montrer que $\cosh x=\sum\frac{x^{2n}}{(2n)!}$ vérifie $y''=y$ et retrouver le développement.", r"Écrivons $y=\sum a_nx^n$ ; $y''=\sum(n+2)(n+1)a_{n+2}x^n$. $y''=y$ donne $a_{n+2}=\frac{a_n}{(n+1)(n+2)}$. Avec $y(0)=1$, $y'(0)=0$ : $a_{2n}=\frac1{(2n)!}$, $a_{2n+1}=0$ ✓."),
]
def verifier():
    import sympy as sp
    x = sp.symbols('x')
    assert sp.summation(sp.Symbol('n', positive=True, integer=True)**2/2**sp.Symbol('n', positive=True, integer=True), (sp.Symbol('n', positive=True, integer=True), 1, sp.oo)) == 6
    assert sp.series(1/((1-x)*(1-2*x)), x, 0, 5).removeO() == 1 + 3*x + 7*x**2 + 15*x**3 + 31*x**4
    assert sp.series(1/(1-x-x**2), x, 0, 8).removeO() == sum(sp.fibonacci(n+1)*x**n for n in range(8))
    assert abs(float(sum(sp.Rational((-1)**n, (2*n+1)*2**(2*n+1)) for n in range(40))) - float(sp.atan(sp.Rational(1, 2)))) < 1e-12
    assert abs(float(sp.atan(sp.Rational(1, 2))) - 0.4636) < 1e-4
    s3 = sp.Rational(1, 2) - sp.Rational(1, 24) + sp.Rational(1, 160); assert abs(float(s3) - 0.4646) < 1e-4
    y = sp.Function('y'); J = sum(sp.Rational((-1)**n, 4**n*sp.factorial(n)**2)*x**(2*n) for n in range(10))
    r = sp.expand(x*sp.diff(J, x, 2) + sp.diff(J, x) + x*J); assert all(r.coeff(x, k) == 0 for k in range(0, 18))
    assert sp.Rational(-1, 4) == -sp.Rational(1, 4*1) and sp.Rational(1, 64) == sp.Rational(1, 16*4)
    assert abs(float(sp.log(sp.Rational(3, 2))) - float(sum(sp.Rational((-1)**(k-1), k*2**k) for k in range(1, 60)))) < 1e-12
    assert abs(float(sum(sp.Rational(1, k*2**k) for k in range(1, 60))) - float(sp.log(2))) < 1e-12
