from helpers import *
ID, TITRE, GLY = "edl", "Systèmes différentiels linéaires", "X′"
RESUME = "Exponentielle de matrice, systèmes différentiels linéaires à coefficients constants, variation des constantes, équations scalaires d'ordre 2, wronskien. Preuves, méthodes, pièges, exercices niveau grandes prépas."
COURS = r"""<div class="cr-intro"><b>Synthèse.</b> $e^A=\sum\frac{A^k}{k!}$ converge pour toute matrice ; $t\mapsto e^{tA}$ est dérivable de dérivée $Ae^{tA}$ ; $e^{A+B}=e^Ae^B$ si $AB=BA$ ; $e^{PDP^{-1}}=Pe^DP^{-1}$. Le problème de Cauchy $X'=AX$, $X(t_0)=X_0$ a pour unique solution $X(t)=e^{(t-t_0)A}X_0$ ; l'ensemble des solutions est un espace de dimension $n$. Avec second membre : $X(t)=e^{tA}\left(X_0+\int_0^te^{-sA}B(s)ds\right)$. Équation scalaire $y''+py'+qy=r$ : système $2\times2$ ; wronskien $W'=-pW$.
<br><b>Niveau.</b> <span class="pc-st">★</span> programme ; <span class="pc-st">★★★</span> concours.</div>
""" + th("d1", "1. Exponentielle d'une matrice") + r"""
<div class="df"><b>Définition 1.</b> Pour $A\in\mathcal M_n(\mathbb K)$, $e^A=\sum_{k=0}^{+\infty}\frac{A^k}{k!}$ (série absolument convergente dans $\mathcal M_n(\mathbb K)$ pour une norme sous-multiplicative $\|AB\|\le\|A\|\|B\|$, car $\sum\frac{\|A\|^k}{k!}=e^{\|A\|}$).</div>
<div class="th"><b>Proposition 2.</b> (i) $e^0=I$ ; $e^{P^{-1}AP}=P^{-1}e^AP$ ; $e^{\mathrm{diag}(\lambda_i)}=\mathrm{diag}(e^{\lambda_i})$. (ii) Si $AB=BA$ alors $e^{A+B}=e^Ae^B$ ; en particulier $e^A$ est inversible d'inverse $e^{-A}$. (iii) $t\mapsto e^{tA}$ est de classe $\mathcal C^\infty$ et $\frac d{dt}e^{tA}=Ae^{tA}=e^{tA}A$. (iv) $\det e^A=e^{\mathrm{tr}A}$.</div>
""" + pf(r"""<p>(i) Les puissances de $P^{-1}AP$ sont $P^{-1}A^kP$, et $M\mapsto P^{-1}MP$ est linéaire continue : on passe à la somme. Pour $D$ diagonale, $D^k=\mathrm{diag}(\lambda_i^k)$.</p><p>(ii) Produit de Cauchy de deux séries absolument convergentes (valable ici car $A,B$ commutent et le binôme de Newton s'applique) : $e^Ae^B=\sum_n\sum_{k+l=n}\frac{A^kB^l}{k!l!}=\sum_n\frac{(A+B)^n}{n!}$ ; puis $e^Ae^{-A}=e^0=I$.</p><p>(iii) Les séries $\sum\frac{t^kA^k}{k!}$ et $\sum\frac{t^{k-1}A^k}{(k-1)!}$ convergent normalement sur tout segment : dérivation terme à terme, $\frac d{dt}e^{tA}=\sum_{k\ge1}\frac{t^{k-1}A^k}{(k-1)!}=Ae^{tA}$.</p><p>(iv) On trigonalise sur $\mathbb C$ : $A=PTP^{-1}$, $T$ triangulaire de diagonale $(\lambda_i)$. Alors $e^T$ est triangulaire de diagonale $(e^{\lambda_i})$, donc $\det e^A=\det e^T=\prod e^{\lambda_i}=e^{\sum\lambda_i}=e^{\mathrm{tr}A}$. ∎</p>""") + r"""
<div class="exm"><b>Exemple 1.</b> $A=\begin{pmatrix}4&1\\2&3\end{pmatrix}=PDP^{-1}$, $D=\mathrm{diag}(2,5)$, $P=\begin{pmatrix}1&1\\-2&1\end{pmatrix}$ : $e^{tA}=P\,\mathrm{diag}(e^{2t},e^{5t})P^{-1}=\frac13\begin{pmatrix}e^{2t}+2e^{5t}&e^{5t}-e^{2t}\\2e^{5t}-2e^{2t}&e^{5t}+2e^{2t}\end{pmatrix}$. En $t=0$ on trouve $I$ ✓. $\det e^A=e^{7}=e^{\mathrm{tr}A}$ ✓ ($e^2\cdot e^5$).</div>
<div class="exm"><b>Exemple 2 (nilpotente).</b> $A=\begin{pmatrix}3&-1\\1&1\end{pmatrix}=2I+N$, $N^2=0$ : $e^{tA}=e^{2t}e^{tN}=e^{2t}(I+tN)=e^{2t}\begin{pmatrix}1+t&-t\\t&1-t\end{pmatrix}$. Pour $J=\begin{pmatrix}0&1\\-1&0\end{pmatrix}$ : $J^2=-I$, $e^{tJ}=\cos t\,I+\sin t\,J=\begin{pmatrix}\cos t&\sin t\\-\sin t&\cos t\end{pmatrix}$.</div>

""" + th("d2", "2. Systèmes différentiels linéaires") + r"""
<div class="th"><b>Théorème 3 (Cauchy, coefficients constants).</b> Soit $A\in\mathcal M_n(\mathbb K)$ et $B:I\to\mathbb K^n$ continue. Pour $t_0\in I$, $X_0\in\mathbb K^n$, le problème $X'=AX+B(t)$, $X(t_0)=X_0$ a une unique solution sur $I$, donnée par $X(t)=e^{(t-t_0)A}X_0+\int_{t_0}^te^{(t-s)A}B(s)\,ds$. L'ensemble des solutions de $X'=AX$ est un espace de dimension $n$ (de base $t\mapsto e^{tA}e_j$) ; celui de $X'=AX+B$ est un espace affine de même direction.</div>
""" + pf(r"""<p>(1) <b>Unicité.</b> Si $X$ est solution, posons $Y(t)=e^{-(t-t_0)A}X(t)$. Alors $Y'=-Ae^{-(t-t_0)A}X+e^{-(t-t_0)A}(AX+B)=e^{-(t-t_0)A}B(t)$ (les deux $A$ commutent avec l'exponentielle). Donc $Y(t)=X_0+\int_{t_0}^te^{-(s-t_0)A}B(s)ds$, ce qui détermine $X$.</p><p>(2) <b>Existence.</b> La formule de $X$ est $\mathcal C^1$ et vérifie l'équation par le calcul inverse. (3) <b>Dimension.</b> $X_0\mapsto e^{(t-t_0)A}X_0$ est un isomorphisme de $\mathbb K^n$ sur l'espace des solutions. ∎</p>""") + r"""
<div class="exm"><b>Exemple 3.</b> $X'=AX$ avec $A=\begin{pmatrix}4&1\\2&3\end{pmatrix}$ : $X(t)=c_1e^{2t}\begin{pmatrix}1\\-2\end{pmatrix}+c_2e^{5t}\begin{pmatrix}1\\1\end{pmatrix}$. Pour $X(0)=(3,0)$ : $c_1+c_2=3$, $-2c_1+c_2=0$ donc $c_1=1$, $c_2=2$ ; $x(t)=e^{2t}+2e^{5t}$, $y(t)=-2e^{2t}+2e^{5t}$. Contrôle : $x'=2e^{2t}+10e^{5t}=4x+y=4e^{2t}+8e^{5t}-2e^{2t}+2e^{5t}$ ✓.</div>
<div class="exm"><b>Exemple 4 (stabilité).</b> Si toutes les valeurs propres de $A$ sont de partie réelle $<0$, alors toute solution tend vers $0$. Pour $A=\begin{pmatrix}-1&1\\0&-2\end{pmatrix}$ (valeurs propres $-1,-2$) : $x=c_1e^{-t}+c_2e^{-2t}\to0$ ; pour $A=\begin{pmatrix}0&-1\\1&0\end{pmatrix}$ (valeurs propres $\pm i$), les solutions tournent à vitesse constante sur des cercles.</div>

""" + th("d3", "3. Équations scalaires d'ordre 2") + r"""
<div class="th"><b>Théorème 4.</b> Soit $p,q,r$ continues sur $I$. L'équation $y''+p(t)y'+q(t)y=r(t)$ admet, pour $(t_0,a,b)$, une unique solution avec $y(t_0)=a$, $y'(t_0)=b$. L'ensemble des solutions de l'équation homogène est de dimension $2$. Si $(y_1,y_2)$ sont deux solutions de l'équation homogène, leur <em>wronskien</em> $W=y_1y_2'-y_1'y_2$ vérifie $W'=-pW$ ; il est donc soit identiquement nul, soit jamais nul, et $(y_1,y_2)$ est une base si et seulement si $W(t_0)\ne0$.</div>
""" + pf(r"""<p>(1) Le système $X=(y,y')^T$ vérifie $X'=\begin{pmatrix}0&1\\-q&-p\end{pmatrix}X+\begin{pmatrix}0\\r\end{pmatrix}$ : Cauchy-Lipschitz linéaire (admis pour coefficients non constants) donne existence, unicité, dimension $2$.</p><p>(2) <b>Wronskien.</b> $W'=y_1y_2''-y_1''y_2=y_1(-py_2'-qy_2)-(-py_1'-qy_1)y_2=-p(y_1y_2'-y_1'y_2)=-pW$, donc $W(t)=W(t_0)\exp\left(-\int_{t_0}^tp\right)$.</p><p>(3) Si $W(t_0)\ne0$, les vecteurs $(y_i(t_0),y_i'(t_0))$ sont libres, donc $(y_1,y_2)$ aussi. Réciproquement, si $W(t_0)=0$, ces vecteurs sont liés : une combinaison non triviale $y=\lambda y_1+\mu y_2$ a $y(t_0)=y'(t_0)=0$, donc $y=0$ par unicité. ∎</p>""") + r"""
<div class="th"><b>Proposition 5 (variation de la constante).</b> Si $(y_1,y_2)$ est une base de l'équation homogène, une solution particulière est $y_p=u_1y_1+u_2y_2$ où $u_1'y_1+u_2'y_2=0$ et $u_1'y_1'+u_2'y_2'=r$, soit $u_1'=-\frac{r\,y_2}W$, $u_2'=\frac{r\,y_1}W$.</div>
<div class="exm"><b>Exemple 5.</b> $y''+y=\frac1{\cos t}$ sur $]-\frac\pi2,\frac\pi2[$ : base $(\cos,\sin)$, $W=\cos^2+\sin^2=1$, $u_1'=-\frac{\sin t}{\cos t}$, $u_2'=1$. $u_1=\ln\cos t$, $u_2=t$, donc $y_p=\cos t\ln(\cos t)+t\sin t$ ; vérification par dérivation : $y_p''+y_p=\frac1{\cos t}$ ✓.</div>
<div class="exm"><b>Exemple 6 (Euler).</b> $y''-\frac2{t^2}y=0$ sur $]0,\infty[$ : $y_1=t^2$, $y_2=t^{-1}$ ; $W=t^2\cdot(-t^{-2})-2t\cdot t^{-1}=-1-2=-3$ constant car $p=0$ ✓.</div>
""" + piege([
 (r"$e^{A+B}=e^Ae^B$ toujours", r"Seulement si $AB=BA$ ; sinon faux en général."),
 (r"$e^A$ est la matrice des $e^{a_{ij}}$", r"Faux : $e^A$ est définie par la série ; seul le cas diagonal est coefficient par coefficient."),
 (r"La solution de $X'=AX$ est $e^{At}$ (matrice)", r"C'est $e^{tA}X_0$ (vecteur) ; les colonnes de $e^{tA}$ sont les solutions de base."),
 (r"Une solution peut s'annuler en un point sans être nulle", r"Non pour $X'=AX$ : si $X(t_0)=0$, alors $X\equiv0$ (unicité). De même $y(t_0)=y'(t_0)=0\Rightarrow y=0$."),
 (r"Le wronskien de deux solutions peut s'annuler en un point seulement", r"Il est nul partout ou jamais (formule de Liouville)."),
 (r"Variation de la constante : oublier l'équation $u_1'y_1+u_2'y_2=0$", r"Elle est imposée pour que $y_p'=u_1y_1'+u_2y_2'$."),
 (r"Solutions complexes conjuguées : on garde $e^{\lambda t}$ complexe", r"Pour des solutions réelles, prendre partie réelle et imaginaire : $e^{\alpha t}(\cos\beta t,\sin\beta t)$."),
 (r"Solutions d'ordre $2$ à coefficients non constants se déterminent par l'équation caractéristique", r"Elle ne sert qu'à coefficients constants ; sinon Euler, séries entières, wronskien."),
]) + savoir([
 r"Définition et propriétés de $e^A$ (commutation, dérivée, $\det e^A=e^{\mathrm{tr}A}$).",
 r"Formule de Duhamel / variation de la constante pour un système.",
 r"Dimension de l'espace des solutions ; unicité par la valeur initiale.",
 r"Wronskien et formule de Liouville $W'=-pW$.",
 r"Résoudre un système par diagonalisation ou trigonalisation.",
]) + r"""<p class="pc-meta">Sources d'inspiration : programme officiel de deuxième année (PC). Rédaction, preuves et exemples propres à GiroMaths ; chaque exemple chiffré est recalculé avant publication.</p>
"""
METH = [
 M(1, "Calculer $e^{tA}$ (matrice diagonalisable)", [r"Diagonaliser $A=PDP^{-1}$.", r"$e^{tA}=Pe^{tD}P^{-1}$ avec $e^{tD}=\mathrm{diag}(e^{\lambda_it})$.", r"Contrôler $e^{0\cdot A}=I$ et la dérivée en $0$ ($=A$)."], r"$\begin{pmatrix}4&1\\2&3\end{pmatrix}$ : voir exemple 1."),
 M(2, "Calculer $e^{tA}$ (matrice non diagonalisable)", [r"Écrire $A=\lambda I+N$ avec $N$ nilpotente (ou trigonaliser).", r"$e^{tA}=e^{\lambda t}\sum_{k<p}\frac{t^kN^k}{k!}$ ($N^p=0$)."], r"$e^{tA}=e^{2t}(I+tN)$ pour $A=2I+N$, $N^2=0$."),
 M(3, "Résoudre $X'=AX$ par diagonalisation", [r"Valeurs propres, vecteurs propres.", r"$X=\sum c_ie^{\lambda_it}v_i$.", r"Déterminer les $c_i$ avec $X(0)$."], r"$(x,y)=(e^{2t}+2e^{5t},-2e^{2t}+2e^{5t})$."),
 M(4, "Valeurs propres complexes", [r"Pour $\lambda=\alpha+i\beta$ et $v=v_1+iv_2$ propre, $e^{\lambda t}v$ est solution complexe.", r"Partie réelle et imaginaire donnent deux solutions réelles."], r"$A=\begin{pmatrix}0&-1\\1&0\end{pmatrix}$ : $(\cos t,\sin t)$ et $(-\sin t,\cos t)$."),
 M(5, "Système avec second membre", [r"Solution générale de l'homogène.", r"Variation de la constante : $X=e^{tA}C(t)$, $C'=e^{-tA}B$.", r"Ou solution particulière de forme proposée (polynôme/exponentielle)."], r"$X'=AX+B$ : $X=e^{tA}(X_0+\int_0^te^{-sA}B(s)ds)$."),
 M(6, "Ramener une équation d'ordre $n$ à un système", [r"Poser $X=(y,y',\dots,y^{(n-1)})$.", r"Matrice compagnon.", r"Retrouver $y$ comme première composante."], r"$y''+y=0$ : $A=\begin{pmatrix}0&1\\-1&0\end{pmatrix}$."),
 M(7, "Utiliser le wronskien", [r"Calculer $W=y_1y_2'-y_1'y_2$.", r"$W(t_0)\ne0\iff$ base.", r"Formule de Liouville $W'=-pW$."], r"$t^2$ et $t^{-1}$ : $W=-3\ne0$."),
 M(8, "Variation de la constante (ordre 2)", [r"Base $(y_1,y_2)$, $W$.", r"$u_1'=-\frac{ry_2}W$, $u_2'=\frac{ry_1}W$.", r"Primitiver et conclure."], r"$y''+y=\frac1{\cos t}$, $y_p=\cos t\ln\cos t+t\sin t$."),
 M(9, "Trouver une seconde solution connaissant la première", [r"Poser $y_2=zy_1$.", r"$z'$ vérifie une équation du premier ordre (ou $W=$ formule de Liouville)."], r"$y''-\frac2{t^2}y=0$, $y_1=t^2$ : $W=-3\Rightarrow y_2=t^{-1}$."),
 M(10, r"Étudier le comportement en $+\infty$", [r"Partie réelle des valeurs propres.", r"Toutes $<0$ : solutions $\to0$ ; une $>0$ : divergence générique."], r"$A=\begin{pmatrix}-1&1\\0&-2\end{pmatrix}$ : toute solution $\to0$."),
]
CHOIX = r"""<table class="cr-pieges"><thead><tr><th>Situation</th><th>Méthode</th></tr></thead><tbody>
<tr><td>$X'=AX$, $A$ diagonalisable</td><td>Méthodes 1 et 3</td></tr>
<tr><td>$A$ non diagonalisable</td><td>Méthode 2</td></tr>
<tr><td>Valeurs propres complexes</td><td>Méthode 4</td></tr>
<tr><td>Second membre</td><td>Méthode 5</td></tr>
<tr><td>Ordre 2, coefficients non constants</td><td>Méthodes 7, 8, 9</td></tr>
<tr><td>Comportement asymptotique</td><td>Méthode 10</td></tr>
</tbody></table>
"""
EXOS = [
 E(1, r"Système $2\times2$", r"Résoudre $x'=4x+y$, $y'=2x+3y$ avec $x(0)=3$, $y(0)=0$.", r"$A=\begin{pmatrix}4&1\\2&3\end{pmatrix}$ : $X=c_1e^{2t}(1,-2)+c_2e^{5t}(1,1)$ ; $c_1=1$, $c_2=2$ : $x=e^{2t}+2e^{5t}$, $y=-2e^{2t}+2e^{5t}$. Contrôle en $t=0$ : $(3,0)$ et $x'(0)=12=4\cdot3+0$ ✓."),
 E(2, "Exponentielle d'une nilpotente", r"Calculer $e^{tA}$ pour $A=\begin{pmatrix}0&1&0\\0&0&1\\0&0&0\end{pmatrix}$.", r"$A^2=\begin{pmatrix}0&0&1\\0&0&0\\0&0&0\end{pmatrix}$, $A^3=0$ : $e^{tA}=I+tA+\frac{t^2}2A^2=\begin{pmatrix}1&t&t^2/2\\0&1&t\\0&0&1\end{pmatrix}$ ✓ ($\det=1=e^{\mathrm{tr}}$)."),
 E(3, "Rotation", r"Résoudre $x'=-y$, $y'=x$ avec $(x,y)(0)=(1,0)$.", r"$A=\begin{pmatrix}0&-1\\1&0\end{pmatrix}$, $e^{tA}=\begin{pmatrix}\cos t&-\sin t\\\sin t&\cos t\end{pmatrix}$ : $(x,y)=(\cos t,\sin t)$ ✓ ($x^2+y^2=1$ conservé)."),
 E(4, r"★★★ $\det e^A=e^{\mathrm{tr}A}$", r"Vérifier sur $A=\begin{pmatrix}4&1\\2&3\end{pmatrix}$ et démontrer en général.", r"Pour $A$ : $\det e^A=e^2e^5=e^7=e^{\mathrm{tr}A}$ ✓. Preuve générale : trigonaliser sur $\mathbb C$, $A=PTP^{-1}$, $e^T$ triangulaire de diagonale $e^{\lambda_i}$."),
 E(5, "★★★ Variation de la constante", r"Résoudre $y''+y=\frac1{\cos t}$ sur $]-\frac\pi2,\frac\pi2[$.", r"Base $(\cos,\sin)$, $W=1$. $u_1'=-\tan t\Rightarrow u_1=\ln\cos t$ ; $u_2'=1\Rightarrow u_2=t$. Solutions : $y=(A+\ln\cos t)\cos t+(B+t)\sin t$ ✓ (vérifier : $y_p'=-\sin t\ln\cos t-\sin t+\sin t+t\cos t$, $y_p''=\dots$, $y_p''+y_p=\frac1{\cos t}$)."),
 E(6, "★★★ Commutation et exponentielle", r"Trouver $A,B$ avec $e^{A+B}\ne e^Ae^B$.", r"Prendre $A=\begin{pmatrix}0&1\\0&0\end{pmatrix}$, $B=\begin{pmatrix}0&0\\1&0\end{pmatrix}$ ($AB\ne BA$). $e^A=\begin{pmatrix}1&1\\0&1\end{pmatrix}$, $e^B=\begin{pmatrix}1&0\\1&1\end{pmatrix}$, $e^Ae^B=\begin{pmatrix}2&1\\1&1\end{pmatrix}$. $A+B=\begin{pmatrix}0&1\\1&0\end{pmatrix}$ : $e^{A+B}=\mathrm{ch}1\,I+\mathrm{sh}1\,(A+B)=\begin{pmatrix}\mathrm{ch}1&\mathrm{sh}1\\\mathrm{sh}1&\mathrm{ch}1\end{pmatrix}\ne e^Ae^B$ ✓."),
 E(7, "Wronskien", r"Montrer que $t^2$ et $t^{-1}$ forment une base des solutions de $t^2y''-2y=0$ sur $]0,\infty[$.", r"$(t^2)''=2$, $t^2\cdot2-2t^2=0$ ✓ ; $(t^{-1})''=2t^{-3}$, $t^2\cdot2t^{-3}-2t^{-1}=0$ ✓. $W=t^2(-t^{-2})-2t\,t^{-1}=-3\ne0$ : libres, donc base (dimension $2$) ✓."),
]
def verifier():
    import sympy as sp
    t = sp.symbols('t', real=True)
    A = sp.Matrix([[4, 1], [2, 3]]); P = sp.Matrix([[1, 1], [-2, 1]])
    E_ = P*sp.diag(sp.exp(2*t), sp.exp(5*t))*P.inv()
    assert sp.simplify(E_.diff(t) - A*E_) == sp.zeros(2) and E_.subs(t, 0) == sp.eye(2)
    assert sp.simplify(sp.Matrix([[sp.exp(2*t) + 2*sp.exp(5*t), sp.exp(5*t) - sp.exp(2*t)], [2*sp.exp(5*t) - 2*sp.exp(2*t), sp.exp(5*t) + 2*sp.exp(2*t)]])/3 - E_) == sp.zeros(2)
    B = sp.Matrix([[3, -1], [1, 1]]); N = B - 2*sp.eye(2); assert N**2 == sp.zeros(2)
    EB = sp.exp(2*t)*(sp.eye(2) + t*N); assert sp.simplify(EB.diff(t) - B*EB) == sp.zeros(2)
    assert sp.simplify((sp.Matrix([[0, 1], [-1, 0]])*t).exp() - sp.Matrix([[sp.cos(t), sp.sin(t)], [-sp.sin(t), sp.cos(t)]])) == sp.zeros(2)
    x = sp.exp(2*t) + 2*sp.exp(5*t); y = -2*sp.exp(2*t) + 2*sp.exp(5*t)
    assert sp.simplify(x.diff(t) - (4*x + y)) == 0 and sp.simplify(y.diff(t) - (2*x + 3*y)) == 0
    yp = sp.cos(t)*sp.log(sp.cos(t)) + t*sp.sin(t); assert sp.simplify(yp.diff(t, 2) + yp - 1/sp.cos(t)) == 0
    a = sp.Matrix([[0, 1], [0, 0]]); b = sp.Matrix([[0, 0], [1, 0]])
    assert a.exp()*b.exp() == sp.Matrix([[2, 1], [1, 1]]) and sp.simplify((a + b).exp() - sp.Matrix([[sp.cosh(1), sp.sinh(1)], [sp.sinh(1), sp.cosh(1)]])).norm() < 1e-12
    Cn = sp.Matrix([[0, 1, 0], [0, 0, 1], [0, 0, 0]]); assert (t*Cn).exp() == sp.eye(3) + t*Cn + t**2/2*Cn**2
    assert sp.simplify((t**2).diff(t, 2)*t**2 - 2*t**2) == 0 and sp.simplify((1/t).diff(t, 2)*t**2 - 2/t) == 0
    assert sp.simplify(t**2*(-1/t**2) - 2*t*(1/t)) == -3
