# Génère prepa-astuces.html (astuces classiques CPGE) ; chaque exemple chiffré est vérifié (sympy/mpmath/fractions).
# Usage : python3 ressources/cpge/source/astuces.py  (depuis la racine du dépôt)
import re, math, itertools
from fractions import Fraction as F
from math import comb, factorial, gcd
import sympy as sp
import mpmath as mp
x_, n_ = sp.symbols('x n')

def close(a, b, t=1e-9): return abs(float(a) - float(b)) < t

T = []  # (thème, titre, énoncé, exemple, piège, check)
def add(th, ti, en, ex, pi, ck): T.append((th, ti, en, ex, pi, ck))

# ---------- Calcul algébrique ----------
add("Calcul algébrique", "Mettre sous forme canonique",
 "$x^2+bx+c=\\big(x+\\frac b2\\big)^2-\\frac{b^2}4+c$. Utile pour minorer, factoriser, intégrer $\\frac1{x^2+bx+c}$.",
 "$x^2+6x+10=(x+3)^2+1\\ge1$, minimum $1$ atteint en $x=-3$. Contrôle : $x=0$ : $10=9+1$ ✓.",
 "Oublier de retrancher $\\frac{b^2}4$ ; pour $ax^2+bx+c$, factoriser d'abord par $a$.",
 lambda: sp.expand((x_+3)**2+1 - (x_**2+6*x_+10))==0)
add("Calcul algébrique", "Quantité conjuguée",
 "$\\sqrt a-\\sqrt b=\\dfrac{a-b}{\\sqrt a+\\sqrt b}$ : lève une indétermination $\\infty-\\infty$ et donne un équivalent.",
 "$\\sqrt{n^2+n}-n=\\dfrac n{\\sqrt{n^2+n}+n}\\to\\dfrac12$. Contrôle : $n=100$ : $\\sqrt{10100}-100\\approx0{,}49876$ ✓.",
 "Ne pas l'utiliser quand la limite est directe (pas de forme indéterminée).",
 lambda: close(math.sqrt(10100)-100, 100/(math.sqrt(10100)+100)) and close(math.sqrt(10100)-100, .5, 2e-3))
add("Calcul algébrique", "Télescopage",
 "Écrire le terme général $u_k=v_{k+1}-v_k$ : $\\sum_{k=1}^nu_k=v_{n+1}-v_1$. Cas classiques : $\\frac1{k(k+1)}=\\frac1k-\\frac1{k+1}$ ; $k\\cdot k!=(k+1)!-k!$ ; $\\ln\\frac{k+1}k=\\ln(k+1)-\\ln k$.",
 "$\\sum_{k=1}^n\\frac1{k(k+1)}=1-\\frac1{n+1}=\\frac n{n+1}$. Contrôle $n=3$ : $\\frac12+\\frac16+\\frac1{12}=\\frac34$ ✓. Et $\\sum_{k=1}^3k\\cdot k!=1+4+18=23=4!-1$ ✓.",
 "Bien décaler les indices : la somme télescopique vaut « dernier terme − premier terme ».",
 lambda: sum(F(1,k*(k+1)) for k in (1,2,3))==F(3,4) and sum(k*factorial(k) for k in (1,2,3))==factorial(4)-1)
add("Calcul algébrique", "Produits de nombres impairs ou pairs (double factorielle)",
 "$2\\cdot4\\cdots(2n)=2^n\\,n!$ et $1\\cdot3\\cdots(2n-1)=\\dfrac{(2n)!}{2^n\\,n!}$. Donc $\\dfrac{1\\cdot3\\cdot5\\cdots(2n-1)}{2\\cdot4\\cdot6\\cdots(2n)}=\\dfrac{(2n)!}{4^n\\,(n!)^2}=\\dfrac{\\binom{2n}n}{4^n}$. (Pour obtenir les impairs : on divise $(2n)!$ par les pairs.)",
 "$n=3$ : $\\dfrac{1\\cdot3\\cdot5}{2\\cdot4\\cdot6}=\\dfrac{15}{48}=\\dfrac5{16}$ et $\\dfrac{\\binom63}{4^3}=\\dfrac{20}{64}=\\dfrac5{16}$ ✓. Ce quotient est équivalent à $\\dfrac1{\\sqrt{\\pi n}}$ (Stirling) : il tend vers $0$ mais plus lentement que $\\frac1n$.",
 "Compter les facteurs : $n$ impairs de $1$ à $2n-1$ et $n$ pairs de $2$ à $2n$ ; le produit des impairs n'est <b>pas</b> $n!$-quelque chose directement, on passe par $(2n)!$ divisé par les pairs.",
 lambda: F(1*3*5,2*4*6)==F(comb(6,3),4**3) and all(F(math.prod(range(1,2*n,2)),math.prod(range(2,2*n+1,2)))==F(comb(2*n,n),4**n) for n in range(1,9)))
add("Calcul algébrique", "Factorisations $a^n-b^n$ et $a^4+4b^4$",
 "$a^n-b^n=(a-b)\\sum_{k=0}^{n-1}a^kb^{n-1-k}$ ; $a^3+b^3=(a+b)(a^2-ab+b^2)$ ; Sophie Germain : $a^4+4b^4=(a^2+2ab+2b^2)(a^2-2ab+2b^2)$.",
 "$3^4-1=80=2\\,(1+3+9+27)$ ✓. Germain : $a=2$, $b=1$ : $20=(4+4+2)(4-4+2)=10\\times2$ ✓. Donc $n^4+4$ n'est premier que pour $n=1$ ($=5$).",
 "Pour $a^n+b^n$ la factorisation par $a+b$ n'existe que si $n$ est <b>impair</b>.",
 lambda: 3**4-1==2*(1+3+9+27) and 2**4+4==(4+4+2)*(4-4+2) and sp.expand((x_**2+2*x_+2)*(x_**2-2*x_+2)-(x_**4+4))==0)
