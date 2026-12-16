#!/usr/bin/env python3
"""Régénère prepa-cpge.html (accueil) et prepa-seq-<id>.html (chapitres) depuis le HTML existant.
Accueil : chapitres + icônes, puis Khôlles, Quiz, Calcul mental. Chapitre : Cours, Exercices, Méthodes.
Ajoute aussi des ancres (m1.., e1..) dans prepa-cours-<id>.html. Usage : python3 regen_cpge.py (à la racine du dépôt)."""
import re, html
IDS = "alg cplx arith poly fonc suites lim der int dl ed den ev mat pro".split()
R = lambda p: open(p, encoding="utf-8").read()
CSS = """<style id="mk2">
.hub{display:grid;gap:14px;max-width:980px;margin:0 auto}
.hub h2.hub-t{margin:22px 0 6px;font-size:1.3rem;color:#991b1b}
.hub .seq-grid{grid-template-columns:repeat(auto-fill,minmax(280px,1fr))}
.hub .seq{border-width:2px}.hub .seq-ico{flex:none;color:var(--accent)}
.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:14px}
.tile{--tc:#991b1b;display:flex;flex-direction:column;gap:8px;text-decoration:none;color:#fff;background:var(--tc);border-radius:16px;padding:16px;box-shadow:4px 4px 0 #151831;border:2px solid #151831}
.tile:hover{transform:translateY(-2px)}.tile b{font-size:1.2rem}.tile span{font-size:.92rem;opacity:.95;line-height:1.4}.tile i{font-style:normal;font-size:1.8rem}
.tile u{margin-top:auto;align-self:flex-start;background:#fff;color:var(--tc);text-decoration:none;font-weight:700;border-radius:10px;padding:7px 14px}
.mk-wrap{max-width:760px;margin:0 auto;padding:18px 16px 40px;display:grid;gap:14px}
.mk-card{--tc:#5E5CE6;background:#fff;border:2px solid var(--tc);border-radius:14px;box-shadow:4px 4px 0 var(--tc);overflow:hidden}
.mk-wrap>.mk-card:nth-child(2){--tc:#E11D48}.mk-wrap>.mk-card:nth-child(3){--tc:#F08400}
.mk-h{display:flex;gap:12px;align-items:center;background:var(--tc);color:#fff;padding:12px 14px}.mk-h>div{flex:1;min-width:0}
.mk-h h2{margin:0;font-size:1.15rem;text-transform:uppercase;color:#fff}.mk-h p{margin:2px 0 0;font-size:.88rem;color:#ffffffd9}
.mk-ico{background:#fff;border-radius:12px;width:44px;height:44px;display:grid;place-items:center;font-size:1.4rem;flex:none}
.mk-bts{display:flex;gap:8px;flex-wrap:wrap}.mk-btn{background:#fff;color:var(--tc);text-decoration:none;font-weight:700;border-radius:10px;padding:8px 14px;white-space:nowrap}
.mk-btn.alt{background:transparent;color:#fff;border:2px solid #fff;padding:6px 12px}
.mk-card details{margin:8px 14px 12px}.mk-card summary{cursor:pointer;font-weight:700;color:var(--tc);padding:8px 0}
.mk-card ul{margin:4px 0 0;padding-left:18px;font-size:.93rem}.mk-card li{margin:5px 0}
@media(max-width:560px){.mk-h{flex-wrap:wrap}.mk-bts{width:100%}.mk-btn{flex:1;text-align:center;box-sizing:border-box}}
</style>"""
tx = lambda h: html.unescape(re.sub(r'<[^>]+>', '', h)).strip()

