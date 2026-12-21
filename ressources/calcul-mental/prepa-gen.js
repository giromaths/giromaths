/* Quiz CPGE : modèles de questions à données aléatoires (même forme que prepa-banque.js : h énoncé, m solution, a [p,q] ou o = options, la 1re étant juste).
   Chaque modèle {id, t thème, n niveau ★, g()} ; v = expression sympy de la bonne réponse (vérifiée par tests/verif-gen.py). */
(function () {
const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = L => L[Math.floor(Math.random() * L.length)];
const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
const fr = (a, b) => `<span class="fr"><span>${a}</span><span>${b}</span></span>`;
const M = "−";
const sg = n => (n < 0 ? M : "") + Math.abs(n);               // entier signé
const F = (p, q) => { if (q < 0) { p = -p; q = -q; } const g = gcd(p, q); p /= g; q /= g; return q === 1 ? sg(p) : (p < 0 ? M : "") + fr(Math.abs(p), q); };   // fraction HTML réduite
const sp = n => n < 0 ? `(${sg(n)})` : String(n);   // entier entre parenthèses s'il est négatif
const B = (p, q) => `<b>${F(p, q)}</b>`;
const fact = n => n <= 1 ? 1 : n * fact(n - 1);
const C = (n, k) => { let r = 1; for (let i = 1; i <= k; i++) r = r * (n - k + i) / i; return Math.round(r); };
const mat = (n, L) => `<span class="mat" style="grid-template-columns:repeat(${n},auto)">${L.map(x => `<i>${sg(x)}</i>`).join("")}</span>`;
const lin = (c, mon) => c === 0 ? "" : (c === 1 && mon ? "" : c === -1 && mon ? M : sg(c)) + mon;   // coefficient devant un monôme
const sum = (a, b, f) => `∑<sub>${a}</sub><sup>${b}</sup> ${f}`;
const lm = (x, f) => `lim<sub>${x}</sub> ${f}`;
const ip = (a, b, f) => `∫<sub>${a}</sub><sup>${b}</sup> ${f}`;
const R = (h, m, p, q, v) => ({h, m, a: [p, q || 1], v});

const T = [];
const add = (id, t, n, g) => T.push({id, t, n, g});

/* ------------ Algèbre et calculs ------------ */
add("alg-somme", "alg", 1, () => { const n = ri(20, 150), r = n * (n + 1) / 2;
  return R(`Calculer ${sum("k=1", n, "k")}`, `Somme des entiers : ∑ k = n(n+1)/2 avec n = ${n}, soit ${n} × ${n + 1} / 2 = <b>${r}</b>.`, r, 1, `Sum(k,(k,1,${n})).doit()`); });
add("alg-carres", "alg", 1, () => { const n = ri(4, 12), r = n * (n + 1) * (2 * n + 1) / 6;
  return R(`Calculer ${sum("k=1", n, "k<sup>2</sup>")}`, `∑ k² = n(n+1)(2n+1)/6 avec n = ${n} : ${n} × ${n + 1} × ${2 * n + 1} / 6 = <b>${r}</b>.`, r, 1, `Sum(k**2,(k,1,${n})).doit()`); });
add("alg-binome", "alg", 1, () => { const n = ri(3, 6), a = ri(2, 4), r = Math.pow(a + 1, n);
  return R(`Calculer ${sum("k=0", n, `C(${n}, k) × ${a}<sup>k</sup>`)}`, `Binôme de Newton : ∑ C(n,k) a<sup>k</sup> = (1 + a)<sup>n</sup> avec n = ${n}, a = ${a}, soit ${a + 1}<sup>${n}</sup> = <b>${r}</b>.`, r, 1, `Sum(binomial(${n},k)*${a}**k,(k,0,${n})).doit()`); });
add("alg-geom", "alg", 1, () => { const q = ri(2, 3), n = ri(4, 8), r = (Math.pow(q, n + 1) - 1) / (q - 1);
  return R(`Calculer ${sum("k=0", n, `${q}<sup>k</sup>`)}`, `Somme géométrique de raison ${q} : (${q}<sup>${n + 1}</sup> − 1)/(${q} − 1) = ${Math.pow(q, n + 1) - 1}/${q - 1} = <b>${r}</b>.`, r, 1, `Sum(${q}**k,(k,0,${n})).doit()`); });
add("alg-min", "alg", 1, () => { const b = 2 * ri(1, 5), m = ri(1, 9), c = b * b / 4 + m;
  return R(`Calculer la valeur minimale de x<sup>2</sup> ${M} ${b}x + ${c} sur ℝ.`, `Forme canonique : x<sup>2</sup> ${M} ${b}x + ${c} = (x ${M} ${b / 2})<sup>2</sup> + ${m} ≥ ${m}, avec égalité en x = ${b / 2}. Minimum : <b>${m}</b>.`, m, 1, `${c}-${b * b / 4}`); });
add("alg-modulo", "alg", 2, () => { const p = pick([5, 7, 11, 13]), a = ri(2, p - 1), n = ri(40, 200), r0 = n % (p - 1);
  let r = 1; for (let i = 0; i < r0; i++) r = r * a % p;
  return R(`Calculer le reste de la division euclidienne de ${a}<sup>${n}</sup> par ${p}.`, `${p} est premier et ne divise pas ${a} : petit théorème de Fermat, ${a}<sup>${p - 1}</sup> ≡ 1 [${p}]. Or ${n} = ${p - 1} × ${Math.floor(n / (p - 1))} + ${r0}, donc ${a}<sup>${n}</sup> ≡ ${a}<sup>${r0}</sup> ≡ <b>${r}</b> [${p}].`, r, 1, `Mod(${a}**${n},${p})`); });
add("alg-telesc", "alg", 2, () => { const n = ri(5, 30);
  return R(`Calculer ${sum("k=1", n, fr(1, "k(k + 1)"))}`, `1/(k(k+1)) = 1/k ${M} 1/(k+1) : la somme télescope et vaut 1 ${M} 1/${n + 1} = <b>${F(n, n + 1)}</b>.`, n, n + 1, `Sum(Rational(1,k*(k+1)),(k,1,${n})).doit()`); });
add("alg-prod", "alg", 2, () => { const n = ri(4, 20);
  return R(`Calculer ∏<sub>k=1</sub><sup>${n}</sup> (1 + ${fr(1, "k")})`, `1 + 1/k = (k+1)/k : le produit télescope, ∏ (k+1)/k = ${n + 1}/1 = <b>${n + 1}</b>.`, n + 1, 1, `Product(1+Rational(1,k),(k,1,${n})).doit()`); });

/* ------------ Suites ------------ */
add("suites-lim", "suites", 1, () => { const [p, q] = pick([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 5], [2, 5]]), b = ri(1, 9);
  const num = b * q, den = q - p;
  return R(`u<sub>n+1</sub> = ${fr(p, q)}u<sub>n</sub> + ${b} converge. Quelle est sa limite ?`, `Si u<sub>n</sub> → ℓ, alors ℓ = ${p === 1 ? "" : p}ℓ/${q} + ${b}, donc ℓ(1 ${M} ${F(p, q)}) = ${b} et ℓ = ${b} × ${F(q, q - p)} = <b>${F(num, den)}</b>. (|${F(p, q)}| &lt; 1 : la suite converge bien.)`, num, den, `Rational(${b},1)/(1-Rational(${p},${q}))`); });
add("suites-rec", "suites", 1, () => { const a = ri(2, 3), b = ri(-3, 4), u0 = ri(0, 3), n = ri(4, 6); let u = u0, tr = [u0];
  for (let i = 0; i < n; i++) { u = a * u + b; tr.push(u); }
  return R(`u<sub>0</sub> = ${sg(u0)} et u<sub>n+1</sub> = ${a}u<sub>n</sub> ${b < 0 ? M : "+"} ${Math.abs(b)}. Calculer u<sub>${n}</sub>.`, `On calcule de proche en proche : ${tr.map(sg).join(", ")}. Donc u<sub>${n}</sub> = <b>${sg(u)}</b>.`, u, 1, `${u}`); });
add("suites-fib", "suites", 1, () => { const a = ri(1, 4), b = ri(1, 5), n = ri(7, 10); const L = [a, b]; while (L.length < n) L.push(L[L.length - 1] + L[L.length - 2]);
  return R(`u<sub>1</sub> = ${a}, u<sub>2</sub> = ${b} et u<sub>n+2</sub> = u<sub>n+1</sub> + u<sub>n</sub>. Calculer u<sub>${n}</sub>.`, `${L.join(", ")}. Donc u<sub>${n}</sub> = <b>${L[n - 1]}</b>.`, L[n - 1], 1, `${L[n - 1]}`); });
add("suites-arith", "suites", 1, () => { const r = ri(2, 9) * pick([1, -1]), u0 = ri(-5, 10), p = ri(2, 5), q = p + ri(3, 6), s = q + ri(4, 10), up = u0 + r * p, uq = u0 + r * q, us = u0 + r * s;
  return R(`(u<sub>n</sub>) est arithmétique avec u<sub>${p}</sub> = ${sg(up)} et u<sub>${q}</sub> = ${sg(uq)}. Calculer u<sub>${s}</sub>.`, `Raison r = (u<sub>${q}</sub> ${M} u<sub>${p}</sub>)/(${q} ${M} ${p}) = ${sg(uq - up)}/${q - p} = ${sg(r)}. Puis u<sub>${s}</sub> = u<sub>${q}</sub> + ${s - q} r = ${sg(uq)} + ${s - q} × ${sp(r)} = <b>${sg(us)}</b>.`, us, 1, `${us}`); });
add("suites-sgeom", "suites", 1, () => { const [p, q] = pick([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4]]), u0 = ri(1, 6) * q;
  return R(`(u<sub>n</sub>) est géométrique de premier terme u<sub>0</sub> = ${u0} et de raison ${fr(p, q)}. Calculer ${sum("n=0", "+∞", "u<sub>n</sub>")}.`, `Série géométrique de raison |${F(p, q)}| &lt; 1 : ∑ u<sub>n</sub> = u<sub>0</sub>/(1 ${M} raison) = ${u0}/${F(q - p, q)} = <b>${F(u0 * q, q - p)}</b>.`, u0 * q, q - p, `Rational(${u0},1)/(1-Rational(${p},${q}))`); });