add("Calcul algébrique", "Somme et produit : symétrie",
 "$a^2+b^2=(a+b)^2-2ab$ ; $a^3+b^3=(a+b)^3-3ab(a+b)$ ; $\\frac1a+\\frac1b=\\frac{a+b}{ab}$. On n'a pas besoin de calculer $a$ et $b$ : les relations de Viète $a+b=-\\frac{p}{q}$, $ab=\\frac rq$ suffisent.",
 "Si $a+b=5$ et $ab=6$ : $a^2+b^2=25-12=13$ et $a^3+b^3=125-90=35$. Contrôle avec $a=2$, $b=3$ : $4+9=13$, $8+27=35$ ✓.",
 "Ne pas supposer que $a$ et $b$ sont réels : seules les relations entre eux sont utilisées.",
 lambda: 25-12==13 and 125-3*6*5==35==8+27)
add("Calcul algébrique", "Sommes de référence et binôme",
 "$\\sum_{k=1}^nk=\\frac{n(n+1)}2$, $\\sum k^2=\\frac{n(n+1)(2n+1)}6$, $\\sum k^3=\\big(\\sum k\\big)^2$ ; $\\sum_k\\binom nk=2^n$, $\\sum(-1)^k\\binom nk=0$ ; $k\\binom nk=n\\binom{n-1}{k-1}$ (formule du capitaine) donc $\\sum k\\binom nk=n2^{n-1}$.",
 "$n=4$ : $\\sum k^3=1+8+27+64=100=10^2$ ✓ ; $\\sum k\\binom4k=4+12+12+4=32=4\\cdot2^3$ ✓. Capitaine : $2\\binom52=20=5\\binom41$ ✓.",
 "Les bornes : $\\sum_{k=0}^n$ pour le binôme, $\\sum_{k=1}^n$ pour $k$ (le terme $k=0$ est nul de toute façon).",
 lambda: sum(k**3 for k in range(1,5))==100 and sum(k*comb(4,k) for k in range(5))==32 and 2*comb(5,2)==20==5*comb(4,1))

# ---------- Inégalités ----------
add("Inégalités", "Inégalités de convexité à connaître",
 "Pour tout $x$ réel : $e^x\\ge1+x$ ; pour $x\\gt-1$ : $\\ln(1+x)\\le x$ ; pour $x\\gt0$ : $\\ln x\\le x-1$ ; pour $x\\ge0$ : $\\sin x\\le x$ et $\\ln(1+x)\\ge\\frac x{1+x}$. Chacune vient de l'étude du signe d'une fonction auxiliaire.",
 "$e^{0,5}\\approx1{,}6487\\ge1{,}5$ ; $\\ln2\\approx0{,}693\\le1$ ; $\\ln2\\ge\\frac12$ ✓. Application : $\\big(1+\\frac1n\\big)^n\\le e$ car $n\\ln(1+\\frac1n)\\le1$.",
 "Ces inégalités sont fausses de l'autre côté ; ne pas les utiliser pour un encadrement bilatéral sans la minoration correspondante.",
 lambda: math.exp(.5)>=1.5 and math.log(2)<=1 and math.log(2)>=.5 and all(math.log(1+x)>=x/(1+x) for x in (0.1,1,5)))
add("Inégalités", "$a^2+b^2\\ge2ab$ et $x+\\frac1x\\ge2$",
 "$a^2+b^2\\ge2ab$ car $(a-b)^2\\ge0$ ; pour $x\\gt0$ : $x+\\frac1x\\ge2$, égalité si $x=1$ ; arithmético-géométrique : $\\frac{a+b}2\\ge\\sqrt{ab}$ pour $a,b\\ge0$.",
 "$x=2$ : $2+\\frac12=2{,}5\\ge2$ ✓. $a=3$, $b=5$ : $9+25=34\\ge30$ ; $\\frac{3+5}2=4\\ge\\sqrt{15}\\approx3{,}87$ ✓.",
 "Pour $x\\lt0$, c'est $x+\\frac1x\\le-2$ ; AM-GM suppose des termes positifs.",
 lambda: 34>=30 and 4>=math.sqrt(15) and 2+.5>=2)
