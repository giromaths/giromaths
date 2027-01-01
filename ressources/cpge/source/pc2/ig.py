from helpers import *
ID, TITRE, GLY = "ig", "Intégration sur un intervalle quelconque", "∫₀^∞"
RESUME = "Intégrales impropres, intégrabilité, comparaison, références de Riemann et exponentielle, intégration par parties, changement de variable, convergence dominée et intégration terme à terme. Preuves, méthodes, pièges, exercices niveau grandes prépas."
COURS = r"""<div class="cr-intro"><b>Synthèse.</b> Pour $f$ continue par morceaux sur $[a,b[$, $\int_a^bf$ <em>converge</em> si $F(x)=\int_a^xf$ a une limite en $b$. $f$ est <em>intégrable</em> si $\int|f|$ converge ; intégrable $\Rightarrow$ convergente. Références : $\int_1^{+\infty}\frac{dt}{t^\alpha}$ converge $\iff\alpha>1$ ; $\int_0^1\frac{dt}{t^\alpha}$ converge $\iff\alpha<1$ ; $\int_0^{+\infty}e^{-at}dt$ converge $\iff a>0$. Comparaison par $\le$, $=O$, $\sim$ (fonctions positives). Théorèmes de <b>convergence dominée</b> et d'<b>intégration terme à terme</b>.
<br><b>Niveau.</b> <span class="pc-st">★</span> programme ; <span class="pc-st">★★★</span> concours.</div>
""" + th("i1", "1. Intégrale convergente et intégrabilité") + r"""
<div class="df"><b>Définition 1.</b> Soit $f:[a,b[\to\mathbb K$ continue par morceaux ($b\in\mathbb R\cup\{+\infty\}$). L'intégrale $\int_a^bf$ <em>converge</em> si $x\mapsto\int_a^xf$ admet une limite finie quand $x\to b^-$ ; cette limite est $\int_a^bf$. Sur $]a,b[$ : on coupe en $c\in]a,b[$ et chaque morceau doit converger. $f$ est <em>intégrable</em> sur $I$ si $\int_I|f|$ converge.</div>
<div class="th"><b>Proposition 2 (références).</b> (i) $\int_1^{+\infty}t^{-\alpha}dt$ converge $\iff\alpha>1$ (valeur $\frac1{\alpha-1}$). (ii) $\int_0^1t^{-\alpha}dt$ converge $\iff\alpha<1$ (valeur $\frac1{1-\alpha}$). (iii) $\int_0^{+\infty}e^{-at}dt=\frac1a$ pour $a>0$. (iv) $\int_0^1\ln t\,dt=-1$. En $0$ et en $+\infty$ on ne peut pas intégrer $t^{-\alpha}$ sur $]0,+\infty[$ entier (jamais convergent).</div>
""" + pf(r"""<p>(i) Pour $\alpha\ne1$, $\int_1^X t^{-\alpha}dt=\frac{X^{1-\alpha}-1}{1-\alpha}$, qui a une limite finie quand $X\to+\infty$ $\iff1-\alpha<0$ ; pour $\alpha=1$, $\ln X\to\infty$. (ii) De même $\int_\varepsilon^1t^{-\alpha}dt=\frac{1-\varepsilon^{1-\alpha}}{1-\alpha}$ converge quand $\varepsilon\to0\iff1-\alpha>0$ ; pour $\alpha=1$, $-\ln\varepsilon\to\infty$. (iii) $\int_0^Xe^{-at}dt=\frac{1-e^{-aX}}a$. (iv) $\int_\varepsilon^1\ln t=[t\ln t-t]_\varepsilon^1=-1-\varepsilon\ln\varepsilon+\varepsilon\to-1$. ∎</p>""") + r"""
<div class="th"><b>Théorème 3 (comparaison).</b> Soit $f,g$ continues par morceaux sur $[a,b[$. (i) Si $0\le f\le g$ et $\int g$ converge, $\int f$ converge ; (ii) si $f=O(g)$ ou $f\sim g$ en $b$ avec $g\ge0$, et $g$ intégrable, alors $f$ est intégrable ; pour $f,g\ge0$ équivalentes, même nature. (iii) Intégrable $\Rightarrow$ convergente, et $\left|\int f\right|\le\int|f|$.</div>
""" + pf(r"""<p>(i) $x\mapsto\int_a^xf$ est croissante (car $f\ge0$) et majorée par $\int_a^bg$ : elle converge. (ii) Au voisinage de $b$, $|f|\le C\,g$ : application de (i) à $|f|$. (iii) Posons $f^\pm=\max(\pm f,0)$ ($f$ réelle) ; $0\le f^\pm\le|f|$, donc $\int f^\pm$ convergent et $f=f^+-f^-$. Pour l'inégalité, passer à la limite dans $\left|\int_a^xf\right|\le\int_a^x|f|$. ∎</p>""") + r"""
<div class="exm"><b>Exemple 1.</b> $\int_0^{+\infty}\frac{dt}{1+t^2}=\frac\pi2$. $\int_0^{+\infty}t^ne^{-t}dt=n!$ (IPP récurrente). $\frac{1}{\sqrt{t}(1+t)}$ est intégrable sur $]0,+\infty[$ : équivalent à $t^{-1/2}$ en $0$ ($\alpha=\frac12<1$), à $t^{-3/2}$ en $+\infty$ ($\alpha=\frac32>1$) ; et $\int_0^\infty\frac{dt}{\sqrt t(1+t)}=\pi$ (poser $t=u^2$).</div>
<div class="exm"><b>Exemple 2 (convergente non intégrable).</b> $\int_1^{+\infty}\frac{\sin t}t\,dt$ converge : IPP $=\left[-\frac{\cos t}t\right]_1^X-\int_1^X\frac{\cos t}{t^2}dt$, et $\frac{\cos t}{t^2}$ est intégrable. Elle n'est pas absolument convergente : $\frac{|\sin t|}t\ge\frac{\sin^2t}t=\frac{1-\cos2t}{2t}$, où $\int\frac{dt}t$ diverge et $\int\frac{\cos2t}t$ converge.</div>

""" + th("i2", "2. Calcul : IPP et changement de variable") + r"""
<p><b>Intégration par parties.</b> Si $u,v$ sont $\mathcal C^1$ sur $]a,b[$ et que $[uv]_a^b$ existe (limites aux bornes), alors $\int_a^bu'v$ et $\int_a^buv'$ sont de même nature, et $\int_a^bu'v=[uv]_a^b-\int_a^buv'$. <b>Changement de variable.</b> Si $\varphi:]\alpha,\beta[\to]a,b[$ est une bijection strictement monotone de classe $\mathcal C^1$ et $f$ continue, $\int_a^bf(x)dx=\int_\alpha^\beta f(\varphi(t))\,|\varphi'(t)|\,dt$, les deux intégrales étant de même nature.</p>
<div class="exm"><b>Exemple 3.</b> $\Gamma(x)=\int_0^{+\infty}t^{x-1}e^{-t}dt$ pour $x>0$ : intégrable ($t^{x-1}e^{-t}\sim t^{x-1}$ en $0$, $\alpha=1-x<1$ ; $=o(t^{-2})$ en $+\infty$). IPP : $\Gamma(x+1)=x\Gamma(x)$, donc $\Gamma(n+1)=n!$ ; $\Gamma(1)=1$, $\Gamma(\frac12)=\sqrt\pi$, $\Gamma(\frac32)=\frac{\sqrt\pi}2$.</div>

""" + th("i3", "3. Convergence dominée et intégration terme à terme") + r"""
<div class="th"><b>Théorème 4 (convergence dominée, admis).</b> Soit $(f_n)$ continues par morceaux sur $I$ telles que : (i) $f_n\to f$ simplement, $f$ continue par morceaux ; (ii) il existe $\varphi$ continue par morceaux, positive, <b>intégrable</b>, avec $|f_n|\le\varphi$ pour tout $n$ (<em>domination</em>). Alors $f_n,f$ sont intégrables et $\int_If_n\to\int_If$.</div>
<div class="th"><b>Théorème 5 (intégration terme à terme, admis).</b> Soit $(f_n)$ continues par morceaux intégrables sur $I$, avec $\sum f_n$ qui converge simplement vers $S$ continue par morceaux, et $\sum\int_I|f_n|<\infty$. Alors $S$ est intégrable et $\int_I\sum f_n=\sum\int_If_n$.</div>
<div class="exm"><b>Exemple 4.</b> $\int_0^n\left(1-\frac tn\right)^ndt=\frac n{n+1}\to1$. Par domination : $\left(1-\frac tn\right)^n\mathbf 1_{[0,n]}\to e^{-t}$ et $\left(1-\frac tn\right)^n\le e^{-t}$ (car $\ln(1-u)\le-u$), donc la limite est $\int_0^\infty e^{-t}dt=1$ ✓.</div>
<div class="exm"><b>Exemple 5.</b> $\int_0^1\frac{\ln t}{1-t}dt=-\sum_{n\ge1}\frac1{n^2}=-\frac{\pi^2}6$. En effet $\frac{\ln t}{1-t}=\sum_{n\ge1}t^{n-1}\ln t$ et $\int_0^1t^{n-1}\ln t\,dt=-\frac1{n^2}$ (IPP) ; comme $\int_0^1|t^{n-1}\ln t|=\frac1{n^2}$ est sommable, l'intégration terme à terme est permise.</div>
""" + piege([
 (r"$f$ continue sur $]a,b[$ et $\int_a^bf$ converge $\Rightarrow f\to0$", r"Faux : $\int_0^{+\infty}\sin(t^2)\,dt$ converge (intégrale de Fresnel) alors que $\sin(t^2)$ ne tend pas vers $0$."),
 (r"$\int_{-\infty}^{+\infty}f=\lim_{A\to\infty}\int_{-A}^Af$", r"Il faut des <b>deux</b> limites indépendantes ; $\int t\,dt$ diverge bien que $\int_{-A}^At\,dt=0$."),
 (r"Convergente $\Rightarrow$ intégrable", r"Faux : $\frac{\sin t}t$ sur $[1,+\infty[$ converge sans être intégrable."),
 (r"$f\sim g\Rightarrow\int f$ et $\int g$ de même nature", r"Seulement si $f,g$ sont de signe constant (même piège que pour les séries)."),
 (r"$\int_0^{+\infty}\frac{dt}{t^\alpha}$ converge pour un $\alpha$", r"Jamais : il faut $\alpha<1$ en $0$ et $\alpha>1$ en $+\infty$."),
 (r"Domination : $|f_n|\le C$ suffit", r"Il faut $\varphi$ <b>intégrable</b> sur l'intervalle entier ; une constante ne l'est pas sur $\mathbb R_+$."),
 (r"Intégrer par parties sans vérifier que le crochet existe", r"Le crochet $[uv]_a^b$ doit avoir des limites finies aux bornes."),
 (r"Le changement de variable $t=1/u$ est toujours inoffensif", r"Il change les bornes $0\leftrightarrow\infty$ ; avec le jacobien $|\varphi'|$, ne pas oublier la valeur absolue."),
]) + savoir([
 r"Définitions : convergente, intégrable ; absolue $\Rightarrow$ convergente.",
 r"Références de Riemann en $0$ et $+\infty$, exponentielle, $\ln$.",
 r"Comparaison ($\le$, $O$, $\sim$) pour les fonctions positives.",
 r"IPP et changement de variable avec crochet/bornes.",
 r"Énoncer convergence dominée et intégration terme à terme, trouver la domination.",
]) + r"""<p class="pc-meta">Sources d'inspiration : programme officiel de deuxième année (PC). Rédaction, preuves et exemples propres à GiroMaths ; chaque exemple chiffré est recalculé avant publication.</p>
"""
METH = [
 M(1, "Étudier l'intégrabilité d'une fonction", [r"Repérer les <b>points à problème</b> (bornes infinies, singularités).", r"Un équivalent ou une majoration en chaque point.", r"Comparer à Riemann/exponentielle."], r"$\frac{\ln t}{\sqrt t}$ sur $]0,1]$ : $|\ln t|=o(t^{-1/4})$, donc $=o(t^{-3/4})$ : intégrable."),
 M(2, "Comparer avec une fonction de référence", [r"Vérifier les signes (fonctions positives).", r"$f\le g$, $f=O(g)$ ou $f\sim g$.", r"Conclure sur la nature."], r"$\frac1{\sqrt t(1+t)}$ : $t^{-1/2}$ en $0$, $t^{-3/2}$ en $\infty$ : intégrable."),
 M(3, "Étudier une intégrale convergente non absolument", [r"IPP pour faire apparaître une intégrale absolument convergente.", r"Montrer que $\int|f|$ diverge par minoration."], r"$\frac{\sin t}t$ sur $[1,\infty[$."),
 M(4, "Calculer par IPP", [r"Choisir $u'$ (facile à intégrer) et $v$ (dérivation simplifie).", r"Vérifier que le crochet converge aux bornes.", r"Recommencer si besoin."], r"$\int_0^\infty t^ne^{-t}dt=n!$ ($n$ IPP)."),
 M(5, "Changer de variable", [r"$x=\varphi(t)$ bijection $\mathcal C^1$ strictement monotone.", r"Transformer bornes et $dx=\varphi'(t)dt$.", r"Vérifier la nature (même)."], r"$t=u^2$ : $\int_0^\infty\frac{dt}{\sqrt t(1+t)}=\int_0^\infty\frac{2du}{1+u^2}=\pi$."),
 M(6, "Appliquer la convergence dominée", [r"Limite simple de $f_n(t)$.", r"Domination $|f_n|\le\varphi$, $\varphi$ intégrable, <b>indépendante de $n$</b>.", r"Conclure $\int f_n\to\int f$."], r"$\int_0^n(1-\frac tn)^n\to1$, domination par $e^{-t}$."),
 M(7, "Intervertir somme et intégrale", [r"Écrire $f=\sum f_n$ (série de fonctions).", r"Calculer $\int|f_n|$ et vérifier que $\sum\int|f_n|<\infty$.", r"Permuter puis évaluer la série numérique."], r"$\int_0^1\frac{\ln t}{1-t}dt=-\frac{\pi^2}6$."),
 M(8, "Étudier une intégrale dépendant d'un paramètre", [r"Domaine de convergence (critère de comparaison selon le paramètre).", r"Régularité : voir chapitre suivant."], r"$\Gamma(x)$ converge $\iff x>0$."),
 M(9, "Calculer l'intégrale de référence par symétrie", [r"Parité ou imparité pour ramener $]-\infty,+\infty[$ à $[0,+\infty[$.", r"Changement de variable $t\mapsto\frac1t$ ou $t\mapsto-t$.", r"Relier à une intégrale connue."], r"$\int_{-\infty}^{+\infty}\frac{dt}{1+t^2}=2\int_0^{+\infty}\frac{dt}{1+t^2}=\pi$."),
 M(10, "Étudier une suite d'intégrales", [r"Prouver un équivalent par changement de variable.", r"Ou appliquer la convergence dominée après $t=u/n$."], r"$\int_0^1t^n\,dt=\frac1{n+1}$."),
]
CHOIX = r"""<table class="cr-pieges"><thead><tr><th>Situation</th><th>Méthode</th></tr></thead><tbody>
<tr><td>Nature d'une intégrale impropre</td><td>Méthodes 1 et 2</td></tr>
<tr><td>Convergence sans intégrabilité</td><td>Méthode 3</td></tr>
<tr><td>Calcul</td><td>Méthodes 4, 5, 9</td></tr>
<tr><td>Limite d'une suite d'intégrales</td><td>Méthodes 6 et 10</td></tr>
<tr><td>Permuter $\sum$ et $\int$</td><td>Méthode 7</td></tr>
<tr><td>Intégrale à paramètre</td><td>Méthode 8 puis chapitre suivant</td></tr>
</tbody></table>
"""
EXOS = [
 E(1, "Nature", r"Étudier l'intégrabilité de $\dfrac{1}{\sqrt t(1+t)}$ sur $]0,+\infty[$ et calculer l'intégrale.", r"En $0$ : $\sim t^{-1/2}$, $\alpha=\frac12<1$ : intégrable. En $+\infty$ : $\sim t^{-3/2}$, $\alpha=\frac32>1$ : intégrable. Avec $t=u^2$ : $\int_0^\infty\frac{2u\,du}{u(1+u^2)}=2\cdot\frac\pi2=\pi$ ✓."),
 E(2, "Valeur", r"Calculer $\int_0^{+\infty}te^{-t}dt$ et $\int_0^1\ln t\,dt$.", r"IPP : $\int_0^Xte^{-t}dt=[-te^{-t}]_0^X+\int_0^Xe^{-t}dt=1-(X+1)e^{-X}\to1$. $\int_0^1\ln t\,dt=-1$ (Proposition 2) ✓."),
 E(3, r"Fonction $\Gamma$", r"Montrer que $\Gamma(x+1)=x\Gamma(x)$ et calculer $\Gamma(\frac52)$ sachant $\Gamma(\frac12)=\sqrt\pi$.", r"IPP avec $u=e^{-t}$, $v=t^x$ : $\Gamma(x+1)=[-t^xe^{-t}]_0^\infty+x\int_0^\infty t^{x-1}e^{-t}dt=x\Gamma(x)$ (crochet nul aux bornes pour $x>0$). Donc $\Gamma(\frac52)=\frac32\cdot\frac12\Gamma(\frac12)=\frac34\sqrt\pi\approx1{,}3293$ ✓."),
 E(4, "★★★ Convergente non absolument", r"Montrer que $\int_0^{+\infty}\frac{\sin t}t\,dt$ converge mais que $\frac{\sin t}t$ n'est pas intégrable sur $]0,+\infty[$.", r"En $0$, $\frac{\sin t}t\to1$ (prolongeable en $0$). Sur $[1,\infty[$ : IPP (Exemple 2) donne la convergence. Pas d'intégrabilité : $\int_{k\pi}^{(k+1)\pi}\frac{|\sin t|}t\,dt\ge\frac2{(k+1)\pi}$, série harmonique divergente ✓."),
 E(5, "★★★ Convergence dominée", r"Calculer $\lim\int_0^{+\infty}\frac{dt}{(1+t/n)^n\,(1+t^2)}$.", r"Pour $t$ fixé, $(1+\frac tn)^{-n}\to e^{-t}$. Domination : $(1+\frac tn)^{-n}\le1$ (car $1+\frac tn\ge1$), donc $|f_n|\le\frac1{1+t^2}$, intégrable. Limite $=\int_0^\infty\frac{e^{-t}}{1+t^2}dt\approx0{,}6214$ ✓."),
 E(6, "★★★ Intégrale et série", r"Calculer $\int_0^1\frac{\ln t}{1-t}dt$.", r"Pour $t\in]0,1[$, $\frac{\ln t}{1-t}=\sum_{n\ge1}t^{n-1}\ln t$. Par IPP, $\int_0^1t^{n-1}\ln t\,dt=\left[\frac{t^n}n\ln t\right]_0^1-\int_0^1\frac{t^{n-1}}n\,dt=-\frac1{n^2}$, et $\int_0^1|t^{n-1}\ln t|=\frac1{n^2}$ est le terme général d'une série convergente : l'intégration terme à terme est permise et $\int_0^1\frac{\ln t}{1-t}dt=-\sum\frac1{n^2}=-\frac{\pi^2}6\approx-1{,}645$ ✓."),
 E(7, "Équivalent", r"Montrer que $\int_0^1t^n\,dt\sim\frac1n$ et que $\int_0^{\pi/2}\sin^nt\,dt\to0$.", r"Première : $=\frac1{n+1}\sim\frac1n$. Seconde : $\sin^nt\to0$ sur $[0,\frac\pi2[$, $0\le\sin^nt\le1$ (domination par $1$, intégrable sur le segment) : limite $0$ ✓."),
]
def verifier():
    import sympy as sp
    t, n = sp.symbols('t n', positive=True)
    assert sp.integrate(t*sp.exp(-t), (t, 0, sp.oo)) == 1 and sp.integrate(sp.log(t), (t, 0, 1)) == -1
    assert sp.integrate(1/(sp.sqrt(t)*(1+t)), (t, 0, sp.oo)) == sp.pi
    assert sp.gamma(sp.Rational(5, 2)) == sp.Rational(3, 4)*sp.sqrt(sp.pi)
    assert abs(float(sp.Rational(3, 4)*sp.sqrt(sp.pi)) - 1.3293) < 1e-4
    assert sp.integrate((1 - t/n)**n, (t, 0, n)) == n/(n + 1)
    assert sp.integrate(t**(n-1)*sp.log(t), (t, 0, 1), conds='none') == -1/n**2
    import mpmath as mp
    assert abs(mp.quad(lambda u: mp.e**(-u)/(1 + u**2), [0, mp.inf]) - 0.6214) < 1e-4
    assert abs(float(sp.integrate(sp.log(t)/(1 - t), (t, 0, 1))) + float(sp.pi**2/6)) < 1e-9