add("suites-quot", "suites", 1, () => { const a = ri(2, 9), b = ri(1, 9), c = ri(2, 9), d = ri(1, 9);
  return R(`Calculer ${lm("n→+∞", fr(`${a}n<sup>2</sup> + ${b}n`, `${c}n<sup>2</sup> + ${d}`))}`, `On factorise n² en haut et en bas : (${a} + ${b}/n)/(${c} + ${d}/n²) → ${a}/${c}, soit <b>${F(a, c)}</b>.`, a, c, `Rational(${a},${c})`); });

/* ------------ Limites ------------ */
add("lim-sin", "lim", 1, () => { const a = ri(2, 9), b = ri(2, 9);
  return R(`Calculer ${lm("x→0", fr(`sin(${a}x)`, `${b}x`))}`, `sin(u) ∼ u en 0 : sin(${a}x)/(${b}x) ∼ ${a}x/(${b}x) = ${a}/${b}. Limite : <b>${F(a, b)}</b>.`, a, b, `Rational(${a},${b})`); });
add("lim-exp", "lim", 1, () => { const a = ri(2, 9), b = ri(2, 9);
  return R(`Calculer ${lm("x→0", fr(`e<sup>${a}x</sup> ${M} 1`, `${b}x`))}`, `e<sup>u</sup> ${M} 1 ∼ u en 0 : e<sup>${a}x</sup> ${M} 1 ∼ ${a}x, donc la limite est ${a}/${b} = <b>${F(a, b)}</b>.`, a, b, `Rational(${a},${b})`); });
add("lim-ln", "lim", 1, () => { const a = ri(2, 9), b = ri(2, 9);
  return R(`Calculer ${lm("x→0", fr(`ln(1 + ${a}x)`, `${b}x`))}`, `ln(1 + u) ∼ u en 0 : ln(1 + ${a}x) ∼ ${a}x, donc la limite est ${a}/${b} = <b>${F(a, b)}</b>.`, a, b, `Rational(${a},${b})`); });
add("lim-cos", "lim", 1, () => { const a = ri(2, 7);
  return R(`Calculer ${lm("x→0", fr(`1 ${M} cos(${a}x)`, "x<sup>2</sup>"))}`, `1 ${M} cos u ∼ u²/2 en 0 : 1 ${M} cos(${a}x) ∼ ${a * a}x²/2, donc la limite est <b>${F(a * a, 2)}</b>.`, a * a, 2, `Rational(${a * a},2)`); });
add("lim-poly", "lim", 1, () => { const a = ri(2, 9), n = ri(3, 7), r = n;
  return R(`Calculer ${lm("x→1", fr(`x<sup>${n}</sup> ${M} 1`, "x " + M + " 1"))}`, `C'est le taux d'accroissement de x ↦ x<sup>${n}</sup> en 1, donc la limite est la dérivée ${n}x<sup>${n - 1}</sup> en 1, soit <b>${r}</b>.`, r, 1, `${r}`); });
add("lim-rac", "lim", 1, () => { const a = ri(2, 8);
  return R(`Calculer ${lm("x→0", fr(`√(${a * a} + x) ${M} ${a}`, "x"))}`, `Quantité conjuguée : (√(${a * a} + x) ${M} ${a})/x = 1/(√(${a * a} + x) + ${a}) → 1/(${a} + ${a}) = <b>${F(1, 2 * a)}</b>.`, 1, 2 * a, `Rational(1,${2 * a})`); });
add("lim-tan", "lim", 1, () => { const a = ri(2, 9), b = ri(2, 9);
  return R(`Calculer ${lm("x→0", fr(`tan(${a}x)`, `sin(${b}x)`))}`, `tan u ∼ u et sin u ∼ u en 0 : le quotient est équivalent à ${a}x/(${b}x) = ${a}/${b}. Limite : <b>${F(a, b)}</b>.`, a, b, `Rational(${a},${b})`); });
add("lim-diff", "lim", 1, () => { const a = ri(2, 9);
  return R(`Calculer ${lm(`x→${a}`, fr(`x<sup>2</sup> ${M} ${a * a}`, `x ${M} ${a}`))}`, `x² ${M} ${a * a} = (x ${M} ${a})(x + ${a}), donc le quotient vaut x + ${a} → <b>${2 * a}</b>.`, 2 * a, 1, `${2 * a}`); });

/* ------------ Dérivation ------------ */
add("der-ln", "der", 1, () => { const a = ri(1, 5), b = ri(1, 4);
  return R(`g(x) = ln(${b} + x<sup>2</sup>). Calculer g'(${a}).`, `g'(x) = 2x/(${b} + x²), donc g'(${a}) = ${2 * a}/${b + a * a} = <b>${F(2 * a, b + a * a)}</b>.`, 2 * a, b + a * a, `diff(log(${b}+x**2),x).subs(x,${a})`); });
add("der-homo", "der", 1, () => { const a = ri(1, 5), b = ri(1, 5), x0 = ri(0, 3); if (a === b) return T.find(t => t.id === "der-homo").g();
  const num = b - a, den = (x0 + b) * (x0 + b);
  return R(`f(x) = ${fr(`x + ${a}`, `x + ${b}`)}. Calculer f'(${x0}).`, `f'(x) = ((x+${b}) ${M} (x+${a}))/(x+${b})² = ${sg(num)}/(x+${b})², donc f'(${x0}) = <b>${F(num, den)}</b>.`, num, den, `diff((x+${a})/(x+${b}),x).subs(x,${x0})`); });
add("der-rac", "der", 1, () => { const s = ri(2, 7), a = ri(1, 9), b = s * s - a;
  return R(`f(x) = √(x + ${a}). Calculer f'(${b}).`, `f'(x) = 1/(2√(x + ${a})), donc f'(${b}) = 1/(2√${s * s}) = 1/${2 * s} = <b>${F(1, 2 * s)}</b>.`, 1, 2 * s, `diff(sqrt(x+${a}),x).subs(x,${b})`); });
