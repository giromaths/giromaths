from helpers import *
ID, TITRE, GLY = "dif", "Calcul différentiel et extrema", "∇f"
RESUME = "Dérivées partielles, classes C¹ et C², gradient, règle de la chaîne, Schwarz, points critiques, hessienne, extrema libres et liés. Preuves, méthodes, pièges, exercices niveau grandes prépas."
COURS = r"""<div class="cr-intro"><b>Synthèse.</b> Pour $f:U\subset\mathbb R^p\to\mathbb R$ de classe $\mathcal C^1$ : $f(a+h)=f(a)+\langle\nabla f(a),h\rangle+o(\|h\|)$, dérivée selon $v$ : $D_vf(a)=\langle\nabla f(a),v\rangle$, règle de la chaîne $(f\circ\gamma)'=\langle\nabla f(\gamma),\gamma'\rangle$. Schwarz ($\mathcal C^2$) : $\partial_{ij}f=\partial_{ji}f$. Extremum local en un point intérieur $\Rightarrow\nabla f=0$ ; pour $f\in\mathcal C^2$, Taylor-Young $f(a+h)=f(a)+\frac12h^TH_f(a)h+o(\|h\|^2)$ : hessienne définie positive $\Rightarrow$ minimum local strict, définie négative $\Rightarrow$ maximum, valeurs propres de signes opposés $\Rightarrow$ point selle. Sur un compact, $f$ continue atteint ses bornes. Extremum lié : $\nabla f=\lambda\nabla g$ (multiplicateurs de Lagrange).
<br><b>Niveau.</b> <span class="pc-st">★</span> programme ; <span class="pc-st">★★★</span> concours.</div>
""" + th("c1", "1. Dérivées partielles, classe $\\mathcal C^1$, gradient") + r"""
<div class="df"><b>Définition 1.</b> $\partial_if(a)=\lim_{t\to0}\frac{f(a+te_i)-f(a)}t$. $f$ est de classe $\mathcal C^1$ sur l'ouvert $U$ si toutes les dérivées partielles existent et sont continues. Le <em>gradient</em> est $\nabla f(a)=(\partial_1f(a),\dots,\partial_pf(a))$.</div>
<div class="th"><b>Théorème 2 (développement au premier ordre, admis).</b> Si $f\in\mathcal C^1(U)$, alors $f$ est différentiable : $f(a+h)=f(a)+\sum_i\partial_if(a)h_i+o(\|h\|)$. Conséquences : (i) pour tout $v$, $D_vf(a)=\langle\nabla f(a),v\rangle$ ; (ii) $f$ est continue ; (iii) pour un arc $\gamma\in\mathcal C^1$, $(f\circ\gamma)'(t)=\langle\nabla f(\gamma(t)),\gamma'(t)\rangle$ ; (iv) $\nabla f(a)$ est orthogonal à la ligne de niveau en $a$ et indique la direction de plus grande croissance.</div>
<div class="th"><b>Proposition 3 (direction de plus grande pente).</b> Si $\nabla f(a)\ne0$, parmi les vecteurs unitaires $v$, $D_vf(a)$ est maximal pour $v=\frac{\nabla f(a)}{\|\nabla f(a)\|}$, de valeur $\|\nabla f(a)\|$.</div>
""" + pf(r"""<p>Par Cauchy-Schwarz, $D_vf(a)=\langle\nabla f(a),v\rangle\le\|\nabla f(a)\|\,\|v\|=\|\nabla f(a)\|$, avec égalité si et seulement si $v$ est colinéaire à $\nabla f(a)$, de même sens. ∎</p>""") + r"""
<div class="exm"><b>Exemple 1.</b> $f(x,y)=x^2y+e^{xy}$ : $\nabla f=(2xy+ye^{xy},\ x^2+xe^{xy})$, en $(1,0)$ : $(0,2)$. Pour $\gamma(t)=(t,t^2)$ : $(f\circ\gamma)'(1)=\langle\nabla f(1,1),\gamma'(1)\rangle$ avec $\nabla f(1,1)=(2+e,\ 1+e)$, $\gamma'(1)=(1,2)$ : $4+3e$. Contrôle direct : $f(\gamma(t))=t^4+e^{t^3}$ de dérivée $4t^3+3t^2e^{t^3}$, soit $4+3e$ en $1$ ✓.</div>
<div class="exm"><b>Exemple 2 (homogénéité, Euler).</b> Si $f$ est $\mathcal C^1$ et homogène de degré $k$ ($f(\lambda x)=\lambda^kf(x)$), alors $\sum x_i\partial_if=kf$ : on dérive $\lambda\mapsto f(\lambda x)$ en $\lambda=1$. Par exemple $f=x^3+xy^2$ ($k=3$) : $x(3x^2+y^2)+y(2xy)=3x^3+3xy^2=3f$ ✓.</div>

""" + th("c2", "2. Classe $\\mathcal C^2$, Schwarz, Taylor-Young") + r"""
<div class="th"><b>Théorème 4 (Schwarz, admis).</b> Si $f\in\mathcal C^2(U)$, alors $\partial_i\partial_jf=\partial_j\partial_if$. La <em>hessienne</em> $H_f(a)=(\partial_{ij}f(a))$ est symétrique réelle.</div>
<div class="th"><b>Théorème 5 (Taylor-Young à l'ordre 2, admis).</b> Si $f\in\mathcal C^2(U)$, $f(a+h)=f(a)+\langle\nabla f(a),h\rangle+\frac12h^TH_f(a)h+o(\|h\|^2)$.</div>
""" + th("c3", "3. Extrema") + r"""
<div class="th"><b>Théorème 6 (condition nécessaire).</b> Si $f\in\mathcal C^1(U)$ ($U$ ouvert) a un extremum local en $a\in U$, alors $\nabla f(a)=0$ ($a$ est un <em>point critique</em>).</div>
""" + pf(r"""<p>Pour chaque $i$, $\varphi_i(t)=f(a+te_i)$ est une fonction d'une variable qui a un extremum local en $t=0$ intérieur au domaine, donc $\varphi_i'(0)=\partial_if(a)=0$. ∎</p>""") + r"""
<div class="th"><b>Théorème 7 (condition suffisante d'ordre 2).</b> Soit $f\in\mathcal C^2(U)$ et $a$ point critique. (i) Si $H_f(a)$ a toutes ses valeurs propres $>0$, $f$ a un minimum local strict en $a$ ; (ii) si toutes $<0$, un maximum local strict ; (iii) si deux valeurs propres sont de signes strictement opposés, $a$ est un point selle (pas d'extremum) ; (iv) sinon (valeur propre nulle) on ne peut pas conclure. En dimension $2$ avec $r=f_{xx}$, $s=f_{xy}$, $t=f_{yy}$ : $rt-s^2>0$ et $r>0$ $\Rightarrow$ minimum ; $rt-s^2>0$, $r<0$ $\Rightarrow$ maximum ; $rt-s^2<0\Rightarrow$ selle.</div>
""" + pf(r"""<p>(1) <b>Cas (i).</b> $H=H_f(a)$ est symétrique réelle : diagonalisable en base orthonormée ; si $\mu>0$ est sa plus petite valeur propre, $h^THh\ge\mu\|h\|^2$.</p><p>(2) Taylor-Young avec $\nabla f(a)=0$ : $f(a+h)-f(a)=\frac12h^THh+o(\|h\|^2)\ge\frac\mu2\|h\|^2+o(\|h\|^2)>0$ pour $h\ne0$ petit : minimum local strict. (ii) par $-f$.</p><p>(3) <b>Cas (iii).</b> Soit $Hu=\lambda u$, $Hv=\mu v$ avec $\lambda>0>\mu$, unitaires. Pour $h=tu$ : $f(a+tu)-f(a)=\frac\lambda2t^2+o(t^2)>0$ ; pour $h=tv$ : $\frac\mu2t^2+o(t^2)<0$ : pas d'extremum.</p><p>(4) En dimension 2, $\det H=rt-s^2=\lambda\mu$ et $\mathrm{tr}H=r+t=\lambda+\mu$ donnent les signes. ∎</p>""") + r"""
<div class="exm"><b>Exemple 3.</b> $f(x,y)=x^2+xy+y^2-3x$ : $\nabla f=(2x+y-3,\ x+2y)=0\Rightarrow(2,-1)$. $H=\begin{pmatrix}2&1\\1&2\end{pmatrix}$, valeurs propres $1,3>0$ : minimum local strict, $f(2,-1)=4-2+1-6=-3$. C'est un minimum global ($f$ est un trinôme à forme quadratique définie positive).</div>
<div class="exm"><b>Exemple 4.</b> $f(x,y)=x^3+y^3-3xy$ : $\nabla f=(3x^2-3y,\ 3y^2-3x)=0\iff y=x^2$ et $x=y^2$, donc $x=x^4$ : $(0,0)$ et $(1,1)$. $H=\begin{pmatrix}6x&-3\\-3&6y\end{pmatrix}$ : en $(0,0)$, $\det=-9<0$ : selle. En $(1,1)$ : $\det=27>0$, $r=6>0$ : minimum local, $f(1,1)=-1$ (non global : $f(-3,0)=-27$).</div>
<div class="th"><b>Théorème 8 (extrema liés, Lagrange, admis).</b> Soit $f,g\in\mathcal C^1(U)$, $\Gamma=\{g=0\}$. Si $f|_\Gamma$ a un extremum local en $a$ avec $\nabla g(a)\ne0$, alors il existe $\lambda$ tel que $\nabla f(a)=\lambda\nabla g(a)$.</div>
<div class="exm"><b>Exemple 5.</b> Maximiser $xy$ sur $x^2+y^2=1$ : $\nabla(xy)=(y,x)=\lambda(2x,2y)$ donne $y=2\lambda x$, $x=2\lambda y$, donc $x^2=y^2=\frac12$ et $xy=\pm\frac12$ : maximum $\frac12$ en $\pm(\frac1{\sqrt2},\frac1{\sqrt2})$ ; existence par compacité du cercle ✓.</div>
<div class="exm"><b>Exemple 6 (équation aux dérivées partielles).</b> $\partial_x\partial_yF=0$ sur $\mathbb R^2$ : $\partial_yF$ est fonction de $y$ seule, donc $F(x,y)=\phi(x)+\psi(y)$. L'équation des cordes $f_{xx}=f_{yy}$ devient $\partial_u\partial_vF=0$ avec $u=x+y$, $v=x-y$ (règle de la chaîne) : $f=\phi(x+y)+\psi(x-y)$.</div>
""" + piege([
 (r"Les dérivées partielles existent $\Rightarrow f$ continue", r"Faux : $f(x,y)=\frac{xy}{x^2+y^2}$, $f(0,0)=0$ a des dérivées partielles en $0$ mais n'est pas continue en $0$. Il faut $\mathcal C^1$."),
 (r"$\nabla f(a)=0\Rightarrow$ extremum", r"Condition nécessaire seulement : point selle $f=x^2-y^2$ en $0$, ou $x^3$ en dimension 1."),
 (r"$\det H>0\Rightarrow$ minimum", r"Il faut aussi $r>0$ ; $\det H>0$ et $r<0$ donne un maximum."),
 (r"$\det H=0\Rightarrow$ selle", r"Aucune conclusion : $x^4+y^4$ (min), $-x^4-y^4$ (max), $x^4-y^4$ (selle) ont la même hessienne nulle en $0$."),
 (r"$(f\circ\gamma)'=f'(\gamma)\gamma'$ avec produits de dérivées partielles", r"Il faut $\sum\partial_if(\gamma)\gamma_i'$ (somme sur les composantes)."),
 (r"Extremum sur le bord en cherchant seulement $\nabla f=0$", r"Un extremum global sur un compact peut être sur le bord : étudier le bord séparément."),
 (r"Schwarz vrai pour $f$ quelconque", r"Il faut $f\in\mathcal C^2$ ; des contre-exemples existent sinon."),
 (r"Le gradient est tangent à la ligne de niveau", r"Il lui est <b>orthogonal</b>."),
]) + savoir([
 r"$f\in\mathcal C^1$ : $f(a+h)=f(a)+\langle\nabla f,h\rangle+o$, dérivée directionnelle, règle de la chaîne.",
 r"Points critiques : condition nécessaire ($\nabla f=0$) avec preuve.",
 r"Classification par la hessienne ($rt-s^2$ et $r$) avec preuve.",
 r"Extremum sur un compact (bord) et multiplicateurs de Lagrange.",
 r"EDP simples : $\partial_x\partial_yF=0$, changement de variables.",
]) + r"""<p class="pc-meta">Sources d'inspiration : programme officiel de deuxième année (PC). Rédaction, preuves et exemples propres à GiroMaths ; chaque exemple chiffré est recalculé avant publication.</p>
"""
METH = [
 M(1, "Calculer un gradient et une dérivée directionnelle", [r"Dériver par rapport à chaque variable (les autres étant constantes).", r"$D_vf=\langle\nabla f,v\rangle$ pour $v$ unitaire si l'énoncé le demande."], r"$f=x^2y+e^{xy}$ : $\nabla f(1,0)=(0,2)$."),
 M(2, "Appliquer la règle de la chaîne", [r"Écrire $g(t)=f(\gamma(t))$ ou $g(u,v)=f(x(u,v),y(u,v))$.", r"Somme des produits $\partial_if\times\partial\,(\text{composante})$.", r"Contrôler en composant d'abord."], r"$(f\circ\gamma)'(1)=4+3e$."),
 M(3, "Passer en coordonnées polaires", [r"$x=r\cos\theta$, $y=r\sin\theta$.", r"$\partial_r=\cos\theta\,\partial_x+\sin\theta\,\partial_y$.", r"Exprimer $\nabla f$ ou $\Delta f$ en $(r,\theta)$."], r"$f=x^2+y^2=r^2$ : $\partial_rf=2r$."),
 M(4, "Trouver les points critiques", [r"Résoudre le système $\nabla f=0$.", r"Factoriser ou substituer ; ne pas oublier de solutions."], r"$x^3+y^3-3xy$ : $(0,0)$ et $(1,1)$."),
 M(5, "Classer un point critique", [r"Calculer la hessienne en le point.", r"Dimension $2$ : $rt-s^2$ et $r$.", r"$\det=0$ : étudier directement $f(a+h)-f(a)$."], r"$(1,1)$ : $\det=27>0$, $r=6>0$ : minimum local."),
 M(6, "Extrema sur un compact", [r"Justifier la compacité.", r"Points critiques à l'intérieur.", r"Étude sur le bord (paramétrage ou Lagrange).", r"Comparer toutes les valeurs."], r"$f=x^2+xy+y^2-3x$ sur un disque..."),
 M(7, "Multiplicateurs de Lagrange", [r"Écrire $g=0$ et vérifier $\nabla g\ne0$.", r"Résoudre $\nabla f=\lambda\nabla g$, $g=0$.", r"Comparer les valeurs ; compacité pour conclure."], r"$xy$ sur le cercle : $\max=\frac12$."),
 M(8, "Montrer qu'un extremum est global", [r"Forme quadratique définie positive.", r"Ou minoration directe ($f(x,y)\ge f(a)$).", r"Ou tendre vers $+\infty$ à l'infini + compacité."], r"$x^2+xy+y^2-3x\ge-3$."),
 M(9, "Résoudre une EDP simple", [r"Changement de variables (règle de la chaîne).", r"$\partial_x\partial_yF=0\Rightarrow F=\phi(x)+\psi(y)$.", r"Vérifier la classe $\mathcal C^2$."], r"$f_{xx}=f_{yy}\iff f=\phi(x+y)+\psi(x-y)$."),
 M(10, "Homogénéité (Euler)", [r"$f(\lambda x)=\lambda^kf(x)$.", r"Dériver en $\lambda$ en $1$ : $x\cdot\nabla f=kf$."], r"$x^3+xy^2$, $k=3$."),
]
METH[5] = M(6, "Extrema sur un compact", [r"Justifier que le domaine est compact (fermé borné en dimension finie).", r"Chercher les points critiques à l'intérieur.", r"Étudier $f$ sur la frontière (paramétrage ou Lagrange).", r"Comparer toutes les valeurs obtenues."], r"$x^2+y^2$ sur $\{xy=1\}$ n'est pas compact ; $xy$ sur le disque unité : points critiques $(0,0)$ (selle) et bord : $\max=\frac12$, $\min=-\frac12$.")
CHOIX = r"""<table class="cr-pieges"><thead><tr><th>Situation</th><th>Méthode</th></tr></thead><tbody>
<tr><td>Gradient, dérivée, composée</td><td>Méthodes 1, 2, 3</td></tr>
<tr><td>Extremum libre</td><td>Méthodes 4, 5, 8</td></tr>
<tr><td>Extremum sur un compact, sous contrainte</td><td>Méthodes 6 et 7</td></tr>
<tr><td>Équation aux dérivées partielles</td><td>Méthode 9</td></tr>
<tr><td>Fonction homogène</td><td>Méthode 10</td></tr>
</tbody></table>
"""
EXOS = [
 E(1, "Gradient", r"Calculer le gradient de $f(x,y)=x^2y+e^{xy}$ en $(1,0)$ et la dérivée selon $v=\frac{(3,4)}5$.", r"$\partial_xf=2xy+ye^{xy}=0$, $\partial_yf=x^2+xe^{xy}=1+1=2$ : $\nabla f=(0,2)$. $D_vf=\frac{4\cdot2}5=\frac85$ ✓."),
 E(2, "Points critiques", r"Étudier les extrema de $f(x,y)=x^3+y^3-3xy$.", r"Points critiques $(0,0)$ et $(1,1)$ ; selle en $(0,0)$ ($\det H=-9$), minimum local en $(1,1)$ ($f=-1$), non global ✓."),
 E(3, "Minimum global", r"Montrer que $f(x,y)=x^2+xy+y^2-3x$ est minorée par $-3$.", r"$f+3=\left(x+\frac y2-\frac32\right)^2+\frac34(y+1)^2\ge0$ (à vérifier : $\left(x+\frac y2-\frac32\right)^2=x^2+xy+\frac{y^2}4-3x-\frac32y+\frac94$, plus $\frac34y^2+\frac32y+\frac34$ : total $x^2+xy+y^2-3x+3$ ✓). Minimum $-3$ en $(2,-1)$ ✓."),
 E(4, "★★★ Lagrange", r"Minimiser $x^2+y^2$ sous la contrainte $xy=1$.", r"Le domaine $\{xy=1\}$ n'est pas compact, mais $x^2+y^2\ge2|xy|=2$ avec égalité si $|x|=|y|=1$ : minimum $2$ en $(1,1),(-1,-1)$. Par Lagrange : $(2x,2y)=\lambda(y,x)$, donc $x^2=y^2$, $x=\pm y$, avec $xy=1$ : $x=y=\pm1$ ✓."),
 E(5, "★★★ Équation des cordes", r"Déterminer les $f\in\mathcal C^2(\mathbb R^2)$ avec $f_{xx}=f_{yy}$.", r"Posons $u=x+y$, $v=x-y$ et $F(u,v)=f(x,y)$. Règle de la chaîne : $f_x=F_u+F_v$, $f_y=F_u-F_v$, donc $f_{xx}=F_{uu}+2F_{uv}+F_{vv}$, $f_{yy}=F_{uu}-2F_{uv}+F_{vv}$. Alors $f_{xx}-f_{yy}=4F_{uv}=0$, d'où $F=\phi(u)+\psi(v)$ : $f=\phi(x+y)+\psi(x-y)$ ✓."),
 E(6, "★★★ Extremum sur un compact", r"Déterminer $\max$ et $\min$ de $f(x,y)=xy$ sur le disque $x^2+y^2\le1$.", r"Compact, $f$ continue : extrema atteints. Intérieur : $\nabla f=(y,x)=0$ en $(0,0)$, valeur $0$ (selle). Bord : $x=\cos\theta$, $y=\sin\theta$, $f=\frac12\sin2\theta\in[-\frac12,\frac12]$. Max $\frac12$, min $-\frac12$ ✓."),
 E(7, "Euler", r"Vérifier l'identité d'Euler pour $f=\frac{x^2}{y}$ ($k=1$).", r"$f_x=\frac{2x}y$, $f_y=-\frac{x^2}{y^2}$, $xf_x+yf_y=\frac{2x^2}y-\frac{x^2}y=\frac{x^2}y=1\cdot f$ ✓."),
]
def verifier():
    import sympy as sp
    x, y, t = sp.symbols('x y t', real=True)
    f = x**2*y + sp.exp(x*y); g = f.subs({x: t, y: t**2}); assert sp.simplify(sp.diff(g, t).subs(t, 1) - (4 + 3*sp.E)) == 0
    assert [sp.diff(f, v).subs({x: 1, y: 0}) for v in (x, y)] == [0, 2]
    h = x**3 + y**3 - 3*x*y; H = sp.hessian(h, (x, y)); assert H.subs({x: 0, y: 0}).det() == -9 and H.subs({x: 1, y: 1}).det() == 27 and h.subs({x: 1, y: 1}) == -1
    assert sp.solve([sp.diff(h, x), sp.diff(h, y)], [x, y], dict=True) is not None
    q = x**2 + x*y + y**2 - 3*x; assert sp.expand((x + y/2 - sp.Rational(3, 2))**2 + sp.Rational(3, 4)*(y + 1)**2 - 3 - q) == 0 and q.subs({x: 2, y: -1}) == -3
    e = x**3 + x*y**2; assert sp.simplify(x*sp.diff(e, x) + y*sp.diff(e, y) - 3*e) == 0
    ee = x**2/y; assert sp.simplify(x*sp.diff(ee, x) + y*sp.diff(ee, y) - ee) == 0
    assert sp.solve(sp.diff(q, x), x) is not None
