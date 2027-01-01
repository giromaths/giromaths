from helpers import *
ID, TITRE, GLY = "vad", "Probabilités et variables aléatoires discrètes", "E(X)"
RESUME = "Espaces probabilisés, variables aléatoires discrètes, espérance et variance, lois usuelles (Bernoulli, binomiale, géométrique, Poisson), fonctions génératrices, inégalités de Markov et Bienaymé-Tchebychev. Preuves, méthodes, pièges, exercices niveau grandes prépas."
COURS = r"""<div class="cr-intro"><b>Synthèse.</b> Une probabilité est $\sigma$-additive ; continuité croissante/décroissante. $X$ discrète à valeurs dans $\mathbb N$ : loi $(p_n)$, $E(X)=\sum np_n$ (si la série converge), $V(X)=E(X^2)-E(X)^2$. Transfert : $E(\varphi(X))=\sum\varphi(x)P(X=x)$. Lois : $\mathcal B(p)$, $\mathcal B(n,p)$ ($E=np$, $V=np(1-p)$), géométrique $\mathcal G(p)$ ($E=\frac1p$, $V=\frac{1-p}{p^2}$), Poisson $\mathcal P(\lambda)$ ($E=V=\lambda$). Fonction génératrice $G_X(t)=E(t^X)$ : $E(X)=G_X'(1)$, $G_{X+Y}=G_XG_Y$ si indépendantes. Markov : $P(X\ge a)\le\frac{E(X)}a$ ; Bienaymé-Tchebychev : $P(|X-E(X)|\ge\varepsilon)\le\frac{V(X)}{\varepsilon^2}$.
<br><b>Niveau.</b> <span class="pc-st">★</span> programme ; <span class="pc-st">★★★</span> concours.</div>
""" + th("v1", "1. Espaces probabilisés") + r"""
<div class="df"><b>Définition 1.</b> Un <em>espace probabilisé</em> est $(\Omega,\mathcal A,P)$ : $\mathcal A$ est une tribu de parties de $\Omega$ (contient $\Omega$, stable par complémentaire et réunion dénombrable) et $P:\mathcal A\to[0,1]$ vérifie $P(\Omega)=1$ et $\sigma$-additivité : $P\left(\bigsqcup A_n\right)=\sum P(A_n)$ pour des événements deux à deux disjoints.</div>
<div class="th"><b>Proposition 2 (continuité monotone).</b> Si $(A_n)$ est croissante, $P(\bigcup A_n)=\lim P(A_n)$ ; si $(A_n)$ est décroissante, $P(\bigcap A_n)=\lim P(A_n)$. Sous-additivité : $P(\bigcup A_n)\le\sum P(A_n)$. Formule des probabilités totales et de Bayes pour un système complet dénombrable.</div>
""" + pf(r"""<p>(1) Croissante : $B_0=A_0$, $B_n=A_n\setminus A_{n-1}$ sont deux à deux disjoints, $\bigsqcup B_n=\bigcup A_n$ et $A_N=\bigsqcup_{n\le N}B_n$. Par $\sigma$-additivité, $P(\bigcup A_n)=\sum P(B_n)=\lim\sum_{n\le N}P(B_n)=\lim P(A_N)$.</p><p>(2) Décroissante : passer aux complémentaires. (3) Sous-additivité : les $B_n=A_n\setminus\bigcup_{k<n}A_k$ sont disjoints et $P(B_n)\le P(A_n)$. ∎</p>""") + r"""
<div class="exm"><b>Exemple 1.</b> On lance un dé équilibré indéfiniment. $A_n$ = « pas de 6 lors des $n$ premiers lancers » ($P=(\frac56)^n\to0$, suite décroissante) : $P(\text{jamais de }6)=\lim(\tfrac56)^n=0$. Donc un 6 finit presque sûrement par apparaître.</div>

""" + th("v2", "2. Variables aléatoires discrètes, espérance, variance") + r"""
<div class="df"><b>Définition 3.</b> $X:\Omega\to E$ est une <em>variable aléatoire discrète</em> si $X(\Omega)$ est au plus dénombrable et si chaque $\{X=x\}$ est un événement. Sa loi est $(P(X=x))_x$, de somme $1$. $X$ à valeurs réelles est d'<em>espérance finie</em> si $\sum|x|P(X=x)<\infty$ ; alors $E(X)=\sum xP(X=x)$. $V(X)=E((X-E(X))^2)=E(X^2)-E(X)^2$ si $E(X^2)<\infty$ ; $\sigma=\sqrt V$.</div>
<div class="th"><b>Théorème 4 (propriétés).</b> (i) Linéarité de $E$ ; croissance. (ii) Transfert. (iii) $V(aX+b)=a^2V(X)$. (iv) Si $X,Y$ sont indépendantes, $V(X+Y)=V(X)+V(Y)$ et $E(XY)=E(X)E(Y)$. (v) Pour $X$ à valeurs dans $\mathbb N$, $E(X)=\sum_{n\ge1}P(X\ge n)$.</div>
""" + pf(r"""<p>(iii) $V(aX+b)=E((aX+b-aE(X)-b)^2)=a^2V(X)$. (iv) $E(XY)=\sum_{x,y}xyP(X=x)P(Y=y)=E(X)E(Y)$ (sommabilité : $\sum|x|P\sum|y|P<\infty$), puis $V(X+Y)=V(X)+V(Y)+2(E(XY)-E(X)E(Y))$. (v) $\sum_{n\ge1}P(X\ge n)=\sum_{n\ge1}\sum_{k\ge n}P(X=k)=\sum_kkP(X=k)$ (termes positifs, permutation permise). ∎</p>""") + r"""
<div class="th"><b>Théorème 5 (inégalités).</b> Markov : si $X\ge0$, $a>0$, $P(X\ge a)\le\frac{E(X)}a$. Bienaymé-Tchebychev : si $E(X^2)<\infty$, $P(|X-E(X)|\ge\varepsilon)\le\frac{V(X)}{\varepsilon^2}$. Loi faible des grands nombres : si $X_i$ sont indépendantes de même loi, $S_n=\sum_{i\le n}X_i$, alors $P\left(\left|\frac{S_n}n-m\right|\ge\varepsilon\right)\le\frac{\sigma^2}{n\varepsilon^2}\to0$.</div>
""" + pf(r"""<p>Markov : $X\ge a\mathbf 1_{\{X\ge a\}}$, donc $E(X)\ge aP(X\ge a)$. Tchebychev : appliquer Markov à $(X-E(X))^2$ avec le seuil $\varepsilon^2$. Loi faible : $E(S_n/n)=m$ et $V(S_n/n)=\frac{n\sigma^2}{n^2}=\frac{\sigma^2}n$ par indépendance, puis Tchebychev. ∎</p>""") + r"""
<div class="exm"><b>Exemple 2.</b> On lance $3600$ fois une pièce équilibrée : $E(S)=1800$, $V(S)=900$. Tchebychev : $P(|S-1800|\ge100)\le\frac{900}{10000}=0{,}09$.</div>

""" + th("v3", "3. Lois usuelles et fonctions génératrices") + r"""
<div class="th"><b>Proposition 6.</b> (i) $X\sim\mathcal B(n,p)$ : $P(X=k)=\binom nkp^k(1-p)^{n-k}$, $E=np$, $V=np(1-p)$. (ii) $X\sim\mathcal G(p)$ (rang du premier succès) : $P(X=k)=(1-p)^{k-1}p$, $E=\frac1p$, $V=\frac{1-p}{p^2}$ ; <em>sans mémoire</em> : $P(X>m+n\mid X>m)=P(X>n)$. (iii) $X\sim\mathcal P(\lambda)$ : $P(X=k)=e^{-\lambda}\frac{\lambda^k}{k!}$, $E=V=\lambda$. (iv) Approximation : si $X_n\sim\mathcal B(n,\frac\lambda n)$, $P(X_n=k)\to e^{-\lambda}\frac{\lambda^k}{k!}$.</div>
""" + pf(r"""<p>(ii) $P(X>n)=(1-p)^n$ donc $P(X>m+n\mid X>m)=\frac{(1-p)^{m+n}}{(1-p)^m}=(1-p)^n$. Espérance : $E(X)=\sum_{n\ge1}P(X\ge n)=\sum_{n\ge1}(1-p)^{n-1}=\frac1p$. Variance : $E(X(X-1))=\sum k(k-1)(1-p)^{k-1}p=p(1-p)\cdot\frac{2}{p^3}=\frac{2(1-p)}{p^2}$ (dérivée seconde de $\sum x^k$), donc $V=E(X(X-1))+E(X)-E(X)^2=\frac{2(1-p)}{p^2}+\frac1p-\frac1{p^2}=\frac{1-p}{p^2}$.</p><p>(iii) $E(X)=\sum_kke^{-\lambda}\frac{\lambda^k}{k!}=\lambda e^{-\lambda}\sum_{k\ge1}\frac{\lambda^{k-1}}{(k-1)!}=\lambda$ ; $E(X(X-1))=\lambda^2$, $V=\lambda^2+\lambda-\lambda^2=\lambda$.</p><p>(iv) $\binom nk\left(\frac\lambda n\right)^k\left(1-\frac\lambda n\right)^{n-k}=\frac{n(n-1)\cdots(n-k+1)}{n^k}\frac{\lambda^k}{k!}\left(1-\frac\lambda n\right)^n\left(1-\frac\lambda n\right)^{-k}\to\frac{\lambda^k}{k!}e^{-\lambda}$. ∎</p>""") + r"""
<div class="df"><b>Définition 7.</b> Pour $X$ à valeurs dans $\mathbb N$, $G_X(t)=E(t^X)=\sum P(X=n)t^n$, série entière de rayon $\ge1$, définie au moins sur $[-1,1]$.</div>
<div class="th"><b>Théorème 8.</b> $G_X$ caractérise la loi de $X$ ; si $E(X)<\infty$, $E(X)=G_X'(1)$ ; si $E(X^2)<\infty$, $V(X)=G_X''(1)+G_X'(1)-G_X'(1)^2$ ; si $X,Y$ sont indépendantes, $G_{X+Y}=G_XG_Y$.</div>
""" + pf(r"""<p>(1) Les coefficients d'une série entière sont déterminés par sa somme (unicité) : $P(X=n)=\frac{G_X^{(n)}(0)}{n!}$. (2) Dérivation terme à terme : $G'(1)=\sum nP(X=n)$, $G''(1)=\sum n(n-1)P(X=n)=E(X^2)-E(X)$. (3) $t^{X+Y}=t^Xt^Y$ et $E(t^Xt^Y)=E(t^X)E(t^Y)$ par indépendance. ∎</p>""") + r"""
<div class="exm"><b>Exemple 3.</b> $\mathcal P(\lambda)$ : $G(t)=e^{\lambda(t-1)}$, $G'(1)=\lambda$, $G''(1)=\lambda^2$. Si $X\sim\mathcal P(\lambda)$, $Y\sim\mathcal P(\mu)$ indépendantes, $G_{X+Y}=e^{(\lambda+\mu)(t-1)}$ : $X+Y\sim\mathcal P(\lambda+\mu)$.</div>
<div class="exm"><b>Exemple 4 (collectionneur).</b> Un dé équilibré : le nombre de lancers pour voir chaque face est $T=T_1+\dots+T_6$ avec $T_k\sim\mathcal G\left(\frac{7-k}6\right)$ (attente d'une nouvelle face quand $k-1$ sont déjà vues), donc $E(T)=6\left(1+\frac12+\frac13+\frac14+\frac15+\frac16\right)=\frac{147}{10}=14{,}7$.</div>
""" + piege([
 (r"$E(XY)=E(X)E(Y)$ toujours", r"Seulement si indépendantes (ou non corrélées)."),
 (r"$V(X+Y)=V(X)+V(Y)$ toujours", r"Il faut $\mathrm{Cov}(X,Y)=0$ ; en général $V(X+Y)=V(X)+V(Y)+2\mathrm{Cov}(X,Y)$."),
 (r"Toute variable discrète a une espérance", r"Non : $P(X=n)=\frac{6}{\pi^2n^2}$ n'a pas d'espérance finie (série harmonique)."),
 (r"$P(A\cup B)=P(A)+P(B)$", r"Seulement si $A\cap B=\varnothing$ ; sinon $-P(A\cap B)$."),
 (r"Indépendantes deux à deux $\Rightarrow$ mutuellement indépendantes", r"Faux ; il faut le produit pour toute sous-famille."),
 (r"Loi géométrique : compter les échecs ou les essais sans préciser", r"$\mathcal G(p)$ compte le <b>rang du premier succès</b>, valeurs dans $\mathbb N^*$, $E=\frac1p$."),
 (r"Markov pour une variable de signe quelconque", r"Il faut $X\ge0$."),
 (r"$G_X'(1)$ pour une série de rayon $1$ sans justification", r"L'existence de $G_X'(1)$ équivaut à $E(X)<\infty$ (à justifier)."),
]) + savoir([
 r"Continuité monotone, sous-additivité, probabilités totales.",
 r"Espérance, variance, transfert, linéarité ; cas indépendant.",
 r"Markov, Bienaymé-Tchebychev, loi faible des grands nombres.",
 r"Lois usuelles : espérance et variance (au moins géométrique et Poisson avec preuve).",
 r"Fonction génératrice : $E$, $V$, somme de variables indépendantes.",
]) + r"""<p class="pc-meta">Sources d'inspiration : programme officiel de deuxième année (PC). Rédaction, preuves et exemples propres à GiroMaths ; chaque exemple chiffré est recalculé avant publication.</p>
"""
METH = [
 M(1, "Modéliser une expérience", [r"Définir $\Omega$ et les événements.", r"Décrire l'indépendance des essais.", r"Identifier la loi (binomiale, géométrique, Poisson)."], r"Rang du premier 6 : $\mathcal G(\frac16)$."),
 M(2, "Utiliser la continuité monotone", [r"Écrire l'événement comme union croissante ou intersection décroissante.", r"Passer à la limite."], r"$P(\text{jamais de }6)=\lim(\frac56)^n=0$."),
 M(3, "Calculer une espérance par la formule des queues", [r"Vérifier les valeurs dans $\mathbb N$.", r"$E(X)=\sum_{n\ge1}P(X\ge n)$.", r"Sommer (géométrique)."], r"$\mathcal G(p)$ : $E=\frac1p$."),
 M(4, "Calculer une variance", [r"$V=E(X^2)-E(X)^2$ ou via $E(X(X-1))$.", r"Indépendance : additivité."], r"Poisson : $E(X(X-1))=\lambda^2$, $V=\lambda$."),
 M(5, "Fonction génératrice", [r"$G_X(t)=\sum P(X=n)t^n$.", r"Dériver en $1$ pour $E$ et $V$.", r"Produit pour une somme indépendante."], r"$X+Y\sim\mathcal P(\lambda+\mu)$."),
 M(6, "Loi d'une somme de variables indépendantes", [r"Produit de convolution, ou produit des $G$.", r"Reconnaître une loi connue."], r"Binomiales de même $p$ : $\mathcal B(n,p)+\mathcal B(m,p)=\mathcal B(n+m,p)$."),
 M(7, "Inégalité de Markov / Tchebychev", [r"Identifier $E(X)$ et $V(X)$.", r"Choisir le seuil.", r"Conclure par la majoration."], r"$P(|S-1800|\ge100)\le0{,}09$."),
 M(8, "Loi conditionnelle, sans mémoire", [r"$P(X>m+n\mid X>m)=P(X>n)$ pour une géométrique.", r"Utiliser pour calculer des espérances conditionnelles."], r"Attente restante indépendante du passé."),
 M(9, "Approximation de Poisson", [r"$n$ grand, $p$ petit, $np\to\lambda$.", r"Remplacer $\mathcal B(n,p)$ par $\mathcal P(np)$."], r"$\mathcal B(1000,0{,}002)\approx\mathcal P(2)$."),
 M(10, "Décomposer en indicatrices", [r"Écrire $X=\sum\mathbf 1_{A_i}$.", r"Linéarité de $E$ (sans indépendance).", r"Variance : covariances des indicatrices."], r"Nombre de points fixes d'une permutation : $E=1$."),
]
CHOIX = r"""<table class="cr-pieges"><thead><tr><th>Situation</th><th>Méthode</th></tr></thead><tbody>
<tr><td>Modélisation, limites d'événements</td><td>Méthodes 1 et 2</td></tr>
<tr><td>Espérance, variance</td><td>Méthodes 3, 4, 10</td></tr>
<tr><td>Somme de variables indépendantes</td><td>Méthodes 5 et 6</td></tr>
<tr><td>Majoration d'une probabilité</td><td>Méthode 7</td></tr>
<tr><td>Loi géométrique, Poisson</td><td>Méthodes 8 et 9</td></tr>
</tbody></table>
"""
EXOS = [
 E(1, "Binomiale", r"$X\sim\mathcal B(10,0{,}3)$. Calculer $E(X)$, $V(X)$ et $P(X=3)$.", r"$E=3$, $V=10\cdot0{,}3\cdot0{,}7=2{,}1$, $P(X=3)=\binom{10}3(0{,}3)^3(0{,}7)^7=120\times0{,}027\times0{,}0823543\approx0{,}2668$ ✓."),
 E(2, "Géométrique", r"Un dé équilibré. Rang $X$ du premier $6$. Calculer $E(X)$, $V(X)$ et $P(X\ge4)$.", r"$X\sim\mathcal G(\frac16)$ : $E=6$, $V=\frac{5/6}{1/36}=30$, $P(X\ge4)=(\frac56)^3=\frac{125}{216}\approx0{,}5787$ ✓."),
 E(3, "Poisson", r"$X\sim\mathcal P(2)$. Calculer $P(X=0)$, $P(X\ge1)$ et $E(X^2)$.", r"$P(X=0)=e^{-2}\approx0{,}1353$, $P(X\ge1)=1-e^{-2}\approx0{,}8647$, $E(X^2)=V+E^2=2+4=6$ ✓."),
 E(4, "★★★ Somme de Poisson", r"Montrer que la somme de deux variables de Poisson indépendantes est de loi de Poisson.", r"$G_X(t)G_Y(t)=e^{\lambda(t-1)}e^{\mu(t-1)}=e^{(\lambda+\mu)(t-1)}=G_{\mathcal P(\lambda+\mu)}(t)$ ; la fonction génératrice caractérise la loi ✓."),
 E(5, "★★★ Collectionneur de coupons", r"Calculer le nombre moyen de lancers d'un dé pour obtenir les $6$ faces.", r"$T=\sum_{k=1}^6T_k$ avec $T_k\sim\mathcal G\left(\frac{7-k}6\right)$, $E(T_k)=\frac6{7-k}$ : $E(T)=6\left(\frac11+\frac12+\dots+\frac16\right)=6\cdot\frac{49}{20}=\frac{147}{10}=14{,}7$ ✓."),
 E(6, "★★★ Tchebychev", r"On lance $3600$ fois une pièce équilibrée. Majorer $P(|S-1800|\ge100)$.", r"$V(S)=3600\cdot\frac14=900$, donc $P\le\frac{900}{100^2}=0{,}09$ ✓ (en pratique, $\approx0{,}0009$)."),
 E(7, "★★★ Points fixes", r"Soit $X$ le nombre de points fixes d'une permutation aléatoire uniforme de $\{1,\dots,n\}$. Calculer $E(X)$.", r"$X=\sum_{i=1}^n\mathbf 1_{\{\sigma(i)=i\}}$ avec $P(\sigma(i)=i)=\frac1n$ : $E(X)=n\cdot\frac1n=1$ (linéarité, sans indépendance) ✓."),
]
def verifier():
    import sympy as sp
    from math import comb
    assert abs(10*0.3*0.7 - 2.1) < 1e-12 and abs(comb(10, 3)*0.3**3*0.7**7 - 0.2668) < 1e-4
    assert 6*sum(sp.Rational(1, k) for k in range(1, 7)) == sp.Rational(147, 10)
    assert sp.Rational(5, 6)**3 == sp.Rational(125, 216) and abs(float(sp.Rational(125, 216)) - 0.5787) < 1e-4
    assert abs(float(sp.exp(-2)) - 0.1353) < 1e-4 and abs(float(1 - sp.exp(-2)) - 0.8647) < 1e-4
    lam, t, x = sp.symbols('lambda t x', positive=True); G = sp.exp(lam*(t - 1))
    assert sp.simplify(sp.diff(G, t, 2).subs(t, 1) + sp.diff(G, t).subs(t, 1) - sp.diff(G, t).subs(t, 1)**2 - lam) == 0
    assert sp.Rational(5, 6)/sp.Rational(1, 36) == 30
    p = sp.Rational(1, 6); q = 1 - p   # E(X(X-1)) = p q S''(q), S = 1/(1-x)
    assert p*q*sp.diff(1/(1 - x), x, 2).subs(x, q) == 2*q/p**2
    n = 3600; assert abs(sum(comb(n, k) for k in range(n + 1) if abs(k - 1800) >= 100)/2**n - 0.0009) < 1e-4