add("der-comp", "der", 1, () => { const fa = ri(2, 5), ga = ri(2, 6), gp = ri(2, 5), fp = ri(2, 6), x = ri(1, 4);
  return R(`f et g sont dérivables, g(${x}) = ${fa}, g'(${x}) = ${gp} et f'(${fa}) = ${fp}. Calculer (f∘g)'(${x}).`, `(f∘g)' = g' × (f'∘g), donc (f∘g)'(${x}) = g'(${x}) × f'(g(${x})) = ${gp} × f'(${fa}) = ${gp} × ${fp} = <b>${gp * fp}</b>.`, gp * fp, 1, `${gp * fp}`); });
add("der-leib", "der", 2, () => { const k = ri(2, 3), n = ri(k, k + 5), r = fact(n) / fact(n - k);
  return R(`f(x) = x<sup>${k}</sup> e<sup>x</sup>. Calculer la dérivée ${n}-ième de f en 0.`, `Leibniz : f<sup>(${n})</sup>(0) = ∑ C(${n}, j) (x<sup>${k}</sup>)<sup>(j)</sup>(0) (e<sup>x</sup>)<sup>(${n}−j)</sup>(0). Seul j = ${k} survit : C(${n}, ${k}) × ${k}! × 1 = ${C(n, k)} × ${fact(k)} = <b>${r}</b>.`, r, 1, `diff(x**${k}*exp(x),x,${n}).subs(x,0)`); });
add("der-atan", "der", 1, () => { const a = ri(2, 5), b = ri(1, 3), den = 1 + a * a * b * b;
  return R(`f(x) = arctan(${a}x). Calculer f'(${b}).`, `f'(x) = ${a}/(1 + ${a}²x²), donc f'(${b}) = ${a}/(1 + ${a * a * b * b}) = <b>${F(a, den)}</b>.`, a, den, `diff(atan(${a}*x),x).subs(x,${b})`); });
add("der-inv", "der", 1, () => { const a = ri(1, 6), x0 = ri(1, 4), d = (x0 * x0 + a);
  return R(`f(x) = ${fr(1, `x<sup>2</sup> + ${a}`)}. Calculer f'(${x0}).`, `f'(x) = ${M}2x/(x² + ${a})², donc f'(${x0}) = ${M}${2 * x0}/${d}² = <b>${F(-2 * x0, d * d)}</b>.`, -2 * x0, d * d, `diff(1/(x**2+${a}),x).subs(x,${x0})`); });

/* ------------ Intégration ------------ */
add("int-poly", "int", 1, () => { const a = ri(2, 8), b = ri(1, 8), c = ri(1, 3), p = a * c * c * c * 2 + b * c * c * 3;
  return R(`Calculer ${ip(0, c, `(${a}x<sup>2</sup> + ${b}x) dx`)}`, `Primitive : ${a}x³/3 + ${b}x²/2. Entre 0 et ${c} : ${a} × ${c ** 3}/3 + ${b} × ${c * c}/2 = ${F(a * c ** 3, 3)} + ${F(b * c * c, 2)} = <b>${F(p, 6)}</b>.`, p, 6, `integrate(${a}*x**2+${b}*x,(x,0,${c}))`); });
add("int-lnx", "int", 1, () => { const n = ri(1, 5);
  return R(`Calculer ${ip(1, "e", `${fr(`(ln x)<sup>${n}</sup>`, "x")} dx`)}`, `Avec u = ln x (du = dx/x) : ∫ u<sup>${n}</sup> du de 0 à 1 = 1/${n + 1} = <b>${F(1, n + 1)}</b>.`, 1, n + 1, `Rational(1,${n + 1})`); });
add("int-xp", "int", 1, () => { const n = ri(2, 5), r = (Math.pow(2, n + 1) - 1);
  return R(`Calculer ${ip(0, 1, `x(1 + x<sup>2</sup>)<sup>${n}</sup> dx`)}`, `Primitive : (1 + x²)<sup>${n + 1}</sup>/(2(${n + 1})). Entre 0 et 1 : (2<sup>${n + 1}</sup> ${M} 1)/${2 * (n + 1)} = ${r}/${2 * (n + 1)} = <b>${F(r, 2 * (n + 1))}</b>.`, r, 2 * (n + 1), `integrate(x*(1+x**2)**${n},(x,0,1))`); });
add("int-inv", "int", 1, () => { const a = ri(1, 4), b = a + ri(1, 5);
  return R(`Calculer ${ip(a, b, fr(1, "x<sup>2</sup>") + " dx")}`, `Primitive de 1/x² : ${M}1/x. Entre ${a} et ${b} : ${M}1/${b} + 1/${a} = <b>${F(b - a, a * b)}</b>.`, b - a, a * b, `integrate(1/x**2,(x,${a},${b}))`); });
add("int-impair", "int", 1, () => { const b = ri(1, 4), c = ri(1, 6), p = 2 * c * b * b * b;
  return R(`Calculer ${ip(`${M}${b}`, b, `(x<sup>3</sup> + ${c}x<sup>2</sup>) dx`)}`, `x ↦ x³ est impaire : son intégrale sur [${M}${b}, ${b}] est nulle. Reste ${c}∫ x² = ${c} × 2 × ${b}³/3 = <b>${F(p, 3)}</b>.`, p, 3, `integrate(x**3+${c}*x**2,(x,-${b},${b}))`); });
add("int-exp", "int", 2, () => { const a = ri(1, 3), n = ri(1, 3), r = a * a * 0 + 1;
  const v = (Math.pow(2, n + 1) - 1);
  return R(`Calculer ${ip(0, 1, `(2x + 1)<sup>${n}</sup> dx`)}`, `Primitive : (2x + 1)<sup>${n + 1}</sup>/${2 * (n + 1)}. Entre 0 et 1 : (3<sup>${n + 1}</sup> ${M} 1)/${2 * (n + 1)} = <b>${F(Math.pow(3, n + 1) - 1, 2 * (n + 1))}</b>.`, Math.pow(3, n + 1) - 1, 2 * (n + 1), `integrate((2*x+1)**${n},(x,0,1))`); });

/* ------------ Développements limités ------------ */
add("dl-exp", "dl", 1, () => { const a = ri(2, 4) * pick([1, -1]), k = ri(2, 4), p = Math.pow(a, k), q = fact(k);
  return R(`Calculer le coefficient de x<sup>${k}</sup> dans le DL en 0 de e<sup>${sg(a)}x</sup>`, `e<sup>u</sup> = ∑ u<sup>k</sup>/k! avec u = ${sg(a)}x : le coefficient de x<sup>${k}</sup> est (${sg(a)})<sup>${k}</sup>/${k}! = ${sg(p)}/${q} = <b>${F(p, q)}</b>.`, p, q, `Rational((${a})**${k},${q})`); });
add("dl-sin", "dl", 2, () => { const a = ri(2, 4), p = -a * a * a;
  return R(`Calculer le coefficient de x<sup>3</sup> dans le DL en 0 de sin(${a}x)`, `sin u = u ${M} u³/6 + … avec u = ${a}x : le coefficient de x³ est ${M}${a}³/6 = ${M}${a ** 3}/6 = <b>${F(p, 6)}</b>.`, p, 6, `Rational(-${a}**3,6)`); });
add("dl-cos", "dl", 2, () => { const a = ri(2, 6), p = -a * a;
  return R(`Calculer le coefficient de x<sup>2</sup> dans le DL en 0 de cos(${a}x)`, `cos u = 1 ${M} u²/2 + … avec u = ${a}x : le coefficient de x² est ${M}${a}²/2 = <b>${F(p, 2)}</b>.`, p, 2, `Rational(-${a}**2,2)`); });
add("dl-lim", "dl", 2, () => { const a = ri(2, 5);
  return R(`Calculer ${lm("x→0", fr(`e<sup>${a}x</sup> ${M} 1 ${M} ${a}x`, "x<sup>2</sup>"))}`, `e<sup>u</sup> = 1 + u + u²/2 + o(u²) avec u = ${a}x : le numérateur vaut ${a * a}x²/2 + o(x²), donc la limite est <b>${F(a * a, 2)}</b>.`, a * a, 2, `Rational(${a * a},2)`); });
add("dl-ln", "dl", 2, () => { const a = ri(2, 5);
  return R(`Calculer ${lm("x→0", fr(`ln(1 + ${a}x) ${M} ${a}x`, "x<sup>2</sup>"))}`, `ln(1 + u) = u ${M} u²/2 + o(u²) avec u = ${a}x : le numérateur vaut ${M}${a * a}x²/2 + o(x²), donc la limite est <b>${F(-a * a, 2)}</b>.`, -a * a, 2, `Rational(-${a * a},2)`); });
