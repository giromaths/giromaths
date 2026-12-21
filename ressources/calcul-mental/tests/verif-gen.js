// Tire N fois chaque modèle de prepa-gen.js et écrit les questions en JSON (vérifié ensuite par verif-gen.py)
const T = require("../prepa-gen.js"), N = +process.argv[2] || 300, out = [];
for (const t of T) { const vus = new Set(); for (let i = 0; i < N; i++) { const q = t.g(); out.push({id: t.id, h: q.h, m: q.m, a: q.a, v: q.v}); vus.add(q.h); } out.find(o => o.id === t.id).distincts = vus.size; }
console.log(JSON.stringify(out));
