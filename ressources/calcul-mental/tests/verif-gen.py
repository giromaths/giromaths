# python3 verif-gen.py : tire 300 fois chaque modèle (node) et compare la réponse a/b à l'expression sympy v
import json, subprocess, re as regex, sys
from sympy import *
import re as regex
n, k, x, y, t = symbols('n k x y t')
def Rational(a, b=1): return S(a) / S(b)
data = json.loads(subprocess.check_output(["node", __file__.replace("verif-gen.py", "verif-gen.js"), "300"]))
bad = 0; seen=set(); ids = {}
for q in data:
    ids.setdefault(q["id"], 0); ids[q["id"]] += 1
    try:
        ok = nsimplify(eval(q["v"]) - Rational(*q["a"])) == 0
    except Exception as e:
        ok = False; print("ERR", q["id"], q["v"], e) if q["id"] not in seen else 0; seen.add(q["id"])
    txt = q["h"] + q["m"]
    if not ok or regex.search(r"undefined|NaN|\[object|Infinity|\$\{", txt):
        bad += 1
        if bad < 400 and q["id"] not in seen and not seen.add(q["id"]): print("MAUVAIS", q["id"], q["h"], q["a"], q["v"])
    # la solution doit citer la bonne réponse en gras (a/b ou entier)
    p, qq = q["a"]; g = gcd(p, qq); p//=g; qq//=g
    bs = regex.findall(r"<b>(.*?)</b>", q["m"])
    if not bs: print("pas de gras", q["id"])
    else:
        z = bs[-1].replace("−", "-")
        mm = regex.match(r"^(-?)<span class=\"fr\"><span>(\d+)</span><span>(\d+)</span></span>$", z)
        try: val = (-1 if mm.group(1) else 1) * Rational(int(mm.group(2)), int(mm.group(3))) if mm else Rational(int(z))
        except Exception: val = None
        if val != Rational(*q["a"]):
            bad += 1
            if q["id"] not in seen: seen.add(q["id"]); print("GRAS DIFFERENT", q["id"], bs[-1], q["a"])
print(len(ids), "modèles,", len(data), "tirages,", bad, "écarts")
for q in data:
    if "distincts" in q and q["distincts"] < 6: print("peu de variété", q["id"], q["distincts"])