add("dl-binom", "dl", 2, () => { const [p, q] = pick([[5, 1], [6, 1], [7, 1], [-1, 1], [-2, 1], [-3, 1], [1, 2], [-1, 2], [3, 2]]);
  const al = p / q, num = al * (al - 1) * (al - 2), n3 = Math.round(num * q * q * q) , d3 = 6 * q * q * q;
  return R(`Calculer le coefficient de x<sup>3</sup> dans le DL en 0 de (1 + x)<sup>${F(p, q)}</sup>`, `(1 + x)<sup>α</sup> = 1 + αx + α(α−1)/2 x² + α(α−1)(α−2)/6 x³ + …, avec α = ${F(p, q)} : le coefficient de x³ est α(α−1)(α−2)/6 = <b>${F(n3, d3)}</b>.`, n3, d3, `(Rational(${p},${q})*(Rational(${p},${q})-1)*(Rational(${p},${q})-2))/6`); });

/* ------------ Trigonométrie ------------ */
const COS3 = [[1, 2], [-1, 2], [-1, 1], [-1, 2], [1, 2], [1, 1]];   // cos(kπ/3) pour k = 1…6
add("trig-cos", "trig", 1, () => { const k = ri(1, 17), r = k % 6, [p, q] = r === 0 ? [1, 1] : COS3[r - 1]; const kk = k % 6 === 0 ? 6 : r;
  return R(`Calculer cos(${k === 1 ? "" : k}π/3).`, `On réduit modulo 2π : ${k}π/3 ≡ ${r}π/3 [2π]. Or cos(${r === 0 ? 0 : r + "π/3"}) = ${r === 0 ? 1 : F(p, q)}. Donc <b>${F(p, q)}</b>.`, p, q, `cos(${k}*pi/3)`); });