add("Inégalités", "Inégalité triangulaire inverse, max et min",
 "$\\big||a|-|b|\\big|\\le|a-b|\\le|a|+|b|$ ; $\\max(a,b)=\\frac{a+b+|a-b|}2$ et $\\min(a,b)=\\frac{a+b-|a-b|}2$.",
 "$a=3$, $b=-7$ : $\\big||3|-|-7|\\big|=4\\le10=|3-(-7)|\\le10$ ✓ ; $\\max(3,7)=\\frac{10+4}2=7$ ✓.",
 "$|a+b|\\le|a|+|b|$ mais surtout pas $|a+b|=|a|+|b|$ en général.",
 lambda: abs(abs(3)-abs(-7))==4 and 4<=10<=10 and (3+7+abs(3-7))//2==7)
add("Inégalités", "Bernoulli",
 "Pour $x\\ge-1$ et $n\\in\\mathbb N$ : $(1+x)^n\\ge1+nx$. Sert à montrer qu'une suite géométrique de raison $\\gt1$ diverge et à majorer $\\big(1+\\frac1n\\big)^n$ en dessous.",
 "$x=\\frac12$, $n=3$ : $\\big(\\frac32\\big)^3=\\frac{27}8=3{,}375\\ge2{,}5$ ✓. Donc $\\big(\\frac32\\big)^n\\to+\\infty$.",
 "Condition $x\\ge-1$ indispensable : pour $x=-3$ et $n=3$, $(1+x)^3=-8$ mais $1+nx=-8$ (égalité), alors que pour $x=-4$, $n=3$ : $-27\\lt-11$, l'inégalité est fausse.",
 lambda: F(27,8)>=F(5,2))

# ---------- Complexes et trigonométrie ----------
add("Complexes et trigonométrie", "Angle moitié",
 "$1+e^{i\\theta}=2\\cos\\frac\\theta2\\,e^{i\\theta/2}$ ; $1-e^{i\\theta}=-2i\\sin\\frac\\theta2\\,e^{i\\theta/2}$ ; plus généralement $e^{ia}+e^{ib}=2\\cos\\frac{a-b}2\\,e^{i(a+b)/2}$. Donne module et argument immédiatement.",
 "$\\theta=\\frac\\pi2$ : $1+i=2\\cos\\frac\\pi4\\,e^{i\\pi/4}=\\sqrt2\\,e^{i\\pi/4}$ ✓ (module $\\sqrt2$, argument $\\frac\\pi4$).",
 "Si $\\cos\\frac\\theta2\\lt0$, le module est $2|\\cos\\frac\\theta2|$ et l'argument se décale de $\\pi$.",
 lambda: abs((1+1j)-2*math.cos(math.pi/4)*complex(math.cos(math.pi/4),math.sin(math.pi/4)))<1e-12)
add("Complexes et trigonométrie", "Linéariser avec Euler",
 "$\\cos x=\\frac{e^{ix}+e^{-ix}}2$ ; développer $\\cos^nx$ avec le binôme puis regrouper $e^{ikx}+e^{-ikx}=2\\cos kx$. Utile pour intégrer $\\cos^n$ ou $\\sin^n$.",
 "$\\cos^3x=\\frac{\\cos3x+3\\cos x}4$. Contrôle $x=0$ : $1=\\frac{1+3}4$ ✓ ; $x=\\frac\\pi3$ : $\\frac18=\\frac{-1+\\frac32}4$ ✓.",
 "Pour $\\sin^n$, des signes $(-1)^k$ et des facteurs $i$ apparaissent : vérifier avec $x=\\frac\\pi2$.",
 lambda: sp.simplify(sp.expand_trig(sp.cos(3*x_)) + 3*sp.cos(x_) - 4*sp.cos(x_)**3)==0 and close(math.cos(math.pi/3)**3,(math.cos(math.pi)+3*math.cos(math.pi/3))/4))
add("Complexes et trigonométrie", "$|z|=1$ ⟹ $\\bar z=\\frac1z$, et racines de l'unité",
 "$z\\bar z=|z|^2$ ; si $|z|=1$ alors $z+\\frac1z=2\\operatorname{Re}z=2\\cos\\theta$. Pour $\\omega\\ne1$ avec $\\omega^n=1$ : $1+\\omega+\\dots+\\omega^{n-1}=\\frac{1-\\omega^n}{1-\\omega}=0$.",
 "$j=e^{2i\\pi/3}$ : $1+j+j^2=0$ ; $z=e^{i\\pi/3}$ : $z+\\frac1z=2\\cos\\frac\\pi3=1$ ✓.",
 "La somme vaut $n$ (et non $0$) pour $\\omega=1$.",
 lambda: abs(1+mp.e**(2j*mp.pi/3)+mp.e**(4j*mp.pi/3))<1e-12 and close(2*math.cos(math.pi/3),1))
add("Complexes et trigonométrie", "Somme géométrique complexe pour $\\sum\\cos k\\theta$",
 "$\\sum_{k=0}^ne^{ik\\theta}=\\dfrac{1-e^{i(n+1)\\theta}}{1-e^{i\\theta}}$ ; on prend la partie réelle ou imaginaire pour $\\sum\\cos k\\theta$, $\\sum\\sin k\\theta$ (angle moitié au numérateur et au dénominateur).",
 "$\\theta=1$, $n=3$ : $\\sum_{k=0}^3\\cos k=1+\\cos1+\\cos2+\\cos3\\approx1{,}1739$ et $\\operatorname{Re}\\frac{1-e^{4i}}{1-e^{i}}$ donne la même valeur ✓.",
 "Le quotient n'est valable que si $e^{i\\theta}\\ne1$ ; sinon la somme vaut $n+1$.",
 lambda: close(sum(math.cos(k) for k in range(4)), ((1-mp.e**(4j))/(1-mp.e**(1j))).real))
add("Complexes et trigonométrie", "Formules de duplication et $\\arctan x+\\arctan\\frac1x$",
 "$\\cos^2x=\\frac{1+\\cos2x}2$, $\\sin^2x=\\frac{1-\\cos2x}2$, $\\cos2x=2\\cos^2x-1=1-2\\sin^2x$ ; $\\sin a\\cos b=\\frac12[\\sin(a+b)+\\sin(a-b)]$. Pour $x\\gt0$ : $\\arctan x+\\arctan\\frac1x=\\frac\\pi2$.",
 "$\\arctan2+\\arctan\\frac12\\approx1{,}1071+0{,}4636=1{,}5708\\approx\\frac\\pi2$ ✓. $\\int_0^\\pi\\cos^2x\\,dx=\\frac\\pi2$ ✓.",
 "Pour $x\\lt0$ la somme vaut $-\\frac\\pi2$.",
 lambda: close(math.atan(2)+math.atan(.5),math.pi/2) and sp.integrate(sp.cos(x_)**2,(x_,0,sp.pi))==sp.pi/2)

# ---------- Suites et séries ----------
def rec(f, u0, n):
    u = u0
    for _ in range(n): u = f(u)
    return u

add("Suites et séries", "Suite arithmético-géométrique",
 "$u_{n+1}=au_n+b$ avec $a\\ne1$ : le point fixe $\\ell=\\frac b{1-a}$ vérifie $\\ell=a\\ell+b$ ; alors $v_n=u_n-\\ell$ est géométrique de raison $a$, donc $u_n=\\ell+a^n(u_0-\\ell)$.",
 "$u_{n+1}=2u_n+3$, $u_0=1$ : $\\ell=-3$, $u_n=4\\cdot2^n-3$. Contrôle : $u_1=5=2\\cdot1+3$ ✓, $u_2=13=2\\cdot5+3$ ✓.",
 "Si $a=1$ c'est une suite arithmétique : il n'y a pas de point fixe.",
 lambda: all(rec(lambda u: 2*u+3, 1, k)==4*2**k-3 for k in range(10)))
add("Suites et séries", "Récurrence linéaire d'ordre 2",
 "$u_{n+2}=au_{n+1}+bu_n$ : équation caractéristique $r^2=ar+b$. Racines distinctes $r_1,r_2$ : $u_n=\\lambda r_1^n+\\mu r_2^n$ ; racine double $r$ : $u_n=(\\lambda n+\\mu)r^n$ ; racines complexes $\\rho e^{\\pm i\\varphi}$ : $u_n=\\rho^n(\\lambda\\cos n\\varphi+\\mu\\sin n\\varphi)$. Les constantes viennent de $u_0,u_1$.",
 "$u_{n+2}=5u_{n+1}-6u_n$, $u_0=0$, $u_1=1$ : racines $2$ et $3$, $u_n=3^n-2^n$. Contrôle : $u_2=5=9-4$ ✓, $u_3=5\\cdot5-6\\cdot1=19=27-8$ ✓.",
 "Dans le cas double, oublier le facteur $n$.",
 lambda: _ord2())
def _ord2():
    u=[0,1]
    for k in range(8): u.append(5*u[-1]-6*u[-2])
    return all(u[k]==3**k-2**k for k in range(10))
add("Suites et séries", "Suite $u_{n+1}=f(u_n)$ : point fixe et monotonie",
 "1) Trouver les points fixes ($f(\\ell)=\\ell$). 2) Trouver un intervalle $I$ stable par $f$. 3) Si $f$ est croissante sur $I$, $(u_n)$ est monotone (le sens est donné par $u_1-u_0$) ; si $f$ est décroissante, $(u_{2n})$ et $(u_{2n+1})$ sont monotones de sens contraires. 4) Passer à la limite : elle est un point fixe.",
 "$u_{n+1}=\\sqrt{2+u_n}$, $u_0=0$ : $f$ croissante, $[0,2]$ stable, $u_n\\le2$ ; points fixes $\\ell^2=2+\\ell$ donc $\\ell=2$ ($\\ell=-1$ exclu). Contrôle : $u_1\\approx1{,}414$, $u_2\\approx1{,}848$, $u_3\\approx1{,}962$ ✓.",
 "Un point fixe n'est pas forcément la limite : il faut la convergence (monotone bornée) et le signe pour choisir entre les points fixes.",
 lambda: close(rec(lambda u: math.sqrt(2+u),0,60),2,1e-12) and sp.solve(x_**2-2-x_,x_)==[-1,2])
add("Suites et séries", "Comparaison série–intégrale",
 "Si $f$ est décroissante positive : $\\int_k^{k+1}f\\le f(k)\\le\\int_{k-1}^kf$. En sommant : $\\int_1^{n+1}f\\le\\sum_{k=1}^nf(k)\\le f(1)+\\int_1^nf$. Donne un encadrement ou un équivalent de $\\sum\\frac1k$, $\\sum\\frac1{k^2}$, etc.",
 "$f(t)=\\frac1t$ : $\\ln(n+1)\\le H_n\\le1+\\ln n$, donc $H_n\\sim\\ln n$. Contrôle $n=10$ : $H_{10}\\approx2{,}929$, $\\ln11\\approx2{,}398$, $1+\\ln10\\approx3{,}303$ ✓.",
 "Il faut $f$ monotone : sans cela, l'encadrement des termes par des intégrales est faux.",
 lambda: math.log(11)<=sum(1/k for k in range(1,11))<=1+math.log(10))
add("Suites et séries", "Limite avec une exponentielle : $u^v=e^{v\\ln u}$",
 "Pour étudier $u_n^{v_n}$, passer à $\\exp(v_n\\ln u_n)$. Cas clés : $\\big(1+\\frac an\\big)^n\\to e^a$ ; $(a^n+b^n)^{1/n}\\to\\max(a,b)$ (factoriser par le terme dominant).",
 "$\\big(1+\\frac2n\\big)^n\\to e^2\\approx7{,}389$ : pour $n=1000$ on trouve $\\approx7{,}3743$ ✓. $(2^n+3^n)^{1/n}=3\\big(1+(\\frac23)^n\\big)^{1/n}\\to3$ : $n=50$ : $\\approx3{,}0000\\ldots$ proche de $3$ ✓.",
 "$\\ln$ d'une expression qui change de signe : vérifier $u_n\\gt0$ avant de passer à l'exponentielle.",
 lambda: close((1+2/1000)**1000, 7.3743, 1e-3) and close((2**50+3**50)**(1/50),3,1e-6))

# ---------- Limites, dérivation, DL ----------
add("Limites, dérivation et DL", "Factoriser par le terme dominant",
 "Dans une somme, factoriser par le terme le plus grand en $+\\infty$ (ou le plus petit en $0$) : le reste tend vers $1$. Croissances comparées : $\\ln^ax\\ll x^b\\ll e^{cx}$ en $+\\infty$ ($a,b,c\\gt0$) ; $a^n\\ll n!\\ll n^n$.",
 "$\\dfrac{3n^2+n}{n^2+1}=\\dfrac{3+\\frac1n}{1+\\frac1{n^2}}\\to3$ ; $xe^{-x}\\to0$ : $x=20$ : $20e^{-20}\\approx4{,}1\\cdot10^{-8}$ ✓.",
 "Ne pas factoriser par un terme qui n'est pas dominant : le reste ne tend pas vers $1$.",
 lambda: close((3*1e6+1e3)/(1e6+1),3,1e-2) and close(20*math.exp(-20),4.12e-8,1e-9))
add("Limites, dérivation et DL", "Développements limités usuels (en $0$)",
 "$e^x=1+x+\\frac{x^2}2+\\frac{x^3}6+o(x^3)$ ; $\\sin x=x-\\frac{x^3}6+o(x^3)$ ; $\\cos x=1-\\frac{x^2}2+\\frac{x^4}{24}+o(x^4)$ ; $\\ln(1+x)=x-\\frac{x^2}2+\\frac{x^3}3+o(x^3)$ ; $\\frac1{1-x}=1+x+x^2+x^3+o(x^3)$ ; $(1+x)^\\alpha=1+\\alpha x+\\frac{\\alpha(\\alpha-1)}2x^2+o(x^2)$.",
 "$\\dfrac{\\cos x-1}{x^2}\\to-\\dfrac12$ : $x=0{,}01$ : $\\approx-0{,}49999$ ✓. $\\sqrt{1+x}=1+\\frac x2-\\frac{x^2}8+o(x^2)$ : $x=0{,}1$ : $1{,}0488\\approx1+0{,}05-0{,}00125=1{,}04875$ ✓.",
 "Pour une limite de type $\\frac{0}{0}$, développer jusqu'à l'ordre où le premier terme non nul apparaît (souvent un terme de plus que le degré du dénominateur).",
 lambda: close((math.cos(.01)-1)/1e-4,-.5,1e-4) and close(math.sqrt(1.1),1+.05-.00125,1e-4)
         and sp.series(sp.sqrt(1+x_),x_,0,3).removeO()-(1+x_/2-x_**2/8)==0)
add("Limites, dérivation et DL", "Équivalents usuels et leurs pièges",
 "En $0$ : $e^x-1\\sim x$, $\\ln(1+x)\\sim x$, $\\sin x\\sim x$, $\\tan x\\sim x$, $1-\\cos x\\sim\\frac{x^2}2$, $(1+x)^\\alpha-1\\sim\\alpha x$. On peut <b>multiplier, diviser, élever à une puissance fixe</b> des équivalents.",
 "$\\dfrac{\\ln(1+3x)}{\\sin 2x}\\sim\\dfrac{3x}{2x}=\\dfrac32$ : $x=0{,}001$ : $\\approx1{,}4977$ ✓.",
 "<b>On n'additionne pas</b> les équivalents : $x+x^2\\sim x$ et $-x\\sim-x$, pourtant leur somme $x^2$ n'est pas équivalente à $0$. On ne compose pas non plus : $x\\sim x+x^2$ mais $e^x\\not\\sim e^{x+x^2}$ en $+\\infty$.",
 lambda: close(math.log(1+.003)/math.sin(.002),1.4977,1e-4))
add("Limites, dérivation et DL", "Dérivée logarithmique",
 "Pour un produit, un quotient ou une puissance variable, dériver $\\ln|f|$ : $\\dfrac{f'}f=\\dfrac{u'}u+\\dfrac{v'}v-\\dots$ ; $x^x=e^{x\\ln x}$ donc $(x^x)'=x^x(\\ln x+1)$.",
 "$x=2$ : $(x^x)'=4(\\ln2+1)\\approx6{,}7726$ ; différence finie $\\frac{(2{,}0001)^{2{,}0001}-2^2}{0{,}0001}\\approx6{,}77$ ✓.",
 "Ne pas dériver $x^x$ comme $x\\cdot x^{x-1}$ : l'exposant dépend aussi de $x$.",
 lambda: sp.simplify(sp.diff(x_**x_,x_)-x_**x_*(sp.log(x_)+1))==0 and close(4*(math.log(2)+1),6.7726,1e-3))
add("Limites, dérivation et DL", "Inégalité des accroissements finis",
 "Si $|f'|\\le M$ sur un intervalle : $|f(b)-f(a)|\\le M|b-a|$. Montre qu'une fonction est lipschitzienne, ou qu'une suite $u_{n+1}=f(u_n)$ converge vite si $M\\lt1$ : $|u_n-\\ell|\\le M^n|u_0-\\ell|$.",
 "$f=\\arctan$, $|f'|=\\frac1{1+x^2}\\le1$ : $|\\arctan2-\\arctan1|\\approx0{,}3217\\le1$ ✓. $|\\sin a-\\sin b|\\le|a-b|$.",
 "Hypothèse sur <b>tout</b> l'intervalle entre $a$ et $b$, pas seulement aux extrémités.",
 lambda: close(math.atan(2)-math.atan(1),.3217,1e-3))

# ---------- Intégration ----------
add("Intégration", "Intégration par parties : choix de $u$ et $v'$",
 "$\\int uv'=[uv]-\\int u'v$. Ce qu'on dérive : $\\ln x$, $\\arctan x$, polynôme ; ce qu'on intègre : $e^x$, $\\sin$, $\\cos$. Pour $\\int\\ln x$, $\\int\\arctan x$ : prendre $v'=1$.",
 "$\\int_0^1xe^xdx=[(x-1)e^x]_0^1=0-(-1)=1$ ✓. $\\int\\ln x\\,dx=x\\ln x-x$ : en $[1,e]$ : $(e-e)-(0-1)=1$ ✓.",
 "Boucle : si $u$ et $v'$ sont toutes deux exponentielle/trigo, deux IPP redonnent l'intégrale de départ — on résout alors l'équation en $I$.",
 lambda: sp.integrate(x_*sp.exp(x_),(x_,0,1))==1 and sp.integrate(sp.log(x_),(x_,1,sp.E))==1)
add("Intégration", "$\\int\\frac{f'}f$, $\\int f'f^n$ et complétion du carré",
 "$\\int\\frac{f'}f=\\ln|f|$ ; $\\int f'f^n=\\frac{f^{n+1}}{n+1}$ ; $\\int\\frac{dx}{x^2+a^2}=\\frac1a\\arctan\\frac xa$ ; pour $\\frac1{x^2+bx+c}$ avec $\\Delta\\lt0$ : forme canonique d'abord.",
 "$\\int_0^1\\frac{dx}{x^2+2x+2}=\\int_0^1\\frac{dx}{(x+1)^2+1}=\\arctan2-\\arctan1\\approx0{,}3217$ ✓ (numérique : $\\approx0{,}3217$).",
 "Avec $\\Delta\\gt0$ on décompose en éléments simples (pas d'$\\arctan$).",
 lambda: close(sp.N(sp.integrate(1/(x_**2+2*x_+2),(x_,0,1))), math.atan(2)-math.atan(1), 1e-9))
add("Intégration", "Éléments simples",
 "Une fraction rationnelle se décompose ; on obtient les coefficients en multipliant par $(x-a)$ puis en évaluant en $a$ (pôle simple).",
 "$\\dfrac1{x^2-1}=\\dfrac12\\Big(\\dfrac1{x-1}-\\dfrac1{x+1}\\Big)$, d'où $\\int_2^3\\frac{dx}{x^2-1}=\\frac12\\ln\\frac32\\approx0{,}2027$ ✓.",
 "Si $\\deg$ numérateur $\\ge\\deg$ dénominateur, effectuer d'abord la division euclidienne.",
 lambda: close(sp.N(sp.integrate(1/(x_**2-1),(x_,2,3))), .5*math.log(1.5),1e-9) and sp.simplify(sp.apart(1/(x_**2-1))-(sp.Rational(1,2)/(x_-1)-sp.Rational(1,2)/(x_+1)))==0)
add("Intégration", "Symétries : parité et $x\\mapsto\\frac\\pi2-x$",
 "Si $f$ impaire : $\\int_{-a}^af=0$ ; si $f$ paire : $2\\int_0^af$. Le changement $x\\mapsto\\frac\\pi2-x$ échange $\\sin$ et $\\cos$ : $\\int_0^{\\pi/2}\\sin^2=\\int_0^{\\pi/2}\\cos^2=\\frac12\\int_0^{\\pi/2}1=\\frac\\pi4$.",
 "$\\int_{-1}^1x^3\\cos x\\,dx=0$ (impaire) ✓ ; $\\int_0^{\\pi/2}\\sin^2x\\,dx=\\frac\\pi4\\approx0{,}7854$ ✓.",
 "Un intervalle non symétrique ne permet pas d'utiliser la parité.",
 lambda: sp.integrate(x_**3*sp.cos(x_),(x_,-1,1))==0 and sp.integrate(sp.sin(x_)**2,(x_,0,sp.pi/2))==sp.pi/4)

# ---------- Arithmétique et polynômes ----------
add("Arithmétique et polynômes", "Pgcd : Euclide et $2^a-1$",
 "$\\gcd(a,b)=\\gcd(b,a\\bmod b)$ ; $\\gcd(n,n+1)=1$ ; $\\gcd(2^a-1,2^b-1)=2^{\\gcd(a,b)}-1$.",
 "$\\gcd(2^{12}-1,2^{18}-1)=2^6-1=63$ : $4095=63\\cdot65$ et $262143=63\\cdot4161$ ✓.",
 "Le résultat vaut pour $a^m-1$ mais pas pour $a^m+1$.",
 lambda: gcd(2**12-1,2**18-1)==63==2**gcd(12,18)-1)
add("Arithmétique et polynômes", "Raisonner modulo $n$",
 "Un carré est $\\equiv0$ ou $1\\pmod4$ ; $\\equiv0,1,4\\pmod8$ ; un cube $\\equiv0,\\pm1\\pmod9$ ; un impair au carré $\\equiv1\\pmod8$ ; petit théorème de Fermat : $p$ premier, $p\\nmid a$ ⟹ $a^{p-1}\\equiv1\\pmod p$.",
 "$x^2+y^2=4k+3$ n'a pas de solution entière (somme de deux carrés $\\equiv0,1,2\\pmod4$). $7^2=49\\equiv1\\pmod8$ ✓. $3^6=729=7\\cdot104+1$ ✓.",
 "Fermat ne s'applique que si $p\\nmid a$ ; la réciproque est fausse (nombres de Carmichael).",
 lambda: {k*k%4 for k in range(20)}=={0,1} and {k*k%8 for k in range(20)}=={0,1,4} and {k**3%9 for k in range(20)}=={0,1,8} and 3**6%7==1 and 49%8==1)
add("Arithmétique et polynômes", "Racines évidentes, racines multiples",
 "Tester $0,\\pm1,\\pm2,\\pm i$ ; si $a$ est racine, $(X-a)\\mid P$ ; $a$ est racine d'ordre $\\ge2$ ⟺ $P(a)=P'(a)=0$. Pour un polynôme à coefficients entiers, une racine rationnelle $\\frac pq$ vérifie $p\\mid a_0$ et $q\\mid a_n$.",
 "$P=X^3-3X+2$ : $P(1)=P'(1)=0$ donc $P=(X-1)^2(X+2)$. Contrôle : $P(2)=4=1\\cdot4$ ✓.",
 "Un polynôme de degré $n$ non nul a au plus $n$ racines (comptées avec multiplicité) ; un polynôme qui en a davantage est nul.",
 lambda: sp.expand((x_-1)**2*(x_+2)-(x_**3-3*x_+2))==0)
add("Arithmétique et polynômes", "Barres et étoiles",
 "Le nombre de $(x_1,\\dots,x_k)\\in\\mathbb N^k$ tels que $x_1+\\dots+x_k=n$ est $\\binom{n+k-1}{k-1}$ : on range $n$ étoiles et $k-1$ barres. Si les $x_i$ sont $\\ge1$ : $\\binom{n-1}{k-1}$ (poser $y_i=x_i-1$). Si $x_i\\ge m_i$ : poser $y_i=x_i-m_i$ et remplacer $n$ par $n-\\sum m_i$.",
 "$x+y+z=4$ en entiers $\\ge0$ : $\\binom62=15$ solutions (on les énumère : ✓). En entiers $\\ge1$ : $\\binom32=3$ : $(2,1,1),(1,2,1),(1,1,2)$ ✓. Avec $x\\ge2$, $y,z\\ge0$ et $x+y+z=6$ : $x'=x-2$, soit $\\binom{4+2}{2}=15$.",
 "Se tromper sur le nombre de barres : il en faut $k-1$ (et non $k$) ; ne pas oublier de dire si les variables sont $\\ge0$ ou $\\ge1$.",
 lambda: sum(1 for a in range(5) for b in range(5) for c in range(5) if a+b+c==4)==15==comb(6,2)
         and sum(1 for a in range(1,5) for b in range(1,5) for c in range(1,5) if a+b+c==4)==3==comb(3,2)
         and sum(1 for a in range(2,7) for b in range(7) for c in range(7) if a+b+c==6)==15==comb(6,2))
add("Arithmétique et polynômes", "Principe des tiroirs (Dirichlet)",
 "Si l'on range $m$ objets dans $n$ tiroirs, un tiroir contient au moins $\\lceil\\frac mn\\rceil$ objets ; en particulier $m\\gt n$ ⟹ deux objets dans le même tiroir. Il faut <b>choisir les tiroirs</b> (restes modulo $n$, intervalles, parité…).",
 "Parmi $5$ entiers, deux ont le même reste modulo $4$ : leur différence est divisible par $4$. Parmi $5$ nombres de $\\{1,\\dots,8\\}$, l'un divise un autre : tiroirs $\\{k,2k,4k,\\dots\\}$ pour $k$ impair ($4$ tiroirs : $k=1,3,5,7$) ; contrôle par énumération des $\\binom85=56$ parties ✓. <a href=\"prepa-exos-den.html#ex8\">Exercice complet : tiroirs de Dirichlet dans $\\{1,\\dots,2n\\}$ ★★★</a>.",
 "Le principe prouve l'<b>existence</b> mais ne dit pas lesquels ; avec exactement $n$ objets pour $n$ tiroirs, rien n'est garanti.",
 lambda: all(any(a!=b and (a%b==0 or b%a==0) for a in c for b in c) for c in itertools.combinations(range(1,9),5)) and len(list(itertools.combinations(range(1,9),5)))==56
         and any(len({v%4 for v in c})==4 for c in itertools.combinations(range(8),4)) and all(len({v%4 for v in c})<5 for c in itertools.combinations(range(8),5)))
add("Arithmétique et polynômes", "Vandermonde et passage au complémentaire",
 "Vandermonde : $\\sum_k\\binom ak\\binom b{n-k}=\\binom{a+b}n$ (choisir $n$ personnes dans deux groupes). « Au moins un » $=1-$ « aucun ».",
 "$a=3$, $b=4$, $n=3$ : $4+18+12+1=35=\\binom73$ ✓. Au moins un six en $4$ lancers : $1-\\big(\\frac56\\big)^4=\\frac{671}{1296}$.",
 "Le complémentaire de « au moins un » est « aucun », pas « un seul ».",
 lambda: sum(comb(3,k)*comb(4,3-k) for k in range(4))==35==comb(7,3) and 1-F(5,6)**4==F(671,1296))

# ---------- Algèbre linéaire ----------
add("Algèbre linéaire", "Polynôme annulateur : inverse et puissances",
 "Si $A^2-3A+2I=0$ alors $A(3I-A)=2I$ donc $A^{-1}=\\frac12(3I-A)$ ; on obtient aussi $A^n$ par division euclidienne de $X^n$ par le polynôme annulateur.",
 "$A=\\begin{pmatrix}1&1\\\\0&2\\end{pmatrix}$ : $A^2-3A+2I=0$ ($\\operatorname{tr}A=3$, $\\det A=2$) et $A^{-1}=\\begin{pmatrix}1&-\\frac12\\\\0&\\frac12\\end{pmatrix}$ ✓.",
 "Un polynôme annulateur n'est pas unique ; il ne donne l'inverse que si son terme constant est non nul.",
 lambda: (lambda A: A**2-3*A+2*sp.eye(2)==sp.zeros(2) and A.inv()==(3*sp.eye(2)-A)/2)(sp.Matrix([[1,1],[0,2]])))
add("Algèbre linéaire", "Puissance de $I+N$ avec $N$ nilpotente",
 "$A=\\lambda I+N$ avec $N^p=0$ et $\\lambda I$ commutant avec $N$ : le binôme de Newton s'arrête : $A^n=\\sum_{k=0}^{p-1}\\binom nk\\lambda^{n-k}N^k$.",
 "$A=\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}=I+N$, $N^2=0$ : $A^n=I+nN=\\begin{pmatrix}1&n\\\\0&1\\end{pmatrix}$. Contrôle $n=3$ : $A^3=\\begin{pmatrix}1&3\\\\0&1\\end{pmatrix}$ ✓.",
 "Le binôme exige que les deux matrices <b>commutent</b> ($I$ commute avec tout, mais $N$ et $M$ quelconques non).",
 lambda: sp.Matrix([[1,1],[0,1]])**3==sp.Matrix([[1,3],[0,1]]))
add("Algèbre linéaire", "Théorème du rang",
 "Pour $f:E\\to F$ linéaire avec $E$ de dimension finie : $\\dim E=\\dim\\ker f+\\operatorname{rg}f$. Injective ⟺ $\\ker f=\\{0\\}$ ; si $\\dim E=\\dim F$ : injective ⟺ surjective ⟺ bijective.",
 "$f(x,y,z)=(x+y,\\,y+z)$ : rang $2$, noyau engendré par $(1,-1,1)$ de dimension $1$ ; $2+1=3=\\dim\\mathbb R^3$ ✓.",
 "L'équivalence injective/surjective exige $\\dim E=\\dim F$ (fausse en dimension infinie, p. ex. $P\\mapsto XP$).",
 lambda: (lambda M: M.rank()==2 and len(M.nullspace())==1 and M*sp.Matrix([1,-1,1])==sp.zeros(2,1))(sp.Matrix([[1,1,0],[0,1,1]])))
add("Algèbre linéaire", "Équations différentielles : solution particulière",
 "$y'+ay=b$ avec $b$ constante : solution particulière $y=\\frac ba$ ; générale $y=\\frac ba+Ce^{-ax}$. Pour un second membre $e^{\\alpha x}$ ou polynôme, chercher une solution de même forme (multipliée par $x$ si résonance).",
 "$y'+2y=6$ : $y=3+Ce^{-2x}$ ; avec $y(0)=5$ : $C=2$ ; contrôle : $y'+2y=-4e^{-2x}+6+4e^{-2x}=6$ ✓.",
 "Avec $a=0$ la solution constante n'existe pas : intégrer directement.",
 lambda: sp.simplify(sp.diff(3+2*sp.exp(-2*x_),x_)+2*(3+2*sp.exp(-2*x_))-6)==0)

# ---------- génération ----------
def build():
    for th, ti, en, ex, pi, ck in T:
        assert ck(), "ÉCHEC vérification : " + ti
    themes = []
    for t in T:
        if t[0] not in themes: themes.append(t[0])
    body = ['<h2 class="pc-th" id="a0">Astuces à connaître</h2><p>Techniques qui reviennent <b>régulièrement</b> dans les exercices et les khôlles. Chaque astuce : énoncé court, <b>exemple chiffré vérifié</b>, et le piège à éviter.</p>']
    body.append('<h3>Sommaire</h3><ul>')
    k = 0; items = {}
    for th in themes:
        idn = 't%d' % (themes.index(th)+1)
        body.append('<li><a href="#%s">%s</a> (%d)</li>' % (idn, th, sum(1 for t in T if t[0]==th)))
    body.append('</ul>')
    k = 0
    for th in themes:
        body.append('<h3 id="t%d">%s</h3>' % (themes.index(th)+1, th))
        for t in [t for t in T if t[0]==th]:
            k += 1
            body.append('<div class="meth" id="as%d"><b>Astuce %d — %s.</b><p>%s</p><em>Exemple chiffré.</em> %s<br><em>À éviter.</em> %s</div>' % (k, k, t[1], t[2], t[3], t[4]))
    return '\n'.join(body), k

if __name__ == '__main__':
    import os
    os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', '..'))
    body, k = build()
    s = open('prepa-meth-alg.html').read()
    i = s.index('<section class="level-hero">'); j = s.index('<h2 class="pc-th"'); e = s.index('</div><link rel="stylesheet" href="ressources/cpge/katex')
    head = s[:i].replace('<title>Calculs algébriques et inégalités · Cours CPGE · GiroMaths</title>', '<title>Astuces à connaître · CPGE · GiroMaths</title>')
    hero = ('<section class="level-hero"><div class="wrap"><p class="crumbs"><a href="index.html">Accueil</a> / <a href="prepa-cpge.html">CPGE</a> / Astuces</p>'
            '<h1>Astuces à connaître</h1><p class="lead">%d techniques classiques qu\'on retrouve sans cesse dans les exercices.</p></div><span class="hero-sym" aria-hidden="true">∫</span></section>'
            '<div class="wrap seq-page pc-page"><p class="pc-noprint"><button class="pc-btn alt" onclick="window.print()">Imprimer</button> '
            '<a class="pc-btn" href="prepa-cpge.html">↩ CPGE</a></p>') % k
    open('prepa-astuces.html', 'w').write(head + hero + body + '\n' + s[e:])
    print(k, 'astuces vérifiées')
