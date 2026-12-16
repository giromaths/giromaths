#!/usr/bin/env python3
"""Une seule fois : coupe prepa-cours-<id>.html (cours + méthodes + exercices) en 3 pages :
prepa-cours-<id>.html (cours, pièges, à savoir), prepa-exos-<id>.html, prepa-meth-<id>.html. NON idempotent."""
import re
IDS = "alg cplx arith poly fonc suites lim der int dl ed den ev mat pro".split()
TABS = """<style id="pc-tabs">.pc-tabs{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 14px}.pc-tabs a{flex:1 1 120px;text-align:center;text-decoration:none;font-weight:700;padding:10px 12px;border-radius:12px;border:2px solid var(--c);color:var(--c);background:#fff}.pc-tabs a.on{background:var(--c);color:#fff}@media print{.pc-tabs{display:none}}</style>"""
def tabs(id_, cur):
    t = [("cours", "📘 Cours en ligne", f"prepa-cours-{id_}.html", "#5E5CE6"), ("exos", "✏️ Exercices", f"prepa-exos-{id_}.html", "#E11D48"), ("meth", "🧭 Méthodes", f"prepa-meth-{id_}.html", "#F08400")]
    return '<nav class="pc-tabs pc-noprint">' + "".join(f'<a href="{h}" style="--c:{c}"{" class=on" if k == cur else ""}>{n}</a>' for k, n, h, c in t) + f'<a href="prepa-seq-{id_}.html" style="--c:#991b1b">↩ Chapitre</a></nav>'
for id_ in IDS:
    p = f"prepa-cours-{id_}.html"; c = open(p, encoding="utf-8").read()
    h0 = c.index('<section class="level-hero'); w = c.index('<div class="wrap seq-page pc-page">', h0)
    end = c.index('</div><link rel="stylesheet" href="ressources/cpge/katex')
    head, hero, body, tail = c[:h0], c[h0:w], c[w + len('<div class="wrap seq-page pc-page">'):end], c[end:]
    bar = re.match(r'<p class="pc-noprint">.*?</p>', body, re.S).group(0); body = body[len(bar):]
    toc = re.match(r'<div class="cr-toc pc-noprint">.*?</div>', body, re.S).group(0); rest = body[len(toc):]
    parts = re.split(r'(?=<h2 class="pc-th")', rest); intro, secs = parts[0], parts[1:]
    kind = lambda s: "meth" if ">Méthodes<" in s[:80] else "exos" if "Exercices" in s[:90] else "cours"
    g = {"cours": [], "exos": [], "meth": []}
    for s in secs: g[kind(s)].append(s)
    barx = re.sub(r'<button class="pc-btn alt" onclick="document.*?</button> ', '', bar)
    barx = re.sub(r'<button class="pc-btn alt" onclick="document.*?</button> ', '', barx)
    links = lambda ss: "".join(f'<a href="#{re.search(r"id=.(\w+)", s).group(1)}">{re.sub("<[^>]+>", "", re.search(r"<h2[^>]*>(.*?)</h2>", s).group(1))}</a>' for s in ss)
    def page(k, hero_t, lead, secs_, tocx, pre, bar_):
        hr = re.sub(r'/ Cours</p>', f'/ {hero_t}</p>', hero)
        if k != "cours": hr = re.sub(r'<h1>(.*?)</h1>', rf'<h1>\1 · {hero_t}</h1>', hr); hr = re.sub(r'<p class="lead">.*?</p>', f'<p class="lead">{lead}</p>', hr)
        t = f'<div class="cr-toc pc-noprint">{tocx}</div>' if tocx else ""
        open(f"prepa-{k}-{id_}.html", "w", encoding="utf-8").write(head.replace("</head>", TABS + "</head>") + hr + '<div class="wrap seq-page pc-page">' + bar_ + tabs(id_, k) + t + pre + "".join(secs_) + tail)
    page("cours", "Cours", "", g["cours"], links(g["cours"]), intro, bar)
    page("exos", "Exercices", "Exercices types corrigés et série ★★★ niveau grandes prépas.", g["exos"], "", "", barx)
    page("meth", "Méthodes", "Méthodes types avec exemple chiffré, et tableau « Quelle méthode choisir ? ».", g["meth"], "", "", barx)
    print(id_, len(g["cours"]), len(g["exos"]), len(g["meth"]))
