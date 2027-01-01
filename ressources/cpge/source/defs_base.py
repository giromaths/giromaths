#!/usr/bin/env python3
"""Ajoute en tête de la section 1 des cours (1re année) la définition de l'objet central (page HTML + .tex, puis PDF).
Idempotent (marqueur class="dfb"). Usage (racine du dépôt) : python3 ressources/cpge/source/defs_base.py"""
import re, subprocess, os, shutil, tempfile
L = "ressources/cpge/latex"
DEFS = {
"ev": r"""<div class="df dfb"><b>Définition (espace vectoriel).</b> Soit $\mathbb K=\mathbb R$ ou $\mathbb C$. Un <b>$\mathbb K$-espace vectoriel</b> est un ensemble $E$ muni d'une loi interne $+:E\times E\to E$ et d'une loi externe $\cdot:\mathbb K\times E\to E$ telles que, pour tous $x,y\in E$ et $\lambda,\mu\in\mathbb K$ :
<br>(1) $(E,+)$ est un <b>groupe commutatif</b> : $+$ est associative et commutative, il existe $0_E$ avec $x+0_E=x$, et tout $x$ a un opposé $-x$ ;
<br>(2) $\lambda\cdot(x+y)=\lambda\cdot x+\lambda\cdot y$ ; (3) $(\lambda+\mu)\cdot x=\lambda\cdot x+\mu\cdot x$ ; (4) $(\lambda\mu)\cdot x=\lambda\cdot(\mu\cdot x)$ ; (5) $1\cdot x=x$.
<br>Les éléments de $E$ sont les <b>vecteurs</b>, ceux de $\mathbb K$ les <b>scalaires</b>. On en déduit : $0\cdot x=0_E$, $\lambda\cdot0_E=0_E$, $(-1)\cdot x=-x$ et $\lambda x=0_E\iff\lambda=0$ ou $x=0_E$.
<br><b>Exemples de référence.</b> $\mathbb K^n$ ; $\mathcal M_{n,p}(\mathbb K)$ ; $\mathbb K[X]$ ; l'ensemble $\mathbb K^{\mathbb N}$ des suites ; l'ensemble $\mathcal F(X,\mathbb K)$ des fonctions de $X$ dans $\mathbb K$ ; $\mathcal C(I,\mathbb R)$ ; $\mathbb C$ est un $\mathbb R$-espace (de dimension $2$) et un $\mathbb C$-espace (de dimension $1$). <b>Contre-exemple.</b> $\mathbb R_+$ n'est pas un $\mathbb R$-espace vectoriel (pas d'opposé, et $(-1)\cdot x\notin\mathbb R_+$).
<br>Un sous-espace vectoriel (Définition 1) est lui-même un espace vectoriel pour les lois induites.</div>
""",
"mat": r"""<div class="df dfb"><b>Définition (matrice).</b> Une <b>matrice</b> $A\in\mathcal M_{n,p}(\mathbb K)$ est un tableau $(a_{ij})_{1\le i\le n,\,1\le j\le p}$ de scalaires à $n$ lignes et $p$ colonnes ; $\mathcal M_n(\mathbb K)=\mathcal M_{n,n}(\mathbb K)$. La somme et le produit par un scalaire se font coefficient par coefficient ($\mathcal M_{n,p}(\mathbb K)$ est un espace vectoriel de dimension $np$, de base les matrices $E_{ij}$). Le <b>produit</b> de $A\in\mathcal M_{n,p}$ par $B\in\mathcal M_{p,q}$ est $AB\in\mathcal M_{n,q}$ de coefficients $(AB)_{ij}=\sum_{k=1}^pa_{ik}b_{kj}$. La <b>transposée</b> est $(A^\top)_{ij}=a_{ji}$, la <b>trace</b> d'une matrice carrée est $\operatorname{tr}A=\sum_ia_{ii}$, $I_n$ est la matrice identité, et le <b>rang</b> $\operatorname{rg}A$ est la dimension du sous-espace de $\mathbb K^n$ engendré par les colonnes de $A$.</div>
""",
"poly": r"""<div class="df dfb"><b>Définition (polynôme).</b> Un <b>polynôme</b> à coefficients dans $\mathbb K$ est une suite $(a_k)_{k\in\mathbb N}$ de scalaires nulle à partir d'un certain rang, notée $P=\sum a_kX^k$ ; $\mathbb K[X]$ est l'ensemble de ces polynômes. Deux polynômes sont égaux si et seulement si ils ont les mêmes coefficients. La somme se fait coefficient par coefficient et le produit est $\big(\sum a_kX^k\big)\big(\sum b_kX^k\big)=\sum c_nX^n$ avec $c_n=\sum_{k=0}^na_kb_{n-k}$ : $\mathbb K[X]$ est un espace vectoriel et un anneau commutatif. À $P$ on associe la fonction polynomiale $x\mapsto P(x)=\sum a_kx^k$ ; $a$ est une <b>racine</b> de $P$ si $P(a)=0$.</div>
""",
"arith": r"""<div class="df dfb"><b>Définitions.</b> Pour $a,b\in\mathbb Z$, $a$ <b>divise</b> $b$ (on note $a\mid b$) s'il existe $k\in\mathbb Z$ tel que $b=ka$. Un entier $p\ge2$ est <b>premier</b> si ses seuls diviseurs positifs sont $1$ et $p$. Deux entiers $a,b$ sont <b>premiers entre eux</b> si leur seul diviseur positif commun est $1$, c'est-à-dire $a\wedge b=1$.</div>
""",
"int": r"""<div class="df dfb"><b>Définition (primitive).</b> Une <b>primitive</b> de $f$ sur un intervalle $I$ est une fonction $F$ dérivable sur $I$ telle que $F'=f$. Deux primitives diffèrent d'une constante (une fonction de dérivée nulle sur un intervalle est constante). Convention : $\int_b^af=-\int_a^bf$ ; et si $F$ est une primitive d'une fonction $f$ continue, $\int_a^bf=F(b)-F(a)=[F]_a^b$ (Théorème 2).</div>
""",
"den": r"""<div class="df dfb"><b>Définition (ensemble fini, cardinal).</b> Un ensemble $A$ est <b>fini</b> s'il est vide ou s'il existe une bijection $\{1,\dots,n\}\to A$ pour un entier $n\ge1$ ; cet entier $n$ est unique, c'est le <b>cardinal</b> de $A$, noté $|A|$ (ou $\operatorname{Card}A$), et $|\varnothing|=0$. Une <b>partition</b> de $A$ est une famille de parties non vides, deux à deux disjointes, de réunion $A$.</div>
""",
"suites": r"""<div class="df dfb"><b>Définitions (suites).</b> Une <b>suite réelle</b> est une application $u:\mathbb N\to\mathbb R$, notée $(u_n)$. Elle est <b>majorée</b> (resp. minorée, bornée) si $\{u_n\}$ l'est ; <b>croissante</b> si $u_n\le u_{n+1}$ pour tout $n$ (décroissante de même), <b>monotone</b> si elle est croissante ou décroissante. Une <b>suite extraite</b> de $(u_n)$ est une suite $(u_{\varphi(n)})$ avec $\varphi:\mathbb N\to\mathbb N$ strictement croissante.</div>
""",
}
def tex_of(html_block):
    h = re.sub(r'\$\$.*?\$\$|\$[^$]*\$', lambda m: m.group(0).replace('<', '\\lt '), html_block, flags=re.S)
    with tempfile.NamedTemporaryFile('w', suffix='.html', delete=False) as f: f.write(h); n = f.name
    out = subprocess.run(['pandoc', '-f', 'html+tex_math_dollars', '-t', 'latex', '--wrap=preserve', '--lua-filter', f'{L}/filtre.lua', n], capture_output=True, text=True, check=True).stdout
    os.unlink(n); return out
for i, blk in DEFS.items():
    p = f'prepa-cours-{i}.html'; c = open(p, encoding='utf-8').read()
    if 'dfb' not in c:
        m = re.search(r'<h2 class="pc-th" id="\w+">.*?</h2>\n', c); c = c[:m.end()] + blk + c[m.end():]
        open(p, 'w', encoding='utf-8').write(c)
    t = open(f'{L}/{i}.tex', encoding='utf-8').read()
    if 'dfb' not in t:
        m = re.search(r'\\section\{1\..*?\}\\label\{\w+\}\}\n', t); t = t[:m.end()] + '% dfb\n' + tex_of(blk) + '\n' + t[m.end():]
        open(f'{L}/{i}.tex', 'w', encoding='utf-8').write(t)
    for _ in range(2): r = subprocess.run(['pdflatex', '-interaction=nonstopmode', '-halt-on-error', '-output-directory', '/tmp', f'{L}/{i}.tex'], capture_output=True, encoding='utf-8', errors='replace')
    if r.returncode: print(i, 'ERREUR', r.stdout[-800:]); continue
    shutil.copy(f'/tmp/{i}.pdf', f'ressources/cpge/pdf/cours-{i}.pdf'); print(i, 'ok')