add("trig-sin", "trig", 1, () => { const k = pick([1, 5, 7, 11, 13, 17, 19, 23, 3, 9, 15]); const th = k * Math.PI / 6, s = Math.round(Math.sin(th) * 2);
  return R(`Calculer sin(${k}π/6).`, `${k >= 12 ? `On se ramène à [0, 2π[ : ${k}π/6 ≡ ${k % 12 === 1 ? "" : k % 12}π/6 [2π]. ` : ""}Valeurs usuelles : sin(π/6) = 1/2, sin(5π/6) = 1/2, sin(7π/6) = ${M}1/2, sin(11π/6) = ${M}1/2, sin(π/2) = 1, sin(3π/2) = ${M}1. Donc <b>${F(s, 2)}</b>.`, s, 2, `sin(${k}*pi/6)`); });
add("trig-dbl", "trig", 1, () => { const [p, q] = pick([[1, 3], [1, 4], [2, 3], [3, 5], [1, 5], [2, 5], [3, 4], [1, 6], [4, 5]]), n = 2 * p * p - q * q;
  return R(`cos x = ${p}/${q}. Calculer cos(2x).`, `cos 2x = 2cos²x ${M} 1 = 2 × ${F(p * p, q * q)} ${M} 1 = <b>${F(n, q * q)}</b>.`, n, q * q, `2*Rational(${p},${q})**2-1`); });
add("trig-sdbl", "trig", 1, () => { const [p, q] = pick([[1, 3], [1, 4], [2, 3], [3, 5], [1, 5], [2, 5], [3, 4], [1, 6], [4, 5]]), n = q * q - 2 * p * p;
  return R(`sin x = ${p}/${q}. Calculer cos(2x).`, `cos 2x = 1 ${M} 2sin²x = 1 ${M} 2 × ${F(p * p, q * q)} = <b>${F(n, q * q)}</b>.`, n, q * q, `1-2*Rational(${p},${q})**2`); });
add("trig-sc", "trig", 2, () => { const k = pick([1, 5, 7, 11]), x = `${k === 1 ? "" : k}π/12`, s = Math.round(Math.sin(k * Math.PI / 6) * 2);
  return R(`Calculer sin(${x}) cos(${x}).`, `sin a cos a = sin(2a)/2, avec 2a = ${k === 1 ? "" : k}π/6 : sin(${k === 1 ? "" : k}π/6) = ${F(s, 2)}, donc le produit vaut <b>${F(s, 4)}</b>.`, s, 4, `sin(${k}*pi/12)*cos(${k}*pi/12)`); });
add("trig-arc", "trig", 1, () => { const L = [["arccos(1/2)", 1, 3, "acos(Rational(1,2))/pi", "cos(π/3) = 1/2 et π/3 ∈ [0, π]"], ["arccos(−1/2)", 2, 3, "acos(-Rational(1,2))/pi", "cos(2π/3) = −1/2 et 2π/3 ∈ [0, π]"], ["arccos(0)", 1, 2, "acos(0)/pi", "cos(π/2) = 0"], ["arccos(−1)", 1, 1, "acos(-1)/pi", "cos π = −1"], ["arcsin(1/2)", 1, 6, "asin(Rational(1,2))/pi", "sin(π/6) = 1/2 et π/6 ∈ [−π/2, π/2]"], ["arcsin(−1/2)", -1, 6, "asin(-Rational(1,2))/pi", "sin(−π/6) = −1/2 et −π/6 ∈ [−π/2, π/2]"], ["arcsin(−1)", -1, 2, "asin(-1)/pi", "sin(−π/2) = −1"], ["arctan(1)", 1, 4, "atan(1)/pi", "tan(π/4) = 1 et π/4 ∈ ]−π/2, π/2["], ["arctan(−1)", -1, 4, "atan(-1)/pi", "tan(−π/4) = −1"]], c = pick(L);
  return R(`${c[0]} est égal à kπ. Calculer k.`, `${c[4]}, donc ${c[0]} = ${c[1] < 0 ? M : ""}${Math.abs(c[1]) === 1 ? "" : Math.abs(c[1])}π${c[2] === 1 ? "" : "/" + c[2]} et k = <b>${F(c[1], c[2])}</b>.`, c[1], c[2], c[3]); });

/* ------------ Nombres complexes ------------ */
add("cplx-mod", "cplx", 1, () => { const n = 2 * ri(2, 6), r = Math.pow(2, n / 2);
  return R(`Calculer |(1 + i)<sup>${n}</sup>|.`, `|z<sup>n</sup>| = |z|<sup>n</sup> avec |1 + i| = √2 : (√2)<sup>${n}</sup> = 2<sup>${n / 2}</sup> = <b>${r}</b>.`, r, 1, `Abs((1+I)**${n})`); });
add("cplx-mod2", "cplx", 1, () => { const [a, b, c] = pick([[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17]]), n = ri(2, 3), r = Math.pow(c, n);
  return R(`Calculer |(${a} + ${b}i)<sup>${n}</sup>|.`, `|${a} + ${b}i| = √(${a}² + ${b}²) = √${c * c} = ${c}, donc |(${a} + ${b}i)<sup>${n}</sup>| = ${c}<sup>${n}</sup> = <b>${r}</b>.`, r, 1, `Abs((${a}+${b}*I)**${n})`); });
add("cplx-inv", "cplx", 2, () => { const a = ri(1, 4), b = ri(1, 4) * pick([1, -1]), re = Math.random() < .5, d = a * a + b * b, num = re ? a : -b;
  return R(`Calculer la partie ${re ? "réelle" : "imaginaire"} de 1/(${a} ${b < 0 ? M : "+"} ${Math.abs(b) === 1 ? "" : Math.abs(b)}i)`, `1/(${a} ${b < 0 ? M : "+"} ${Math.abs(b)}i) = (${a} ${b < 0 ? "+" : M} ${Math.abs(b)}i)/(${a}² + ${b * b}) = (${a} ${b < 0 ? "+" : M} ${Math.abs(b)}i)/${d}. Partie ${re ? "réelle" : "imaginaire"} : <b>${F(num, d)}</b>.`, num, d, `${re ? "re" : "im"}(1/(${a}+${b}*I))`); });
add("cplx-prod", "cplx", 1, () => { const n = ri(3, 9), r = n % 2 ? 1 : -1;
  return R(`Calculer le produit des ${n} solutions complexes de z<sup>${n}</sup> = 1.`, `z<sup>${n}</sup> ${M} 1 = ∏ (z ${M} ω<sub>k</sub>) : le terme constant est ${M}1 = (−1)<sup>${n}</sup> × ∏ ω<sub>k</sub>, donc ∏ ω<sub>k</sub> = (−1)<sup>${n + 1}</sup> = <b>${sg(r)}</b>.`, r, 1, `${r}`); });
add("cplx-pow", "cplx", 2, () => { const n = ri(2, 9), c = Math.round(Math.cos(n * Math.PI / 3) * 2) / 2, r = Math.pow(2, n) * Math.round(Math.cos(n * Math.PI / 3) * 2) / 2;
  return R(`Calculer la partie réelle de (1 + i√3)<sup>${n}</sup>`, `1 + i√3 = 2e<sup>iπ/3</sup>, donc (1 + i√3)<sup>${n}</sup> = 2<sup>${n}</sup> e<sup>${n}iπ/3</sup>. Partie réelle : 2<sup>${n}</sup> cos(${n}π/3) = ${Math.pow(2, n)} × ${F(Math.round(c * 2), 2)} = <b>${sg(r)}</b>.`, r, 1, `re(expand((1+I*sqrt(3))**${n}))`); });
add("cplx-arg", "cplx", 2, () => { const n = ri(1, 13); let p = n, q = 4; p = ((p % 8) + 8) % 8; if (p > 4) p -= 8;
  return R(`Un argument de (1 + i)<sup>${n}</sup> appartenant à ]${M}π, π] est kπ. Calculer k.`, `1 + i = √2 e<sup>iπ/4</sup>, donc (1 + i)<sup>${n}</sup> a pour argument ${n}π/4. On le ramène dans ]−π, π] en retirant un multiple de 2π : k = <b>${F(p, 4)}</b>.`, p, 4, `${p}/Integer(4)`); });

/* ------------ Dénombrement et probabilités ------------ */
add("proba-comb", "proba", 1, () => { const n = ri(8, 14), k = ri(2, 4), r = C(n, k);
  return R(`Calculer C(${n}, ${k}).`, `C(${n}, ${k}) = ${Array.from({length: k}, (_, i) => n - i).join(" × ")} / ${k}! = <b>${r}</b>.`, r, 1, `binomial(${n},${k})`); });
add("proba-union", "proba", 1, () => { const pa = ri(3, 8) * 10, pb = ri(2, 7) * 10, pab = ri(1, Math.min(pa, pb) / 10 - 0) * 10 > Math.min(pa, pb) ? 10 : 10 * ri(1, Math.min(pa, pb) / 10);
  const r = pa + pb - pab;
  return R(`P(A) = ${pa / 100 .toString().replace(".", ",")} ; P(B) = ${pb / 100}`.replace(/(\d)\.(\d)/g, "$1,$2") + ` ; P(A ∩ B) = ${(pab / 100).toString().replace(".", ",")}. Calculer P(A ∪ B).`.replace(/(\d)\.(\d)/g, "$1,$2"),
    `P(A ∪ B) = P(A) + P(B) ${M} P(A ∩ B) = ${pa}/100 + ${pb}/100 ${M} ${pab}/100 = ${r}/100 = <b>${F(r, 100)}</b>.`, r, 100, `Rational(${r},100)`); });
add("proba-unif", "proba", 2, () => { const n = ri(4, 12), w = pick(["E", "V"]);
  const [p, q] = w === "E" ? [n + 1, 2] : [n * n - 1, 12];
  return R(`X suit la loi uniforme sur {1, 2, …, ${n}}. Calculer ${w === "E" ? "E(X)" : "V(X)"}.`, w === "E" ? `E(X) = (1 + ${n})/2 = <b>${F(p, q)}</b>.` : `Pour la loi uniforme sur {1, …, n} : V(X) = (n² ${M} 1)/12 = (${n * n} ${M} 1)/12 = <b>${F(p, q)}</b>.`, p, q, w === "E" ? `Rational(${n + 1},2)` : `Rational(${n * n - 1},12)`); });
add("proba-urne", "proba", 1, () => { const r = ri(3, 7), b = ri(2, 6), n = r + b, p = r * (r - 1), q = n * (n - 1);
  return R(`Une urne contient ${r} boules rouges et ${b} noires. On tire 2 boules simultanément. Probabilité d'obtenir 2 rouges ?`, `P = C(${r}, 2)/C(${n}, 2) = ${C(r, 2)}/${C(n, 2)} = <b>${F(p, q)}</b>.`, p, q, `Rational(binomial(${r},2),binomial(${n},2))`); });
add("proba-tot", "proba", 1, () => { const pa = ri(1, 4) * 10, qa = ri(1, 9) * 10, qb = ri(1, 9) * 10, r = pa * qa + (100 - pa) * qb;
  return R(`P(A) = ${pa}/100, P(B | A) = ${qa}/100 et P(B | non A) = ${qb}/100. Calculer P(B).`, `Probabilités totales : P(B) = P(A)P(B|A) + P(non A)P(B|non A) = ${pa}×${qa}/10000 + ${100 - pa}×${qb}/10000 = ${r}/10000 = <b>${F(r, 10000)}</b>.`, r, 10000, `Rational(${r},10000)`); });
add("proba-anag", "proba", 2, () => { const mots = [["MAMAN", "M, A, A, M, N"], ["BANANE", ""], ["PAPA", ""], ["RADAR", ""], ["ASSASSIN", ""], ["MISSISSIPPI", ""], ["COCO", ""], ["LILLE", ""], ["ANNEE", ""]], w = pick(mots)[0];
  const cnt = {}; for (const c of w) cnt[c] = (cnt[c] || 0) + 1; let r = fact(w.length), d = []; for (const c in cnt) if (cnt[c] > 1) { r /= fact(cnt[c]); d.push(`${cnt[c]}!`); }
  return R(`Combien d'anagrammes (mots avec ou sans sens) du mot « ${w} » existe-t-il ?`, `${w.length} lettres dont certaines se répètent : ${w.length}!${d.length ? " / (" + d.join(" × ") + ")" : ""} = <b>${r}</b>.`, r, 1, `${r}`); });
add("proba-binom", "proba", 1, () => { const n = ri(4, 8), j = ri(1, n - 1);
  return R(`X ~ B(${n} ; 1/2). Calculer P(X = ${j}).`, `P(X = ${j}) = C(${n}, ${j}) (1/2)<sup>${n}</sup> = ${C(n, j)}/${Math.pow(2, n)} = <b>${F(C(n, j), Math.pow(2, n))}</b>.`, C(n, j), Math.pow(2, n), `Rational(binomial(${n},${j}),${Math.pow(2, n)})`); });

/* ------------ Algèbre linéaire ------------ */
add("lin-det", "lin", 1, () => { const n = ri(2, 4), k = ri(2, 3), d = ri(-4, 5) || 3, r = Math.pow(k, n) * d;
  return R(`A ∈ M<sub>${n}</sub>(ℝ) avec det A = ${sg(d)}. Calculer det(${k}A).`, `det(λA) = λ<sup>n</sup> det A (chaque ligne est multipliée par λ). Ici ${k}<sup>${n}</sup> × ${sg(d)} = <b>${sg(r)}</b>.`, r, 1, `${r}`); });
add("lin-ker", "lin", 1, () => { const n = ri(3, 8), p = ri(2, 6), rg = ri(1, Math.min(n, p)), w = pick(["ker", "im"]);
  return R(`f : ℝ<sup>${n}</sup> → ℝ<sup>${p}</sup> est linéaire de rang ${rg}. Calculer dim ${w === "ker" ? "ker f" : "Im f"}.`, w === "ker" ? `Théorème du rang : dim ℝ<sup>${n}</sup> = dim ker f + rg f, donc dim ker f = ${n} ${M} ${rg} = <b>${n - rg}</b>.` : `Par définition, dim Im f = rg f = <b>${rg}</b>.`, w === "ker" ? n - rg : rg, 1, `${w === "ker" ? n - rg : rg}`); });
add("lin-pow", "lin", 2, () => { const a = ri(2, 5), n = ri(5, 12), r = n * a;
  return R(`Calculer le coefficient (1, 2) de A<sup>${n}</sup>, où A = ${mat(2, [1, a, 0, 1])}`, `A = I + N avec N = ${mat(2, [0, a, 0, 0])} et N² = 0. Binôme : A<sup>n</sup> = I + nN, donc le coefficient (1,2) de A<sup>${n}</sup> est ${n} × ${a} = <b>${r}</b>.`, r, 1, `(Matrix([[1,${a}],[0,1]])**${n})[0,1]`); });
add("lin-det2", "lin", 1, () => { const a = ri(-5, 6), b = ri(-5, 6), c = ri(-5, 6), d = ri(-5, 6), r = a * d - b * c;
  return R(`Calculer det ${mat(2, [a, b, c, d])}`, `det = ad ${M} bc = ${sg(a)} × ${sg(d)} ${M} (${sg(b)}) × (${sg(c)}) = <b>${sg(r)}</b>.`, r, 1, `Matrix([[${a},${b}],[${c},${d}]]).det()`); });
add("lin-det3", "lin", 2, () => { const L = Array.from({length: 9}, () => ri(-3, 4)); const [a, b, c, d, e, f, g, h, i] = L, r = a * (e * i - f * h) - b * (d * i - f * g) + c * (d * h - e * g);
  return R(`Calculer det ${mat(3, L)}`, `Développement selon la 1re ligne : ${sg(a)}(${sg(e * i - f * h)}) ${M} (${sg(b)})(${sg(d * i - f * g)}) + (${sg(c)})(${sg(d * h - e * g)}) = <b>${sg(r)}</b>.`, r, 1, `Matrix([[${a},${b},${c}],[${d},${e},${f}],[${g},${h},${i}]]).det()`); });
add("lin-grass", "lin", 1, () => { const n = ri(5, 9), a = ri(2, 4), b = ri(2, 4), k = ri(1, Math.min(a, b) - 1), s = a + b - k;
  return R(`F et G sont des sous-espaces de ℝ<sup>${n + 2}</sup> de dimensions ${a} et ${b}, avec dim(F ∩ G) = ${k}. Calculer dim(F + G).`, `Formule de Grassmann : dim(F + G) = dim F + dim G ${M} dim(F ∩ G) = ${a} + ${b} ${M} ${k} = <b>${s}</b>.`, s, 1, `${s}`); });

/* ------------ Réduction (2e année) ------------ */
add("red-tr", "red", 2, () => { const L = [ri(-3, 4), ri(1, 5), ri(2, 6)], k = ri(2, 3), r = L.reduce((s, x) => s + Math.pow(x, k), 0);
  return R(`A ∈ M<sub>3</sub>(ℝ) est diagonalisable de valeurs propres ${L.map(sg).join(", ")}. Calculer tr(A<sup>${k}</sup>).`, `A = PDP<sup>−1</sup>, donc A<sup>${k}</sup> = PD<sup>${k}</sup>P<sup>−1</sup> et tr(A<sup>${k}</sup>) = ∑ λ<sup>${k}</sup> = ${L.map(x => `(${sg(x)})<sup>${k}</sup>`).join(" + ")} = <b>${sg(r)}</b>.`, r, 1, `${r}`); });
add("red-det", "red", 1, () => { const L = [ri(1, 4), ri(2, 5), ri(-3, 3) || 2], r = L[0] * L[1] * L[2];
  return R(`A ∈ M<sub>3</sub>(ℝ) possède les valeurs propres ${L.map(sg).join(", ")} (comptées avec multiplicité). Calculer det A.`, `Le déterminant est le produit des valeurs propres : ${L.map(sp).join(" × ")} = <b>${sg(r)}</b>.`, r, 1, `${r}`); });
add("red-inv", "red", 1, () => { const a = ri(1, 4), b = ri(1, 5), d = ri(2, 5), det = a * d;
  return R(`Calculer le coefficient (1, 2) de A<sup>−1</sup>, où A = ${mat(2, [a, b, 0, d])}`, `A<sup>−1</sup> = (1/det A) × ${mat(2, [d, -b, 0, a])}, avec det A = ${det}. Le coefficient (1,2) est ${M}${b}/${det} : <b>${F(-b, det)}</b>.`, -b, det, `Matrix([[${a},${b}],[0,${d}]]).inv()[0,1]`); });
add("red-ch", "red", 2, () => { const a = ri(1, 4), b = ri(1, 4), c = ri(1, 3), d = ri(1, 4), t = a + d, det = a * d - b * c;
  return R(`A = ${mat(2, [a, b, c, d])}. On a A² = αA + βI. Calculer β.`, `Cayley-Hamilton : A² ${M} tr(A)·A + det(A)·I = 0, donc A² = ${t}A ${det > 0 ? M : "+"} ${Math.abs(det)}I (car tr A = ${t}, det A = ${sg(det)}). Donc β = <b>${sg(-det)}</b>.`, -det, 1, `-Matrix([[${a},${b}],[${c},${d}]]).det()`); });
add("red-tinv", "red", 2, () => { const L = pick([[1, 2], [2, 3], [1, 3], [2, 5], [3, 4], [1, 4]]), [x, y] = L, p = y + x, q = x * y;
  return R(`A ∈ M<sub>2</sub>(ℝ) a pour valeurs propres ${x} et ${y}. Calculer tr(A<sup>−1</sup>).`, `Les valeurs propres de A<sup>−1</sup> sont 1/${x} et 1/${y}. Donc tr(A<sup>−1</sup>) = 1/${x} + 1/${y} = <b>${F(p, q)}</b>.`, p, q, `Rational(1,${x})+Rational(1,${y})`); });

/* ------------ Espaces euclidiens (2e année) ------------ */
add("euc-norme", "euc", 1, () => { const [a, b, c, n] = pick([[1, 2, 2, 3], [2, 3, 6, 7], [1, 4, 8, 9], [4, 4, 7, 9], [2, 6, 9, 11], [6, 6, 7, 11], [2, 10, 11, 15]]);
  return R(`Calculer la norme euclidienne de (${a}, ${b}, ${c}).`, `‖x‖ = √(${a}² + ${b}² + ${c}²) = √(${a * a + b * b + c * c}) = <b>${n}</b>.`, n, 1, `sqrt(${a * a + b * b + c * c})`); });
add("euc-pyth", "euc", 1, () => { const [a, b, n] = pick([[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17], [9, 12, 15], [7, 24, 25]]), w = pick(["+", "−"]);
  return R(`x et y sont orthogonaux dans un espace euclidien, avec ‖x‖ = ${a} et ‖y‖ = ${b}. Calculer ‖x ${w} y‖.`, `Pythagore (⟨x,y⟩ = 0) : ‖x ${w} y‖² = ‖x‖² + ‖y‖² = ${a * a} + ${b * b} = ${n * n}, donc ‖x ${w} y‖ = <b>${n}</b>.`, n, 1, `${n}`); });
add("euc-perp", "euc", 1, () => { const n = ri(4, 9), d = ri(1, n - 1);
  return R(`F est un sous-espace de dimension ${d} de ℝ<sup>${n}</sup>. Calculer dim F<sup>⊥</sup>.`, `ℝ<sup>${n}</sup> = F ⊕ F<sup>⊥</sup>, donc dim F<sup>⊥</sup> = ${n} ${M} ${d} = <b>${n - d}</b>.`, n - d, 1, `${n - d}`); });
add("euc-ps", "euc", 1, () => { const u = [ri(-3, 4), ri(-3, 4), ri(-3, 4)], v = [ri(-3, 4), ri(-3, 4), ri(-3, 4)], r = u[0] * v[0] + u[1] * v[1] + u[2] * v[2];
  return R(`Calculer le produit scalaire canonique ⟨(${u.map(sg).join(", ")}), (${v.map(sg).join(", ")})⟩.`, `⟨u, v⟩ = ${u.map((x, i) => `${sg(x)}×(${sg(v[i])})`).join(" + ")} = <b>${sg(r)}</b>.`, r, 1, `${r}`); });
add("euc-proj", "euc", 2, () => { const a = ri(1, 5), b = ri(1, 5), c = ri(1, 3), d = ri(1, 3), ps = a * c + b * d, nn = c * c + d * d;
  return R(`Le projeté orthogonal de x = (${a}, ${b}) sur la droite Vect(u), avec u = (${c}, ${d}), s'écrit λu. Calculer λ.`, `λ = ⟨x, u⟩/‖u‖² = (${a}×${c} + ${b}×${d})/(${c}² + ${d}²) = ${ps}/${nn} = <b>${F(ps, nn)}</b>.`, ps, nn, `Rational(${ps},${nn})`); });

/* ------------ Séries (2e année) ------------ */
add("ser-geom", "ser", 1, () => { const [p, q] = pick([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5]]), k = ri(0, 2);
  const val = [q, q - p], num = q, den = q - p, mult = Math.pow(p, k) , nn = k === 0 ? q : mult * q, dd = (k === 0 ? 1 : Math.pow(q, k)) * (q - p);
  return R(`Calculer ${sum(`n=${k}`, "+∞", `(${F(p, q)})<sup>n</sup>`)}`, `Série géométrique de raison ${F(p, q)} (|raison| &lt; 1) : ∑<sub>n≥${k}</sub> r<sup>n</sup> = r<sup>${k}</sup>/(1 ${M} r) = ${F(Math.pow(p, k), Math.pow(q, k))} × ${F(q, q - p)} = <b>${F(nn / (k === 0 ? 1 : 1), dd)}</b>.`, nn, dd, `Rational(${p},${q})**${k}/(1-Rational(${p},${q}))`); });
add("ser-tel", "ser", 2, () => { const k = ri(1, 4); let h = 0; for (let i = 1; i <= k; i++) h += 1 / i; const H = [[1, 1], [3, 2], [11, 6], [25, 12]][k - 1];
  return R(`Calculer ${sum("n=1", "+∞", fr(1, `n(n + ${k})`))}`, `1/(n(n+${k})) = (1/${k})(1/n ${M} 1/(n+${k})) : la somme télescope en (1/${k})(${k === 1 ? "1" : k === 2 ? "1 + 1/2" : `1 + 1/2 + … + 1/${k}`}) = (1/${k}) × ${F(H[0], H[1])} = <b>${F(H[0], H[1] * k)}</b>.`, H[0], H[1] * k, `Sum(Rational(1,n*(n+${k})),(n,1,oo)).doit()`); });
add("ser-nrn", "ser", 2, () => { const [p, q] = pick([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 5]]), num = p * q, den = (q - p) * (q - p);
  return R(`Calculer ${sum("n=1", "+∞", `n(${F(p, q)})<sup>n</sup>`)}`, `∑<sub>n≥1</sub> n r<sup>n</sup> = r/(1 ${M} r)² pour |r| &lt; 1. Avec r = ${F(p, q)} : ${F(p, q)} / (${F(q - p, q)})² = <b>${F(num, den)}</b>.`, num, den, `Sum(n*Rational(${p},${q})**n,(n,1,oo)).doit()`); });
