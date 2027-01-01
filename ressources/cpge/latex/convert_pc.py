#!/usr/bin/env python3
"""PDF des chapitres de 2e année (PC) : python3 ressources/cpge/latex/convert_pc.py [id ...] (pandoc + pdflatex), sources pc2/<id>.py."""
"""Génère latex/cpge/<id>.tex et le PDF de chaque chapitre CPGE (pandoc + pdflatex).
Usage : python3 convert.py [id ...]  (sources .tex gardées ; PDF copiés dans ressources/cpge/pdf/)"""
import os, re, subprocess, sys, shutil, tempfile
HERE = os.path.dirname(os.path.abspath(__file__)); SRC = os.path.dirname(os.path.dirname(os.path.dirname(HERE)))
PDF = os.path.join(SRC, 'ressources', 'cpge', 'pdf'); os.makedirs(PDF, exist_ok=True)
mathlt = lambda h: re.sub(r'\$\$.*?\$\$|\$[^$]*\$', lambda m: m.group(0).replace('<', '\\lt '), h, flags=re.S)
def nettoie(h):
    h = mathlt(h)
    h = re.sub(r'<h3><span>(\d+)</span>', r'<h3>Exercice \1. ', h)
    h = re.sub(r'<details><summary>Solution</summary><div>(.*?)</div></details>', r'<p><b>Solution.</b> \1</p>', h, flags=re.S)
    h = re.sub(r'<details class="pf"><summary>(.*?)</summary>', r'<div class="pf"><b>\1.</b> ', h)
    return h.replace('</details>', '</div>')
def tex(m):
    with tempfile.NamedTemporaryFile('w', suffix='.html', delete=False) as f: f.write(nettoie(m.HTML)); n = f.name
    corps = subprocess.run(['pandoc', '-f', 'html+tex_math_dollars', '-t', 'latex', '--wrap=preserve',
        '--lua-filter', os.path.join(HERE, 'filtre.lua'), '--shift-heading-level-by=-1', n], capture_output=True, text=True, check=True).stdout
    os.unlink(n)
    def cols(mt):  # colonnes l/r/c -> p{} pour que le texte revienne à la ligne
        k = len(mt.group(1)); w = 0.94 / k
        return '\\begin{longtable}[]{@{}' + ('>{\\raggedright\\arraybackslash}p{%.3f\\linewidth}' % w) * k + '@{}}'
    corps = re.sub(r'\\begin\{longtable\}\[\]\{@\{\}([lrc]+)@\{\}\}', cols, corps)
    modele = open(os.path.join(HERE, 'modele.tex')).read()
    titre = m.TITRE.replace('&', '\\&')
    return (modele + '\\begin{document}\n\\begin{center}{\\Large\\bfseries\\color{cpge} ' + titre + '}\\\\[2pt]{\\small Cours de CPGE \\textbullet{} GiroMaths}\\end{center}\n'
            + '{\\small\\textit{' + m.RESUME.replace('&', '\\&').replace('ℂ', '$\\mathbb C$') + '}}\n\n' + corps + '\n\\end{document}\n')

sys.path.insert(0, os.path.join(SRC, 'ressources', 'cpge', 'source', 'pc2'))
import importlib, types
ORDER = "red euc evn ser sf se ig ipa edl dif vad".split()
for i in ORDER:
    if len(sys.argv) > 1 and i not in sys.argv[1:]: continue
    mod = importlib.import_module(i)
    m = types.SimpleNamespace(ID=mod.ID, TITRE=mod.TITRE, RESUME=mod.RESUME, HTML=mod.COURS + '<h2>Méthodes</h2>' + ''.join(mod.METH) + mod.CHOIX + '<h2>Exercices</h2>' + ''.join(mod.EXOS))
    p = os.path.join(HERE, m.ID + '.tex'); open(p, 'w').write(tex(m))
    for _ in range(2):
        r = subprocess.run(['pdflatex', '-interaction=nonstopmode', '-halt-on-error', '-output-directory', '/tmp', p], capture_output=True, encoding='utf-8', errors='replace')
    if r.returncode: print(m.ID, 'ERREUR\n', r.stdout[-1500:]); continue
    shutil.copy('/tmp/' + m.ID + '.pdf', os.path.join(PDF, 'cours-' + m.ID + '.pdf')); print(m.ID, 'ok')
