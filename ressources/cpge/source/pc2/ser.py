from helpers import *
ID, TITRE, GLY = "ser", "Séries numériques", "Σuₙ"
RESUME = "Convergence, séries de référence, critères de comparaison, d'Alembert, comparaison série-intégrale, séries alternées, convergence absolue, restes et sommes. Preuves, méthodes, pièges, exercices niveau grandes prépas."
COURS = r"""<div class="cr-intro"><b>Synthèse.</b> $\sum u_n$ converge si $S_N=\sum_{n\le N}u_n$ a une limite ; alors $u_n\to0$ (la réciproque est fausse). Références : $\sum q^n$ converge $\iff|q|<1$, $\sum\frac1{n^\alpha}$ converge $\iff\alpha>1$. Pour $u_n\ge0$ : comparaison ($\le$, $=O$, $\sim$), d'Alembert, comparaison à une intégrale. Convergence absolue $\Rightarrow$ convergence. Séries alternées : si $|u_n|\downarrow0$, $\sum(-1)^nu_n$ converge et $|R_n|\le u_{n+1}$.
<br><b>Niveau.</b> <span class="pc-st">★</span> programme ; <span class="pc-st">★★★</span> concours.</div>
""" + th("s1", "1. Convergence et séries de référence") + r"""
<div class="df"><b>Définition 1.</b> La série $\sum u_n$ <em>converge</em> si la suite des sommes partielles $S_N=\sum_{n=0}^Nu_n$ converge ; sa limite est la somme $S=\sum_{n=0}^{+\infty}u_n$ et le <em>reste</em> est $R_N=S-S_N=\sum_{n>N}u_n\to0$. Si $u_n\not\to0$, la série <em>diverge grossièrement</em>.</div>
<div class="th"><b>Proposition 2 (références).</b> (i) $\sum q^n$ converge $\iff|q|<1$, de somme $\frac1{1-q}$. (ii) Séries de Riemann : $\sum_{n\ge1}\frac1{n^\alpha}$ converge $\iff\alpha>1$. (iii) $\sum\frac{x^n}{n!}=e^x$ converge pour tout $x$.</div>
""" + pf(r"""<p>(i) Pour $q\ne1$, $S_N=\frac{1-q^{N+1}}{1-q}$ ; elle converge $\iff q^{N}$ converge $\iff|q|<1$, de limite $\frac1{1-q}$. Pour $|q|\ge1$, $q^n\not\to0$ : divergence grossière.</p><p>(ii) Voir le Théorème 5 (comparaison série-intégrale) avec $f(t)=t^{-\alpha}$, ou, pour $\alpha=1$ : $S_{2N}-S_N=\sum_{n=N+1}^{2N}\frac1n\ge N\cdot\frac1{2N}=\frac12$, donc $(S_N)$ n'est pas de Cauchy. (iii) Taylor avec reste intégral, ou d'Alembert (Théorème 4). ∎</p>""") + r"""
<div class="exm"><b>Exemple 1 (télescopage).</b> $\sum_{n\ge1}\frac1{n(n+1)}=\sum\left(\frac1n-\frac1{n+1}\right)$ : $S_N=1-\frac1{N+1}\to1$. Et $\sum_{n\ge1}\frac n{2^n}=2$ (dérivée de $\sum x^n$ en $x=\frac12$ : $\sum nx^{n}=\frac x{(1-x)^2}$, valant $\frac{1/2}{1/4}=2$).</div>

""" + th("s2", "2. Séries à termes positifs") + r"""
<div class="th"><b>Théorème 3 (comparaison).</b> Soit $0\le u_n\le v_n$ (à partir d'un certain rang). Si $\sum v_n$ converge, $\sum u_n$ converge ; si $\sum u_n$ diverge, $\sum v_n$ diverge. Mêmes conclusions si $u_n=O(v_n)$ ; et si $u_n\sim v_n$ avec $u_n,v_n\ge0$, les deux séries ont même nature. Une série à termes positifs converge $\iff$ ses sommes partielles sont majorées.</div>
""" + pf(r"""<p>Pour des termes positifs, $(S_N)$ est croissante ; elle converge si et seulement si elle est majorée. Si $u_n\le v_n$ et $\sum v_n$ converge, $S_N(u)\le S_N(v)\le\sum v_n$ : majorée, donc convergente. Si $u_n=O(v_n)$, $u_n\le Cv_n$ à partir d'un rang, on se ramène au cas précédent avec $Cv_n$. Si $u_n\sim v_n$, alors $u_n=O(v_n)$ et $v_n=O(u_n)$ : chaque série est dominée par l'autre. ∎</p>""") + r"""
<div class="th"><b>Théorème 4 (d'Alembert).</b> Soit $u_n>0$ avec $\frac{u_{n+1}}{u_n}\to\ell$. Si $\ell<1$, $\sum u_n$ converge ; si $\ell>1$, elle diverge grossièrement ; si $\ell=1$, on ne peut pas conclure.</div>
""" + pf(r"""<p>Si $\ell<1$, choisissons $q\in]\ell,1[$ : à partir d'un rang $n_0$, $u_{n+1}\le qu_n$, donc $u_n\le q^{n-n_0}u_{n_0}$ : dominée par une série géométrique convergente. Si $\ell>1$, $u_{n+1}\ge u_n$ à partir d'un rang : $u_n$ ne tend pas vers $0$. Pour $\ell=1$ : $\sum\frac1n$ et $\sum\frac1{n^2}$ ont toutes deux un quotient $\to1$, de natures différentes. ∎</p>""") + r"""
<div class="th"><b>Théorème 5 (comparaison série-intégrale).</b> Si $f:[1,+\infty[\to\mathbb R_+$ est continue décroissante, $\sum f(n)$ et $\int_1^{+\infty}f$ ont même nature, et $\int_{n}^{n+1}f\le f(n)\le\int_{n-1}^nf$.</div>
""" + pf(r"""<p>(1) Comme $f$ décroît, pour $t\in[n,n+1]$ : $f(n+1)\le f(t)\le f(n)$, donc $f(n+1)\le\int_n^{n+1}f\le f(n)$.</p><p>(2) En sommant de $n=1$ à $N-1$ : $\sum_{n=2}^Nf(n)\le\int_1^Nf\le\sum_{n=1}^{N-1}f(n)$.</p><p>(3) $F(N)=\int_1^Nf$ est croissante ; si elle est bornée, les sommes partielles aussi (première inégalité), et réciproquement (seconde). ∎</p>""") + r"""
<div class="exm"><b>Exemple 2.</b> Avec $f(t)=\frac1t$ : $\ln(N+1)\le H_N=\sum_{n\le N}\frac1n\le1+\ln N$, donc $H_N\sim\ln N$ et $\sum\frac1n$ diverge. Avec $f(t)=\frac1{t^2}$ : $\sum_{n=1}^N\frac1{n^2}\le1+\int_1^N\frac{dt}{t^2}=2-\frac1N<2$ : convergence (la somme vaut $\frac{\pi^2}6\approx1{,}645$).</div>
<div class="exm"><b>Exemple 3 (Bertrand).</b> $\sum_{n\ge2}\frac1{n\ln n}$ diverge ($\int\frac{dt}{t\ln t}=\ln\ln t\to\infty$) ; $\sum_{n\ge2}\frac1{n\ln^2n}$ converge ($\int\frac{dt}{t\ln^2t}=-\frac1{\ln t}$ converge).</div>

""" + th("s3", "3. Séries alternées et absolument convergentes") + r"""
<div class="th"><b>Théorème 6 (convergence absolue).</b> Si $\sum|u_n|$ converge, alors $\sum u_n$ converge et $\left|\sum u_n\right|\le\sum|u_n|$.</div>
""" + pf(r"""<p>(1) Posons $u_n^+=\max(u_n,0)$ et $u_n^-=\max(-u_n,0)$ ; $0\le u_n^\pm\le|u_n|$, donc $\sum u_n^\pm$ convergent par comparaison. (2) $u_n=u_n^+-u_n^-$ : différence de deux séries convergentes. (3) Inégalité : passer à la limite dans $|\sum_{n\le N}u_n|\le\sum_{n\le N}|u_n|$. ∎</p>""") + r"""
<div class="th"><b>Théorème 7 (séries alternées, CSSA).</b> Si $(a_n)$ est positive, décroissante, de limite nulle, alors $\sum(-1)^na_n$ converge, sa somme $S$ est comprise entre deux sommes partielles consécutives, et le reste vérifie $|R_N|\le a_{N+1}$, avec le signe de $(-1)^{N+1}$.</div>
""" + pf(r"""<p>(1) <b>Suites adjacentes.</b> Posons $S_N=\sum_{n\le N}(-1)^na_n$. Alors $S_{2N+2}-S_{2N}=-a_{2N+1}+a_{2N+2}\le0$ : $(S_{2N})$ décroît ; $S_{2N+3}-S_{2N+1}=a_{2N+2}-a_{2N+3}\ge0$ : $(S_{2N+1})$ croît ; et $S_{2N+1}-S_{2N}=-a_{2N+1}\to0$.</p><p>(2) Les deux suites sont adjacentes : elles convergent vers une même limite $S$, et $S_{2N+1}\le S\le S_{2N}$. Donc $(S_N)$ converge.</p><p>(3) $S$ est encadrée par $S_N$ et $S_{N+1}$, d'où $|S-S_N|\le|S_{N+1}-S_N|=a_{N+1}$. ∎</p>""") + r"""
<div class="exm"><b>Exemple 4.</b> $\sum_{n\ge1}\frac{(-1)^{n-1}}n=\ln2\approx0{,}693$ converge (CSSA), mais pas absolument : convergence <em>conditionnelle</em>. $\sum_{n\ge0}\frac{(-1)^n}{n!}=e^{-1}$ ; par CSSA, $S_4=1-1+\frac12-\frac16+\frac1{24}=\frac38=0{,}375$ approche $e^{-1}=0{,}3679$ à moins de $\frac1{120}$ ✓ ($0{,}0071<0{,}0083$).</div>
<div class="exm"><b>Exemple 5 (l'équivalent trompe sur les alternées).</b> $u_n=\frac{(-1)^n}{\sqrt n}$ et $v_n=\frac{(-1)^n}{\sqrt n}+\frac1n$ sont équivalentes mais $\sum u_n$ converge (CSSA) et $\sum v_n$ diverge ($\sum\frac1n$ diverge et $\sum u_n$ converge).</div>
""" + piege([
 (r"$u_n\to0\Rightarrow\sum u_n$ converge", r"Faux : $\sum\frac1n$ diverge. Seule la réciproque est vraie."),
 (r"$u_n\sim v_n\Rightarrow\sum u_n$ et $\sum v_n$ de même nature", r"Seulement si les termes sont de <b>signe constant</b> (exemple 5)."),
 (r"D'Alembert avec $\ell=1$ donne la convergence", r"Il ne conclut pas : $\frac1n$ et $\frac1{n^2}$ ont $\ell=1$."),
 (r"CSSA avec seulement $a_n\to0$", r"Il faut aussi $a_n$ <b>décroissante</b> (au moins à partir d'un rang) ; sinon la série peut diverger."),
 (r"Une série convergente est absolument convergente", r"Faux : $\sum\frac{(-1)^n}n$ est seulement semi-convergente."),
 (r"On peut réordonner les termes d'une série convergente", r"Vrai seulement pour les séries absolument convergentes (Riemann)."),
 (r"$\sum(u_n+v_n)$ converge $\Rightarrow\sum u_n$ et $\sum v_n$ convergent", r"Faux : $u_n=\frac1n,\ v_n=-\frac1n$."),
 (r"Comparaison série-intégrale sans monotonie", r"La décroissance de $f$ est indispensable pour encadrer $f(n)$."),
]) + savoir([
 r"Géométrique, Riemann ; condition nécessaire $u_n\to0$.",
 r"Comparaison (positifs) : inégalité, $O$, équivalent ; d'Alembert (avec preuve).",
 r"Comparaison série-intégrale (encadrement et conséquence sur $H_N$).",
 r"CSSA avec majoration du reste ; convergence absolue $\Rightarrow$ convergence.",
 r"Savoir repérer que l'équivalence n'est pas fiable pour les séries de signe variable.",
]) + r"""<p class="pc-meta">Sources d'inspiration : programme officiel de deuxième année (PC). Rédaction, preuves et exemples propres à GiroMaths ; chaque exemple chiffré est recalculé avant publication.</p>
"""
METH = [
 M(1, "Repérer la divergence grossière", [r"Calculer $\lim u_n$.", r"Si elle est non nulle ou n'existe pas : divergence.", r"Sinon le critère est insuffisant : il faut un autre test."], r"$u_n=\frac n{n+1}\to1$ : $\sum u_n$ diverge."),
 M(2, "Comparer à une série de référence (termes positifs)", [r"Trouver un équivalent $u_n\sim\frac{c}{n^\alpha}$ ou $c\,q^n$.", r"Conclure par la nature de la référence.", r"Sinon encadrer $0\le u_n\le v_n$."], r"$\frac{n+1}{n^3+2}\sim\frac1{n^2}$ : converge."),
 M(3, "Utiliser un développement asymptotique (termes de signe non constant)", [r"Développer $u_n=a_n+b_n$ avec $a_n$ alternée (CSSA) ou de terme général connu.", r"Le reste doit être absolument sommable ($O(n^{-\alpha})$, $\alpha>1$).", r"Conclure série par série."], r"$\ln\!\left(1+\frac{(-1)^n}{\sqrt n}\right)=\frac{(-1)^n}{\sqrt n}-\frac1{2n}+O(n^{-3/2})$ : diverge."),
 M(4, "Appliquer d'Alembert ou Cauchy", [r"Calculer $\frac{u_{n+1}}{u_n}$ (factorielles, puissances).", r"$\ell<1$ : converge ; $\ell>1$ : diverge.", r"$\ell=1$ : changer de critère."], r"$u_n=\frac{n!}{n^n}$ : $\frac{u_{n+1}}{u_n}=\left(\frac n{n+1}\right)^n\to\frac1e<1$ : converge."),
 M(5, "Étudier une série alternée", [r"Écrire $u_n=(-1)^na_n$ avec $a_n>0$.", r"Vérifier $a_n\downarrow0$ (dérivée, quotient).", r"Conclure par CSSA ; tester aussi la convergence absolue."], r"$\frac{(-1)^n}{\ln n}$ : CSSA, mais $\sum\frac1{\ln n}$ diverge (semi-convergente)."),
 M(6, "Comparaison série-intégrale", [r"Écrire $u_n=f(n)$ avec $f$ décroissante positive.", r"Encadrer $\int_n^{n+1}f\le u_n\le\int_{n-1}^nf$.", r"Conclure sur la nature ou sur un équivalent des sommes."], r"$H_N\sim\ln N$ ; $\sum\frac1{n\ln^2n}$ converge."),
 M(7, "Calculer la somme d'une série", [r"Télescopage (décomposition en éléments simples).", r"Séries géométrique ou exponentielle dérivées.", r"Ou une intégrale / série entière connue."], r"$\sum_{n\ge1}\frac1{n(n+1)}=1$ ; $\sum_{n\ge1}\frac{n}{2^n}=2$."),
 M(8, "Majorer un reste", [r"Série alternée : $|R_N|\le a_{N+1}$.", r"Termes positifs : encadrer par une intégrale ou une géométrique."], r"$e^{-1}\approx S_4=\frac38$ à $\frac1{120}$ près."),
 M(9, "Étudier une série dépendant d'un paramètre", [r"Discuter selon les valeurs du paramètre.", r"Traiter à part les cas limites ($\alpha=1$, $q=\pm1$).", r"Utiliser Riemann/Bertrand."], r"$\sum\frac1{n^a\ln^bn}$ : converge $\iff a>1$ ou ($a=1$ et $b>1$)."),
 M(10, r"Passer de $u_n$ à $\sum u_n$ par sommation de relations de comparaison", [r"Si $u_n\sim v_n$ positifs et $\sum v_n$ diverge, alors $\sum_{k\le n}u_k\sim\sum_{k\le n}v_k$.", r"Si $\sum v_n$ converge, $\sum_{k>n}u_k\sim\sum_{k>n}v_k$ (restes)."], r"$u_n=\frac1n$ : $S_n\sim\ln n$ ; $u_n=\frac1{n^2}$ : $R_n\sim\frac1n$."),
]
CHOIX = r"""<table class="cr-pieges"><thead><tr><th>Forme de $u_n$</th><th>Méthode</th></tr></thead><tbody>
<tr><td>Ne tend pas vers $0$</td><td>Méthode 1</td></tr>
<tr><td>Positifs, équivalent simple</td><td>Méthode 2</td></tr>
<tr><td>Factorielles, puissances</td><td>Méthode 4</td></tr>
<tr><td>Signe alterné</td><td>Méthodes 5 et 3</td></tr>
<tr><td>Fonction monotone de $n$</td><td>Méthode 6</td></tr>
<tr><td>Calcul d'une somme ou d'un reste</td><td>Méthodes 7, 8 et 10</td></tr>
</tbody></table>
"""
EXOS = [
 E(1, "Télescopage", r"Calculer $\sum_{n\ge1}\frac1{n(n+2)}$.", r"$\frac1{n(n+2)}=\frac12\left(\frac1n-\frac1{n+2}\right)$, donc $S_N=\frac12\left(1+\frac12-\frac1{N+1}-\frac1{N+2}\right)\to\frac34$ ✓."),
 E(2, "D'Alembert", r"Étudier la série $\sum\frac{n!}{n^n}$.", r"$\frac{u_{n+1}}{u_n}=\frac{(n+1)!\,n^n}{(n+1)^{n+1}n!}=\left(\frac n{n+1}\right)^n=\left(1+\frac1n\right)^{-n}\to\frac1e<1$ : converge ✓."),
 E(3, "Alternée", r"Montrer que $\sum\frac{(-1)^n}{\sqrt n}$ converge, mais pas absolument.", r"$\frac1{\sqrt n}\downarrow0$ : CSSA. $\sum\frac1{\sqrt n}$ diverge (Riemann $\alpha=\frac12$) ✓."),
 E(4, "★★★ Équivalent piégeux", r"Étudier $\sum\ln\!\left(1+\frac{(-1)^n}{\sqrt n}\right)$, $n\ge2$.", r"$\ln(1+x)=x-\frac{x^2}2+O(x^3)$ avec $x=\frac{(-1)^n}{\sqrt n}$ : $u_n=\frac{(-1)^n}{\sqrt n}-\frac1{2n}+O(n^{-3/2})$. Le premier terme est le terme général d'une série convergente (CSSA), le troisième est absolument sommable, mais $\sum\frac1{2n}$ diverge : la série $\sum u_n$ diverge (vers $-\infty$) ✓. Les $u_n$ sont équivalents à $\frac{(-1)^n}{\sqrt n}$, dont la série converge : l'équivalent ne donne pas la nature."),
 E(5, "★★★ Bertrand", r"Étudier $\sum_{n\ge2}\frac1{n(\ln n)^\beta}$ selon $\beta>0$.", r"$f(t)=\frac1{t(\ln t)^\beta}$ est continue décroissante ; $\int_2^X f=\left[\frac{(\ln t)^{1-\beta}}{1-\beta}\right]_2^X$ pour $\beta\ne1$, qui converge si et seulement si $\beta>1$ ; pour $\beta=1$ : $\ln\ln X\to\infty$. Donc la série converge $\iff\beta>1$ ✓."),
 E(6, "★★★ Sommes et restes", r"Montrer que $H_N=\sum_{n=1}^N\frac1n=\ln N+\gamma+o(1)$ (existence de $\gamma$).", r"Posons $w_n=H_n-\ln n$. Alors $w_n-w_{n-1}=\frac1n-\ln\frac n{n-1}=\frac1n+\ln\left(1-\frac1n\right)=-\frac1{2n^2}+O(n^{-3})$, terme général d'une série absolument convergente. Donc $(w_n)$ converge vers une limite $\gamma\approx0{,}5772$ ✓."),
 E(7, "Convergence absolue", r"Montrer que $\sum\frac{\sin n}{n^2}$ converge.", r"$\left|\frac{\sin n}{n^2}\right|\le\frac1{n^2}$, terme général d'une série de Riemann convergente : convergence absolue, donc convergence ✓."),
]
def verifier():
    import sympy as sp, mpmath as mp
    n = sp.symbols('n', positive=True, integer=True)
    assert sp.summation(1/(n*(n+2)), (n, 1, sp.oo)) == sp.Rational(3, 4)
    assert sp.summation(n/2**n, (n, 1, sp.oo)) == 2
    assert sp.summation(1/(n*(n+1)), (n, 1, sp.oo)) == 1
    assert abs(float(sum(sp.Rational((-1)**k, sp.factorial(k)) for k in range(5))) - 0.375) < 1e-12
    assert abs(0.375 - float(sp.exp(-1))) < 1/120
    assert mp.nsum(lambda k: 1/k**2, [1, mp.inf]) - mp.pi**2/6 < 1e-9
    assert abs(float(sp.limit((n/(n+1))**n, n, sp.oo)) - float(sp.exp(-1))) < 1e-12
    hn = sum(1/mp.mpf(k) for k in range(1, 100001)); assert abs(hn - mp.log(100000) - 0.5772156649) < 1e-5