add("ser-rayon", "ser", 1, () => { const a = ri(2, 6), w = pick([0, 1]), r = w === 0 ? [1, a] : [1, a];
  return R(`Calculer le rayon de convergence de la série entière ${sum("n=1", "+∞", `${fr(`${a}<sup>n</sup>`, "n<sup>2</sup>")} x<sup>n</sup>`)}`, `Règle de d'Alembert : |a<sub>n+1</sub>/a<sub>n</sub>| = ${a} × n²/(n+1)² → ${a}, donc R = 1/${a} = <b>${F(1, a)}</b>.`, 1, a, `Rational(1,${a})`); });
add("ser-rayon2", "ser", 2, () => { const s = ri(2, 5), a = s * s;
  return R(`Calculer le rayon de convergence de la série entière ${sum("n=0", "+∞", `${a}<sup>n</sup> x<sup>2n</sup>`)}`, `C'est ∑ (${a}x²)<sup>n</sup>, géométrique de raison ${a}x² : convergente ssi ${a}x² &lt; 1, soit |x| &lt; 1/√${a} = 1/${s}. Donc R = <b>${F(1, s)}</b>.`, 1, s, `Rational(1,${s})`); });

/* ------------ Intégrales généralisées (2e année) ------------ */
add("intg-gam", "intg", 2, () => { const k = ri(1, 4), a = ri(1, 3), r = fact(k), d = Math.pow(a, k + 1);
  return R(`Calculer ${ip(0, "+∞", `x<sup>${k === 1 ? "" : k}</sup> e<sup>${M}${a === 1 ? "" : a}x</sup> dx`)}`.replace("x<sup></sup>", "x"), `Avec t = ${a === 1 ? "x" : a + "x"} : ∫ x<sup>${k}</sup> e<sup>${M}${a}x</sup> dx = Γ(${k + 1})/${a}<sup>${k + 1}</sup> = ${k}!/${d} = <b>${F(r, d)}</b>.`, r, d, `factorial(${k})/Integer(${d})`); });