def chap(i, id_):
    sp, cp = f"prepa-seq-{id_}.html", f"prepa-cours-{id_}.html"
    s, c = R(sp), R(cp)
    # ancres sur méthodes et exercices
    n = [0]
    def mid(m): n[0] += 1; return f'<div class="meth" id="m{n[0]}">'
    c2 = re.sub(r'<div class="meth"(?: id="m\d+")?>', mid, c)
    k = [0]
    def eid(m): k[0] += 1; return f'<div class="pc-ex" id="e{k[0]}">'
    c2 = re.sub(r'<div class="pc-ex"(?: id="e\d+")?>', eid, c2)
    if c2 != c: open(cp, "w", encoding="utf-8").write(c2)
    c = c2
    plan = re.findall(r'<h2 class="pc-th" id="(\w+)">(.*?)</h2>', c)
    cours = [(a, tx(t)) for a, t in plan if not any(w in t for w in ("Méthodes", "Exercices", "Pièges", "savoir"))]
    pie = next((a for a, t in plan if "Pièges" in t), None)
    mA = next(a for a, t in plan if "Méthodes" in t); eA = next(a for a, t in plan if "Exercices" in t)
    meths = re.findall(r'<div class="meth" id="(m\d+)"><b>(.*?)</b>', c)
    exs = re.findall(r'<div class="pc-ex" id="(e\d+)"><h3><span>\d+</span>(.*?)</h3>', c)
    pdf = re.search(r'/Count (\d+)', open(f"ressources/cpge/pdf/cours-{id_}.pdf", "rb").read().decode("latin1"))
    pdfs = f", {pdf.group(1)} pages" if pdf else ""
    ul = lambda it: "<ul>" + "".join(it) + "</ul>"
    meth_li = [f'<li><a href="{cp}#{a}">{re.sub(r"^Méthode( \d+)? ?[—:] ?", "", tx(t)).rstrip(".")}</a></li>' for a, t in meths]
    card = lambda ico, t, d, bts, inner: f'<section class="mk-card"><div class="mk-h"><span class="mk-ico" aria-hidden="true">{ico}</span><div><h2>{t}</h2><p>{d}</p></div><span class="mk-bts">{bts}</span></div>{inner}</section>'
    plan_li = [f'<li><a href="{cp}#{a}">{t}</a></li>' for a, t in cours] + ([f'<li><a href="{cp}#{pie}">Pièges classiques</a></li>'] if pie else [])
    body = (card("📘", "Cours", f"{len(cours)} parties, preuves repliables, pièges", f'<a class="mk-btn" href="{cp}">En ligne</a><a class="mk-btn alt" href="ressources/cpge/pdf/cours-{id_}.pdf">PDF{pdfs}</a>',
                 "<details><summary>Plan du cours</summary>" + ul(plan_li) + "</details>")
            + card("✏️", "Exercices", f"{len(exs)} exercices corrigés, dont une série ★★★ grandes prépas", f'<a class="mk-btn" href="{cp}#{eA}">Voir</a>',
                   "<details><summary>Liste des exercices</summary>" + ul(f'<li><a href="{cp}#{a}">{tx(t)}</a></li>' for a, t in exs) + "</details>")
            + card("🧭", "Méthodes", f"{len(meths)} méthodes types avec exemple chiffré", f'<a class="mk-btn" href="{cp}#{mA}">Voir</a>',
                   "<details><summary>Liste des méthodes</summary>" + ul(meth_li) + "</details>"))
    body = re.sub(r'\$\$.*?\$\$|\$[^$]*\$', lambda m: m.group(0).replace('<', '\\lt '), body, flags=re.S)
    head = s[:min(x for x in (s.find('<style>.mk-wrap'), s.find('<style id="mk2"')) if x >= 0)]
    tail = s[s.index('<p class="back">'):]
    open(sp, "w", encoding="utf-8").write(head + CSS + '<div class="mk-wrap">' + body + tail)
    ico = re.search(r'<svg class="seq-ico".*?</svg>', head, re.S).group(0)
    ttl = tx(re.search(r'<h1>(.*?)</h1>', head).group(1)); an = re.search(r'Chapitre \d+ · ([^<]*)<', head).group(1)
    return f'<a class="seq ready" href="{sp}"><span class="seq-n">{i:02d}</span><span class="seq-body"><span class="seq-title">{ttl}</span><span class="tags"><span class="tag theme-tag">{an}</span></span></span>{ico}</a>'

cards = "".join(chap(i, d) for i, d in enumerate(IDS, 1))
h = R("prepa-cpge.html")
a, b = h.index('<section class="level-hero'), h.index('</main>')
tile = lambda c, i, t, d, href, ext="": f'<a class="tile" style="--tc:{c}" href="{href}"{ext}><i aria-hidden="true">{i}</i><b>{t}</b><span>{d}</span><u>Ouvrir</u></a>'
ex = ' target="_blank" rel="noopener"'
home = ('<section class="level-hero"><div class="wrap"><p class="crumbs"><a href="index.html">Accueil</a> / CPGE</p><h1>CPGE</h1><p class="lead">Maths sup et maths spé · 15 chapitres, khôlles, quiz et calcul mental</p></div><span class="hero-sym" aria-hidden="true">∫</span></section>'
        + CSS + '<div class="wrap seq-page pc-page hub"><h2 class="hub-t">Les chapitres</h2><p>Dans chaque chapitre : <b>Cours</b> (en ligne et PDF), <b>Exercices</b> et <b>Méthodes</b>.</p>'
        f'<div class="seq-grid">{cards}</div><h2 class="hub-t">S\'entraîner</h2><div class="tiles">'
        + tile("#E11D48", "🎓", "Khôlles", "253 exercices de colle avec indication et solution, filtrables par année, chapitre et niveau (Centrale, Mines, X).", "prepa-kholles.html")
        + tile("#F08400", "📝", "Quiz d'automatismes", "300 questions en 18 thèmes, solution détaillée après chaque réponse, bilan par thème.", "ressources/calcul-mental/index.html?niveau=prepa&quiz=1", ex)
        + tile("#A233D8", "⚡", "Calcul mental", "Dérivées, limites, DL, intégrales, complexes, matrices… correction immédiate.", "ressources/calcul-mental/index.html?niveau=prepa", ex)
        + '</div></div>\n')
open("prepa-cpge.html", "w", encoding="utf-8").write(h[:a] + home + h[b:])
