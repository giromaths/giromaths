from helpers import *
ID, TITRE, GLY = "evn", "Espaces vectoriels normés", "‖x‖"
RESUME = "Normes, normes usuelles et équivalence, suites, ouverts et fermés, continuité, applications linéaires continues, compacts et théorème des bornes atteintes. Preuves, méthodes, pièges, exercices niveau grandes prépas."
COURS = r"""<div class="cr-intro"><b>Synthèse.</b> Une norme vérifie séparation, homogénéité, inégalité triangulaire. Sur $\mathbb R^n$ : $\|x\|_\infty\le\|x\|_2\le\|x\|_1\le n\|x\|_\infty$. En dimension finie, toutes les normes sont équivalentes (admis) : convergence, ouverts, fermés, continuité ne dépendent pas de la norme. $F$ est fermé $\iff$ toute suite de $F$ convergente a sa limite dans $F$ ; $f$ est continue $\iff$ l'image réciproque d'un ouvert est un ouvert. Une application linéaire $u$ est continue $\iff\exists C,\ \|u(x)\|\le C\|x\|$ (toujours vrai en dimension finie). Un compact est fermé borné (équivalence en dim. finie), et une fonction continue à valeurs réelles sur un compact est bornée et atteint ses bornes.
<br><b>Niveau.</b> <span class="pc-st">★</span> programme ; <span class="pc-st">★★★</span> concours.</div>
""" + th("n1", "1. Normes") + r"""
<div class="df"><b>Définition 1.</b> Une <em>norme</em> sur $E$ est une application $N:E\to\mathbb R_+$ telle que : $N(x)=0\Rightarrow x=0$ ; $N(\lambda x)=|\lambda|N(x)$ ; $N(x+y)\le N(x)+N(y)$. Distance $d(x,y)=\|x-y\|$ ; boule ouverte $B(a,r)=\{x:\|x-a\|<r\}$, boule fermée $\overline B(a,r)$. Deux normes $N_1,N_2$ sont <em>équivalentes</em> s'il existe $\alpha,\beta>0$ avec $\alpha N_1\le N_2\le\beta N_1$.</div>
<div class="th"><b>Proposition 2 (normes usuelles).</b> Sur $\mathbb R^n$ : $\|x\|_1=\sum|x_i|$, $\|x\|_2=\sqrt{\sum x_i^2}$, $\|x\|_\infty=\max|x_i|$ sont des normes et $\|x\|_\infty\le\|x\|_2\le\|x\|_1\le n\|x\|_\infty$. Sur $\mathcal C([a,b])$ : $\|f\|_\infty=\sup|f|$, $\|f\|_1=\int|f|$, $\|f\|_2=\sqrt{\int f^2}$ sont des normes.</div>
""" + pf(r"""<p>(1) <b>Encadrement.</b> $|x_j|\le\sqrt{\sum x_i^2}$ pour tout $j$, d'où $\|x\|_\infty\le\|x\|_2$. Ensuite $\|x\|_2^2=\sum x_i^2\le\big(\sum|x_i|\big)^2=\|x\|_1^2$ (développer le carré : les produits croisés sont $\ge0$). Enfin $\sum|x_i|\le n\max|x_i|$.</p><p>(2) <b>Norme $\|\cdot\|_1$ sur $\mathcal C([a,b])$.</b> Homogénéité et inégalité triangulaire viennent de $|f+g|\le|f|+|g|$ et de la croissance de l'intégrale. Séparation : si $\int_a^b|f|=0$ avec $|f|$ continue et positive, alors $|f|=0$ (une fonction continue, positive, non nulle en un point est $>0$ sur un intervalle, d'où une intégrale $>0$). ∎</p>""") + r"""
<div class="exm"><b>Exemple 1.</b> $x=(1,-2,2)$ : $\|x\|_1=5$, $\|x\|_2=3$, $\|x\|_\infty=2$, et $2\le3\le5\le6$ ✓.</div>
<div class="exm"><b>Exemple 2 (normes non équivalentes).</b> Sur $\mathcal C([0,1])$, $f_n(x)=x^n$ : $\|f_n\|_\infty=1$ mais $\|f_n\|_1=\frac1{n+1}\to0$ ; il n'existe pas $\alpha>0$ avec $\alpha\|f\|_\infty\le\|f\|_1$. Les normes $\|\cdot\|_1$ et $\|\cdot\|_\infty$ ne sont pas équivalentes en dimension infinie.</div>

""" + th("n2", "2. Suites, ouverts, fermés") + r"""
<div class="df"><b>Définition 3.</b> $x_k\to\ell$ si $\|x_k-\ell\|\to0$. $U$ est <em>ouvert</em> si $\forall a\in U,\ \exists r>0,\ B(a,r)\subset U$ ; $F$ est <em>fermé</em> si son complémentaire est ouvert. $a$ est adhérent à $A$ si toute boule centrée en $a$ rencontre $A$ ; $\overline A$ est l'ensemble des adhérents, $\mathring A$ l'intérieur.</div>
<div class="th"><b>Théorème 4 (caractérisation séquentielle).</b> $F$ est fermé $\iff$ pour toute suite $(x_k)\in F^{\mathbb N}$ convergeant vers $\ell$, $\ell\in F$. Et $a\in\overline A\iff a$ est limite d'une suite d'éléments de $A$.</div>
""" + pf(r"""<p>($\Rightarrow$) Soit $F$ fermé, $x_k\in F$, $x_k\to\ell$. Si $\ell\notin F$, l'ouvert $E\setminus F$ contient une boule $B(\ell,r)$ ; pour $k$ grand, $x_k\in B(\ell,r)$, donc $x_k\notin F$ : contradiction.</p><p>($\Leftarrow$) Si $E\setminus F$ n'est pas ouvert, il existe $a\notin F$ tel que chaque boule $B(a,1/k)$ rencontre $F$ : choisir $x_k\in F\cap B(a,1/k)$. Alors $x_k\to a$ avec $x_k\in F$, donc $a\in F$ : contradiction.</p><p>Pour l'adhérence : $a\in\overline A\iff\forall k,\ B(a,\frac1k)\cap A\ne\varnothing$, ce qui donne une suite $x_k\to a$ ; réciproquement, une suite $x_k\to a$ place des $x_k$ dans toute boule centrée en $a$. ∎</p>""") + r"""
<div class="exm"><b>Exemple 3.</b> $H=\{(x,y)\in\mathbb R^2:xy\ge1\}$ est fermé : si $(x_k,y_k)\to(x,y)$ avec $x_ky_k\ge1$, alors $xy=\lim x_ky_k\ge1$. Mais $\{xy>1\}$ est ouvert (image réciproque de $]1,+\infty[$ par une fonction continue).</div>

""" + th("n3", "3. Continuité et applications linéaires") + r"""
<div class="th"><b>Proposition 5.</b> $f:E\to F$ est continue en $a$ $\iff$ pour toute suite $x_k\to a$, $f(x_k)\to f(a)$. $f$ est continue sur $E$ $\iff$ l'image réciproque de tout ouvert (resp. fermé) est un ouvert (resp. fermé). Les applications polynomiales, le déterminant, la trace, les normes sont continues en dimension finie.</div>
<div class="th"><b>Théorème 6 (continuité d'une application linéaire).</b> Soit $u:E\to F$ linéaire. Équivalent : (i) $u$ est continue ; (ii) $u$ est continue en $0$ ; (iii) $\exists C\ge0,\ \forall x,\ \|u(x)\|\le C\|x\|$. Si $E$ est de dimension finie, $u$ est toujours continue. La plus petite constante est $\|u\|=\sup_{\|x\|\le1}\|u(x)\|$.</div>
""" + pf(r"""<p>(i)$\Rightarrow$(ii) évident. (ii)$\Rightarrow$(iii) : par continuité en $0$, il existe $r>0$ tel que $\|x\|\le r\Rightarrow\|u(x)\|\le1$. Pour $x\ne0$, $\left\|u\!\left(\frac{r}{\|x\|}x\right)\right\|\le1$ donc $\|u(x)\|\le\frac1r\|x\|$. (iii)$\Rightarrow$(i) : $\|u(x)-u(y)\|=\|u(x-y)\|\le C\|x-y\|$ : $u$ est lipschitzienne. ∎</p>""") + r"""
<div class="exm"><b>Exemple 4.</b> $\varphi(f)=\int_0^1f$ sur $(\mathcal C([0,1]),\|\cdot\|_\infty)$ : $|\varphi(f)|\le\|f\|_\infty$, donc continue de norme $\le1$ (égalité pour $f=1$ : $\|\varphi\|=1$). En revanche $D:P\mapsto P'$ sur $(\mathbb R[X],\|\cdot\|_\infty)$ (sup sur $[0,1]$) n'est pas continue : $\|X^n\|=1$ mais $\|D(X^n)\|=n$.</div>

""" + th("n4", "4. Compacts") + r"""
<div class="df"><b>Définition 7.</b> $K$ est <em>compact</em> si toute suite d'éléments de $K$ admet une sous-suite qui converge vers un élément de $K$.</div>
<div class="th"><b>Théorème 8.</b> (i) Un compact est fermé et borné. (ii) <b>En dimension finie</b>, les compacts sont exactement les fermés bornés (Bolzano-Weierstrass, admis). (iii) L'image d'un compact par une application continue est compacte ; donc une fonction continue $f:K\to\mathbb R$ est bornée et atteint ses bornes.</div>
""" + pf(r"""<p>(i) <em>Fermé</em> : une suite de $K$ convergente a toutes ses sous-suites convergentes vers sa limite, qui est donc dans $K$. <em>Borné</em> : sinon il existe $x_k\in K$ avec $\|x_k\|\ge k$ ; aucune sous-suite ne converge (une suite convergente est bornée). </p><p>(iii) Soit $(y_k)$ dans $f(K)$, $y_k=f(x_k)$. Une sous-suite $x_{\varphi(k)}\to x\in K$, et par continuité $y_{\varphi(k)}\to f(x)\in f(K)$. Pour $f$ réelle : $f(K)$ est un compact de $\mathbb R$, donc fermé borné : $\sup f(K)\in f(K)$ est un maximum. ∎</p>""") + r"""
<div class="exm"><b>Exemple 5.</b> $O_n(\mathbb R)$ est compact : fermé (image réciproque de $\{I_n\}$ par $A\mapsto A^TA$) et borné (colonnes de norme $1$, donc $|a_{ij}|\le1$). Le déterminant y atteint son maximum $1$.</div>
<div class="exm"><b>Exemple 6.</b> Sur $K=\{(x,y):x^2+y^2\le1\}$ (fermé borné de $\mathbb R^2$), $f(x,y)=x+2y$ atteint son maximum : $\sqrt5$ en $\frac{(1,2)}{\sqrt5}$ (Cauchy-Schwarz : $x+2y\le\sqrt5\sqrt{x^2+y^2}$).</div>
""" + piege([
 (r"Toutes les normes sont équivalentes", r"Seulement en dimension <b>finie</b> ; $\|\cdot\|_1$ et $\|\cdot\|_\infty$ sur $\mathcal C([0,1])$ ne le sont pas."),
 (r"Un ensemble est soit ouvert soit fermé", r"$[0,1[$ n'est ni l'un ni l'autre ; $\mathbb R$ et $\varnothing$ sont les deux."),
 (r"Une suite bornée converge", r"Il faut en extraire une sous-suite (Bolzano-Weierstrass) : $(-1)^k$."),
 (r"Fermé borné $\Rightarrow$ compact", r"Vrai en dimension finie ; faux en dimension infinie (la boule unité fermée n'est pas compacte)."),
 (r"Toute application linéaire est continue", r"En dimension finie seulement ; $P\mapsto P'$ sur $\mathbb R[X]$ normé par $\|\cdot\|_\infty$ ne l'est pas."),
 (r"La continuité dépend de la norme choisie", r"Non en dimension finie ; oui en dimension infinie."),
 (r"L'image d'un fermé par une continue est fermée", r"Faux : $x\mapsto\frac1{1+x^2}$ envoie $\mathbb R$ sur $]0,1]$. Vrai avec un compact."),
 (r"Une fonction continue sur un ouvert borné est bornée", r"Le théorème des bornes suppose un <b>compact</b> : $x\mapsto\frac1x$ sur $]0,1]$."),
]) + savoir([
 r"Axiomes d'une norme ; $\|\cdot\|_\infty\le\|\cdot\|_2\le\|\cdot\|_1\le n\|\cdot\|_\infty$ sur $\mathbb R^n$.",
 r"Caractérisation séquentielle des fermés et de l'adhérence.",
 r"Linéaire continue $\iff\|u(x)\|\le C\|x\|$.",
 r"Compacts : image continue, bornes atteintes ; fermé borné en dim. finie.",
 r"Montrer qu'un ensemble est ouvert/fermé par image réciproque.",
]) + r"""<p class="pc-meta">Sources d'inspiration : programme officiel de deuxième année (PC). Rédaction, preuves et exemples propres à GiroMaths ; chaque exemple chiffré est recalculé avant publication.</p>
"""
METH = [
 M(1, "Montrer qu'une application est une norme", [r"Séparation : $N(x)=0\Rightarrow x=0$.", r"Homogénéité $N(\lambda x)=|\lambda|N(x)$.", r"Inégalité triangulaire (propriété de $|\cdot|$, de sup, de $\int$)."], r"$N(f)=\sup_{[0,1]}|f|+|f(0)|$ est une norme sur $\mathcal C([0,1])$ (somme de deux semi-normes dont la première est une norme)."),
 M(2, "Comparer deux normes", [r"Chercher $\alpha,\beta$ avec $\alpha N_1\le N_2\le\beta N_1$.", r"En dimension finie, on sait déjà qu'elles sont équivalentes : on cherche seulement les constantes.", r"En dimension infinie, montrer la non-équivalence par une suite test."], r"$f_n=x^n$ : $\|f_n\|_\infty=1$, $\|f_n\|_1=\frac1{n+1}$."),
 M(3, "Étudier la convergence d'une suite de vecteurs", [r"Composante par composante en dimension finie.", r"Ou majorer $\|x_k-\ell\|$ par une suite de limite nulle."], r"$\left(\frac1k,(1+\frac1k)^k\right)\to(0,e)$ dans $\mathbb R^2$."),
 M(4, "Montrer qu'un ensemble est fermé ou ouvert", [r"Écrire $A=f^{-1}(I)$ avec $f$ continue : ouvert si $I$ ouvert, fermé si $I$ fermé.", r"Ou : suite de $A$ convergente, passer à la limite dans la définition de $A$.", r"Complémentaire, intersection finie d'ouverts, réunion de fermés finie."], r"$GL_n(\mathbb R)=\det^{-1}(\mathbb R^*)$ est ouvert."),
 M(5, "Montrer qu'un ensemble n'est pas fermé", [r"Construire une suite de $A$ qui converge hors de $A$."], r"$A=]0,1]$ : $\frac1k\in A$ mais $\frac1k\to0\notin A$."),
 M(6, "Montrer qu'une application linéaire est continue et calculer sa norme", [r"Majorer $\|u(x)\|\le C\|x\|$.", r"Exhiber $x_0$ (ou une suite) réalisant l'égalité pour $\|u\|=C$."], r"$\varphi(f)=\int_0^1f$ : $\|\varphi\|=1$ pour $\|\cdot\|_\infty$."),
 M(7, "Montrer qu'une application linéaire n'est pas continue", [r"Trouver $x_k$ avec $\|x_k\|=1$ et $\|u(x_k)\|\to+\infty$."], r"$P\mapsto P'$ : $x_k=X^k$ donne $\|u(x_k)\|=k$."),
 M(8, "Utiliser la compacité pour un extremum", [r"Vérifier que l'ensemble est fermé borné en dimension finie.", r"$f$ continue : le max et le min existent.", r"Localiser le point (multiplicateurs, symétrie, Cauchy-Schwarz)."], r"$x+2y$ sur le disque unité : maximum $\sqrt5$."),
 M(9, "Montrer qu'un ensemble est compact", [r"Fermé + borné en dimension finie.", r"Ou image d'un compact par une application continue."], r"$O_n(\mathbb R)$ : fermé et $|a_{ij}|\le1$."),
 M(10, "Calculer une adhérence ou un intérieur", [r"Adhérence : limites de suites de $A$.", r"Intérieur : les points où une boule est contenue dans $A$.", r"Contrôler avec les cas simples (intervalles, segments)."], r"$\overline{\mathbb Q}=\mathbb R$ ; $\overline{]0,1[}=[0,1]$, $\mathring{[0,1]}=]0,1[$."),
]
CHOIX = r"""<table class="cr-pieges"><thead><tr><th>Situation</th><th>Méthode</th></tr></thead><tbody>
<tr><td>Vérifier une norme, comparer des normes</td><td>Méthodes 1 et 2</td></tr>
<tr><td>Convergence d'une suite vectorielle</td><td>Méthode 3</td></tr>
<tr><td>Ouvert, fermé, adhérence</td><td>Méthodes 4, 5, 10</td></tr>
<tr><td>Application linéaire : continuité, norme</td><td>Méthodes 6 et 7</td></tr>
<tr><td>Extremum, compacité</td><td>Méthodes 8 et 9</td></tr>
</tbody></table>
"""
EXOS = [
 E(1, "Normes usuelles", r"Calculer $\|x\|_1,\|x\|_2,\|x\|_\infty$ pour $x=(3,-4,12)$ et vérifier l'encadrement.", r"$\|x\|_1=19$, $\|x\|_2=\sqrt{9+16+144}=13$, $\|x\|_\infty=12$, et $12\le13\le19\le36$ ✓."),
 E(2, "Un fermé", r"Montrer que $F=\{(x,y)\in\mathbb R^2:x^2+y^2\le1\}$ est fermé et que $U=\{x>0\}$ est ouvert.", r"$F=g^{-1}([0,1])$ avec $g(x,y)=x^2+y^2$ continue ; $U=p^{-1}(]0,+\infty[)$ avec $p(x,y)=x$ continue ✓."),
 E(3, "Non-équivalence", r"Montrer que $\|\cdot\|_1$ et $\|\cdot\|_\infty$ ne sont pas équivalentes sur $\mathcal C([0,1])$ mais que $\|f\|_1\le\|f\|_\infty$.", r"$\|f\|_1=\int_0^1|f|\le\int_0^1\|f\|_\infty=\|f\|_\infty$. Pas de réciproque : $f_n=x^n$ donne $\|f_n\|_\infty=1$ alors que $\|f_n\|_1=\frac1{n+1}$ ; un $\alpha>0$ tel que $\alpha\|f_n\|_\infty\le\|f_n\|_1$ donnerait $\alpha\le\frac1{n+1}\to0$ ✓."),
 E(4, "★★★ Norme d'une forme linéaire", r"Sur $(\mathcal C([0,1]),\|\cdot\|_\infty)$, soit $\varphi(f)=\int_0^1f(t)t\,dt$. Montrer que $\varphi$ est continue et calculer $\|\varphi\|$.", r"$|\varphi(f)|\le\int_0^1|f(t)|t\,dt\le\|f\|_\infty\int_0^1t\,dt=\frac12\|f\|_\infty$, donc $\|\varphi\|\le\frac12$. Avec $f=1$ : $\varphi(1)=\frac12$, $\|1\|_\infty=1$, d'où $\|\varphi\|=\frac12$ ✓."),
 E(5, r"★★★ $GL_n$ est dense", r"Montrer que $GL_n(\mathbb C)$ est dense dans $\mathcal M_n(\mathbb C)$.", r"Soit $A\in\mathcal M_n(\mathbb C)$. $A$ n'a qu'un nombre fini de valeurs propres ; pour $k$ assez grand, $\frac1k$ n'en est pas une (les valeurs propres non nulles sont en nombre fini, et $\frac1k\to0$), donc $A-\frac1kI$ est inversible. Alors $A-\frac1kI\to A$ : toute matrice est limite de matrices inversibles ✓."),
 E(6, "★★★ Compacité et distance", r"Soit $K$ compact non vide de $\mathbb R^n$ et $x\in\mathbb R^n$. Montrer qu'il existe $k\in K$ avec $\|x-k\|=d(x,K)$.", r"$f:y\mapsto\|x-y\|$ est continue (1-lipschitzienne par l'inégalité triangulaire) sur le compact $K$ : elle y atteint son minimum en un $k\in K$, et ce minimum est $d(x,K)$ ✓."),
 E(7, "Une application linéaire discontinue", r"Montrer que $D:P\mapsto P'$ n'est pas continue sur $(\mathbb R[X],\|\cdot\|_\infty)$ où $\|P\|_\infty=\sup_{[0,1]}|P|$.", r"$\|X^n\|_\infty=1$ et $D(X^n)=nX^{n-1}$ de norme $n$ : aucune constante $C$ ne vérifie $\|D(P)\|\le C\|P\|$ pour tout $P$ ✓."),
]
def verifier():
    import sympy as sp
    x, y = sp.symbols('x y')
    assert sp.integrate(x**7, (x, 0, 1)) == sp.Rational(1, 8)
    v = [3, -4, 12]; assert (sum(map(abs, v)), sp.sqrt(sum(a*a for a in v)), max(map(abs, v))) == (19, 13, 12)
    assert sp.integrate(x, (x, 0, 1)) == sp.Rational(1, 2)
    assert abs(float(sp.integrate(1/(1+x), (x, 0, 1))) - 0.693147) < 1e-5
    assert sp.sqrt(1+4) == sp.sqrt(5)