add("intg-riem0", "intg", 2, () => { const [p, q] = pick([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 5]]);
  return R(`Calculer ${ip(0, 1, `${fr(1, `x<sup>${p}/${q}</sup>`)} dx`)}`, `Intégrale de Riemann en 0 avec α = ${F(p, q)} &lt; 1 : convergente, de valeur [x<sup>1−α</sup>/(1−α)] = 1/(1 ${M} ${F(p, q)}) = <b>${F(q, q - p)}</b>.`, q, q - p, `Rational(${q},${q - p})`); });
add("intg-riem", "intg", 1, () => { const a = ri(2, 6);
  return R(`Calculer ${ip(1, "+∞", `${fr(1, `x<sup>${a}</sup>`)} dx`)}`, `Intégrale de Riemann en +∞ avec α = ${a} &gt; 1 : [${M}x<sup>${M}${a - 1}</sup>/${a - 1}] de 1 à +∞ = <b>${F(1, a - 1)}</b>.`, 1, a - 1, `Rational(1,${a - 1})`); });
add("intg-xg", "intg", 2, () => { const a = ri(1, 4);
  return R(`Calculer ${ip(0, "+∞", `x e<sup>${M}${a === 1 ? "" : a}x<sup>2</sup></sup> dx`)}`, `Primitive : ${M}e<sup>${M}${a}x²</sup>/${2 * a}. Entre 0 et +∞ : 0 ${M} (${M}1/${2 * a}) = <b>${F(1, 2 * a)}</b>.`, 1, 2 * a, `Rational(1,${2 * a})`); });
add("intg-lim", "intg", 2, () => { const a = ri(1, 5);
  return R(`Calculer ${lm("n→+∞", `n ${ip(0, 1, `x<sup>${a === 1 ? "" : a}n</sup> dx`)}`)}`, `∫<sub>0</sub><sup>1</sup> x<sup>${a}n</sup> dx = 1/(${a}n + 1), donc n/(${a}n + 1) → <b>${F(1, a)}</b>.`, 1, a, `Rational(1,${a})`); });

/* ------------ Équations différentielles (2e année) ------------ */
add("ed-lin1", "ed", 1, () => { const k = pick([1, 2, 3, -1, -2]), c = ri(1, 4), b = pick([2, 3]), n = c * Math.pow(b, k);
  return R(`y' = ${sg(k)}y avec y(0) = ${c}. Calculer y(ln ${b}).`, `y(x) = ${c}e<sup>${sg(k)}x</sup>, donc y(ln ${b}) = ${c} × e<sup>${sg(k)} ln ${b}</sup> = ${c} × ${b}<sup>${sg(k)}</sup> = <b>${F(n < 1 ? c : n, 1)}</b>.`.replace(/<b>.*<\/b>/, `<b>${k < 0 ? F(c, Math.pow(b, -k)) : F(n, 1)}</b>`), k < 0 ? c : n, k < 0 ? Math.pow(b, -k) : 1, `${c}*Rational(${b})**(${k})`); });
add("ed-cst", "ed", 1, () => { const b = ri(2, 6), m = ri(1, 4) * b, c = ri(0, 5), n = ri(2, 3);
  return R(`y' = ${M}y + ${m}, y(0) = ${c}. Calculer la limite de y(x) quand x → +∞.`, `Solution : y(x) = ${m} + (${c} ${M} ${m})e<sup>${M}x</sup>. Comme e<sup>−x</sup> → 0, y(x) → <b>${m}</b>.`, m, 1, `${m}`); });
