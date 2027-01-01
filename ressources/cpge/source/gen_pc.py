#!/usr/bin/env python3
"""Génère les chapitres CPGE de 2e année (PC) : prepa-cours/exos/meth/seq-<id>.html à partir de pc2/<id>.py.
Gabarit = pages du chapitre « poly ». Usage (racine du dépôt) : python3 ressources/cpge/source/gen_pc.py ; puis regen_cpge.py.
Chaque module pc2/<id>.py définit : ID, TITRE, GLY, RESUME, COURS (HTML : intro, h2 pc-th, pièges, à savoir), METH (liste de M(...)), EXOS (liste de E(...)), CHOIX (tableau 'Quelle méthode choisir ?')."""
import re, sys, os, importlib, html
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "pc2"))
ORDER = "red euc evn ser sf se ig ipa edl dif vad".split()
FIRST = 16
R = lambda p: open(p, encoding="utf-8").read()
mathlt = lambda h: re.sub(r'\$\$.*?\$\$|\$[^$]*\$', lambda m: m.group(0).replace('<', '\\lt '), h, flags=re.S)

def th(id_, titre): return f'<h2 class="pc-th" id="{id_}">{titre}</h2>\n'
def pf(body): return f'<details class="pf"><summary>Preuve</summary>{body}</details>\n'
def piege(rows): return '<h2 class="pc-th" id="pp">⚠ Pièges classiques (à connaître avant la colle)</h2>\n<table class="cr-pieges"><thead><tr><th>Faux</th><th>Correct</th></tr></thead><tbody>\n' + "".join(f'<tr><td>{a}</td><td>{b}</td></tr>\n' for a, b in rows) + '</tbody></table>\n'
def savoir(items): return '<h2 class="pc-th" id="p6">À savoir refaire (checklist de colle)</h2>\n<ul class="cr-list">\n' + "".join(f'<li>{i}</li>\n' for i in items) + '</ul>\n'
def M(n, titre, etapes, ex): return f'<div class="meth" id="me{n}"><b>Méthode {n} — {titre}.</b><ol>' + "".join(f'<li>{e}</li>' for e in etapes) + f'</ol><em>Exemple.</em> {ex}</div>\n'
def E(n, titre, enonce, sol): return f'<div class="pc-ex" id="ex{n}"><h3><span>{n}</span>{titre}</h3><p>{enonce}</p>\n<details><summary>Solution</summary><div>{sol}</div></details></div>\n'

def sub(t, id_, num, m):
    t = t.replace("prepa-seq-poly", f"prepa-seq-{id_}").replace("prepa-cours-poly", f"prepa-cours-{id_}").replace("prepa-exos-poly", f"prepa-exos-{id_}").replace("prepa-meth-poly", f"prepa-meth-{id_}").replace("cours-poly.pdf", f"cours-{id_}.pdf")
    return t.replace("Chapitre 4", f"Chapitre {num}").replace("Polynômes", m.TITRE)

def build(id_):
    m = importlib.import_module(id_); num = FIRST + ORDER.index(id_)
    plan = re.findall(r'<h2 class="pc-th" id="(\w+)">(.*?)</h2>', m.COURS)
    toc = "".join(f'<a href="#{a}">{t}</a>' for a, t in plan)
    # cours
    c = R("prepa-cours-poly.html"); i = c.index('<div class="cr-toc pc-noprint">'); j = c.index('</div><link rel="stylesheet" href="ressources/cpge/katex')
    lead = re.search(r'<p class="lead">.*?</p>', c).group(0)
    c = c[:i] + f'<div class="cr-toc pc-noprint">{toc}</div>\n' + mathlt(m.COURS) + c[j:]
    c = c.replace(lead, f'<p class="lead">{m.RESUME}</p>')
    c = sub(c, id_, num, m)
    open(f"prepa-cours-{id_}.html", "w", encoding="utf-8").write(c)
    # exos / meth
    for k, body, hid in (("exos", '<h2 class="pc-th" id="p4">Exercices types corrigés et série ★★★</h2>\n' + "".join(m.EXOS), "Exercices types corrigés et série ★★★ niveau grandes prépas."),
                         ("meth", '<h2 class="pc-th" id="p9">Méthodes</h2>\n' + "".join(m.METH) + '<h3>Quelle méthode choisir ?</h3>\n' + m.CHOIX, "Méthodes types avec exemple chiffré, et tableau « Quelle méthode choisir ? ».")):
        c = R(f"prepa-{k}-poly.html"); i = c.index('</nav>') + 6; j = c.index('</div><link rel="stylesheet" href="ressources/cpge/katex')
        lead = re.search(r'<p class="lead">.*?</p>', c).group(0)
        c = c[:i] + mathlt(body) + c[j:]
        c = c.replace(lead, f'<p class="lead">{hid}</p>')
        open(f"prepa-{k}-{id_}.html", "w", encoding="utf-8").write(sub(c, id_, num, m))
    # seq (tête seulement ; regen_cpge.py refait les cartes)
    s = R("prepa-seq-poly.html")
    s = re.sub(r'<text x="32" y="43"[^>]*>.*?</text>', f'<text x="32" y="43" text-anchor="middle" font-size="26" font-weight="700" fill="currentColor" font-family="inherit">{m.GLY}</text>', s)
    s = s.replace("Chapitre 04 · 1re année", f"Chapitre {num:02d} · 2e année")
    obj = "".join(f"<li>{t}</li>" for a, t in plan if "Pièges" not in t and "savoir" not in t)
    s = re.sub(r'<ul class="contenus">.*?</ul>', lambda _m: f'<ul class="contenus">{obj}</ul>', s, count=1, flags=re.S)
    open(f"prepa-seq-{id_}.html", "w", encoding="utf-8").write(sub(s, id_, num, m))
    if hasattr(m, "verifier"): m.verifier()
    print(id_, num, "ok", len(plan), "sections", len(m.METH), "méthodes", len(m.EXOS), "exos")

if __name__ == "__main__":
    for i in (sys.argv[1:] or ORDER):
        if os.path.exists(os.path.join(os.path.dirname(os.path.abspath(__file__)), "pc2", i + ".py")): build(i)