add("ed-y2", "ed", 1, () => { const a = ri(2, 6), m = ri(1, 5) * a * pick([1, -1]), w = ri(0, 1);
  return R(`Trouver la solution constante de y'' + ${a}y = ${sg(m)}.`, `Si y est constante, y'' = 0 : ${a}y = ${sg(m)}, donc y = <b>${F(m, a)}</b>.`, m, a, `Rational(${m},${a})`); });
add("ed-xy", "ed", 3, () => { const a = ri(1, 6), b = ri(1, 7), x = ri(2, 4), n = a * x + b - a;
  return R(`x y' + y = ${a} sur ]0, +∞[ avec y(1) = ${b}. Calculer y(${x}).`, `xy' + y = (xy)' = ${a}, donc xy = ${a === 1 ? "" : a}x + K. En x = 1 : ${b} = ${a} + K, K = ${b - a}. Ainsi y(${x}) = (${a} × ${x} + ${sp(b - a)})/${x} = <b>${F(n, x)}</b>.`, n, x, `Rational(${n},${x})`); });
add("ed-cond", "ed", 1, () => { const s = ri(2, 6), p = ri(1, 4), u = ri(1, 5), v = ri(-3, 4), r = s * v - p * u;
  return R(`y'' ${M} ${s}y' + ${p}y = 0 avec y(0) = ${u} et y'(0) = ${sg(v)}. Calculer y''(0).`, `L'équation donne y'' = ${s}y' ${M} ${p}y. En 0 : y''(0) = ${s} × ${sg(v)} ${M} ${p} × ${u} = <b>${sg(r)}</b>.`, r, 1, `${r}`); });

/* ------------ Probabilités discrètes (2e année) ------------ */
add("vad-geo", "vad", 1, () => { const k = ri(2, 9), w = pick(["E", "V"]), r = w === "E" ? k : k * (k - 1);
  return R(`X suit la loi géométrique de paramètre 1/${k} (rang du premier succès). Calculer ${w === "E" ? "E(X)" : "V(X)"}.`, w === "E" ? `E(X) = 1/p = <b>${k}</b>.` : `V(X) = (1 ${M} p)/p² = (1 ${M} 1/${k}) × ${k}² = ${k * (k - 1)}/${k} × ${k} = <b>${r}</b>.`, r, 1, `${r}`); });
add("vad-poi", "vad", 2, () => { const l = ri(2, 7);
  return R(`X suit la loi de Poisson de paramètre ${l}. Calculer E(X(X ${M} 1)).`, `E(X(X−1)) = ∑ k(k−1) e<sup>−λ</sup>λ<sup>k</sup>/k! = λ² ∑<sub>k≥2</sub> e<sup>−λ</sup>λ<sup>k−2</sup>/(k−2)! = λ² = <b>${l * l}</b>.`, l * l, 1, `${l * l}`); });
add("vad-gen", "vad", 2, () => { const n = ri(3, 8), r = n * (n - 1);
  return R(`X suit la loi binomiale B(${n} ; 1/2) et G(t) = E(t<sup>X</sup>) = ((1 + t)/2)<sup>${n}</sup>. Calculer G''(1).`, `G''(1) = E(X(X ${M} 1)). Ici G''(t) = ${n}(${n} ${M} 1)/4 × ((1+t)/2)<sup>${n - 2}</sup>, donc G''(1) = ${r}/4 = <b>${F(r, 4)}</b>.`, r, 4, `diff(((1+t)/2)**${n},t,2).subs(t,1)`); });
add("vad-coll", "vad", 3, () => { const n = ri(2, 5); let p = 0, q = 1; for (let i = 1; i <= n; i++) { p = p * i + q; q = q * i; } const num = p * n, den = q, g = gcd(num, den);
  return R(`On collectionne ${n} vignettes différentes, chaque paquet en contenant une au hasard (équiprobable). Calculer l'espérance du nombre de paquets à acheter pour les avoir toutes.`, `Temps d'attente : lorsqu'on possède déjà j vignettes, le nombre de paquets suit une loi géométrique de paramètre (${n} ${M} j)/${n}. D'où E = ${n}(1/${n} + … + 1/2 + 1/1) = ${n} × (1 + 1/2${n > 2 ? " + … + 1/" + n : ""}) = ${n} × ${F(p, q)} = <b>${F(num, den)}</b>.`, num, den, `${n}*sum(Rational(1,i) for i in range(1,${n + 1}))`); });
add("vad-markov", "vad", 2, () => { const m = ri(2, 6), a = m + ri(2, 8);
  return R(`X est une variable positive d'espérance ${m}. Quelle est la meilleure majoration de P(X ≥ ${a}) donnée par l'inégalité de Markov ?`, `Markov : P(X ≥ a) ≤ E(X)/a = ${m}/${a} = <b>${F(m, a)}</b>.`, m, a, `Rational(${m},${a})`); });
add("vad-tch", "vad", 2, () => { const v = ri(2, 9), t = ri(2, 5), r = v;
  return R(`X a une variance égale à ${v}. Majorer P(|X ${M} E(X)| ≥ ${t}) avec l'inégalité de Bienaymé-Tchebychev.`, `P(|X − E(X)| ≥ t) ≤ V(X)/t² = ${v}/${t * t} = <b>${F(v, t * t)}</b>.`, v, t * t, `Rational(${v},${t * t})`); });

/* ------------ Calcul différentiel (2e année) ------------ */
add("dif-crit", "dif", 2, () => { const a = ri(1, 6) * 2, b = ri(1, 6) * 2, v = -(a * a + b * b) / 4;
  return R(`f(x, y) = x<sup>2</sup> + y<sup>2</sup> ${M} ${a}x + ${b}y a un unique point critique. Calculer la valeur de f en ce point.`, `∂<sub>x</sub>f = 2x ${M} ${a} = 0 et ∂<sub>y</sub>f = 2y + ${b} = 0 donnent (${a / 2}, ${M}${b / 2}). Alors f = ${(a * a) / 4} + ${(b * b) / 4} ${M} ${a * a / 2} ${M} ${b * b / 2} = <b>${sg(v)}</b>.`, v, 1, `${v}`); });
add("dif-dir", "dif", 2, () => { const a = ri(1, 4), b = ri(1, 4), r = 6 * a * b + 4 * a * a;
  return R(`Calculer la dérivée de f(x, y) = x<sup>2</sup>y en (${a}, ${b}) dans la direction du vecteur unitaire u = (3/5, 4/5).`, `∇f = (2xy, x²) = (${2 * a * b}, ${a * a}) en (${a}, ${b}). D<sub>u</sub>f = ⟨∇f, u⟩ = ${2 * a * b} × 3/5 + ${a * a} × 4/5 = <b>${F(r, 5)}</b>.`, r, 5, `Rational(${r},5)`); });
add("dif-hess", "dif", 2, () => { const a = ri(1, 5), b = ri(1, 4), r = 4 * b - a * a;
  return R(`f(x, y) = x<sup>2</sup> + ${a}xy + ${b}y<sup>2</sup>. Calculer le déterminant de sa matrice hessienne.`, `Hessienne : ${mat(2, [2, a, a, 2 * b])} (dérivées secondes constantes), de déterminant 2 × ${2 * b} ${M} ${a}² = <b>${sg(r)}</b>.`, r, 1, `${r}`); });
add("dif-partiel", "dif", 1, () => { const a = ri(2, 4), b = ri(2, 4), x = ri(1, 3), y = ri(1, 3), r = a * Math.pow(x, a - 1) * Math.pow(y, b);
  return R(`f(x, y) = x<sup>${a}</sup>y<sup>${b}</sup>. Calculer ∂f/∂x en (${x}, ${y}).`, `∂f/∂x = ${a}x<sup>${a - 1}</sup>y<sup>${b}</sup>, donc en (${x}, ${y}) : ${a} × ${x ** (a - 1)} × ${y ** b} = <b>${r}</b>.`, r, 1, `diff(x**${a}*y**${b},x).subs({x:${x},y:${y}})`); });

if (typeof window !== "undefined") window.GEN_CPGE = T;
if (typeof module !== "undefined") module.exports = T;
})();
