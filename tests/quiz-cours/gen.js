/* Génère outils-interactifs/quiz-cours.html pour chaque séquence de data-*.js et ajoute le lien dans Outils.
   Idempotent. Lancer depuis la racine du dépôt : node tests/quiz-cours/gen.js */
const fs=require("fs"),path=require("path");
const NIV={"6eme":{n:"6",col:"#2563eb",col2:"#1e3a8a",soft:"#e6eeff",bg:"#f7f9ff",line:"#d6e0f5",ink:"#15203a",muted:"#5b6782",dsoft:"#1b2a47",dbg:"#0f1522",dcard:"#172033",dline:"#2c3a55",dink:"#e8eefb",dmuted:"#a3b0c8",dacc:"#7aa5ff",dacc2:"#a9c4ff"},
           "3eme":{n:"3",col:"#c026d3",col2:"#701a75",soft:"#fbe6fd",bg:"#fdf7fe",line:"#ecd5f0",ink:"#2a1530",muted:"#6b5873",dsoft:"#3a1740",dbg:"#170e1a",dcard:"#221626",dline:"#43294a",dink:"#f6eaf8",dmuted:"#bfa9c6",dacc:"#e879f9",dacc2:"#f5d0fe"}};
const V=require("crypto").createHash("md5").update(fs.readFileSync("ressources/outils/quiz-cours.js")).digest("hex").slice(0,8); // change à chaque modif du moteur : évite le cache
const esc=s=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;");
function page(niv,s){const c=NIV[niv];
  const data=JSON.stringify({key:niv+"-"+s.dir.slice(0,2),q:s.q}).replace(/</g,"\\u003c");
  return `<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Quiz de cours : ${esc(s.titre)}</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;700&family=Inter:wght@400;500;600&display=swap">
<style>
:root{--acc:${c.col};--acc2:${c.col2};--soft:${c.soft};--bg:${c.bg};--card:#fff;--ink:${c.ink};--muted:${c.muted};--line:${c.line};
  --ok:#15803d;--oksoft:#dcfce7;--bad:#b91c1c;--badsoft:#fee2e2;color-scheme:light}
@media (prefers-color-scheme:dark){:root{--acc:${c.dacc};--acc2:${c.dacc2};--soft:${c.dsoft};--bg:${c.dbg};--card:${c.dcard};--ink:${c.dink};--muted:${c.dmuted};--line:${c.dline};
  --ok:#4ade80;--oksoft:#0f2e1b;--bad:#f87171;--badsoft:#3a1414;color-scheme:dark}}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.55 Inter,system-ui,sans-serif}
.wrap{max-width:820px;margin:0 auto;padding:10px 16px 40px}
header.hero{background:linear-gradient(135deg,${c.col},${c.col2});color:#fff;border-radius:18px;padding:10px 16px;position:relative;overflow:hidden}
.eyebrow{font:600 .68rem "Space Grotesk",sans-serif;letter-spacing:.08em;text-transform:uppercase;opacity:.9}
h1{font:700 clamp(1.15rem,3.4vw,1.5rem)/1.1 "Space Grotesk",sans-serif;margin:2px 0 2px}
header.hero p{margin:0;font-size:.78rem;line-height:1.3;opacity:.95}
.fsbtn{position:absolute;top:8px;right:10px;background:rgba(255,255,255,.18);color:#fff;border:1.5px solid rgba(255,255,255,.6);border-radius:10px;padding:3px 10px;font:600 12px Inter,system-ui,sans-serif;cursor:pointer}
.bar{display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin:10px 0 6px}
.tab{border:1.5px solid var(--line);background:var(--card);color:var(--ink);border-radius:999px;padding:6px 14px;font:600 .9rem Inter,sans-serif;cursor:default}
.tab .n{margin-left:6px;font-variant-numeric:tabular-nums;font-weight:500}
.tab.good{background:var(--oksoft);border-color:var(--ok);color:var(--ok)}.tab.low{background:var(--badsoft);border-color:var(--bad);color:var(--bad)}
.score{margin-left:auto;font:700 .95rem "Space Grotesk",sans-serif;color:var(--muted)}.sok{color:var(--ok)}.sko{color:var(--bad)}
.pb{height:8px;border-radius:99px;background:var(--line);overflow:hidden;margin-bottom:12px}.pb i{display:block;height:100%;width:0;background:var(--acc);transition:width .3s}
.card{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:16px 18px;margin-bottom:12px}
.num{font:700 .85rem "Space Grotesk",sans-serif;letter-spacing:.05em;text-transform:uppercase;color:var(--acc2);margin:0 0 6px}
.enonce{font-weight:600;font-size:1.1rem;margin:0 0 12px}
.choix{display:flex;flex-direction:column;gap:8px}
.ch{display:flex;gap:10px;align-items:center;text-align:left;border:1.5px solid var(--line);background:var(--bg);color:var(--ink);border-radius:10px;padding:10px 14px;font:500 1rem Inter,sans-serif;cursor:pointer}
.ch b{flex:none;width:1.6em;height:1.6em;border-radius:50%;background:var(--soft);color:var(--acc2);display:grid;place-items:center;font:700 .85rem "Space Grotesk",sans-serif}
.ch:hover:not(:disabled){border-color:var(--acc)}.ch.sel{border-color:var(--acc);background:var(--soft)}
.ch.bon{background:var(--oksoft);border-color:var(--ok);color:var(--ok)}.ch.faux{background:var(--badsoft);border-color:var(--bad);color:var(--bad)}.ch:disabled{cursor:default}
.btn{border:1.5px solid var(--acc);background:var(--acc);color:#fff;border-radius:8px;padding:8px 18px;font:600 1rem Inter,sans-serif;cursor:pointer;margin-top:12px}.btn:disabled{opacity:.45;cursor:not-allowed}
.btn:focus-visible,.ch:focus-visible{outline:3px solid var(--acc);outline-offset:2px}
.msg{border-radius:10px;padding:8px 12px;margin:12px 0 6px;font-weight:600}.msg.ok{background:var(--oksoft);color:var(--ok)}.msg.ko{background:var(--badsoft);color:var(--bad)}
.expl{background:var(--soft);border-radius:10px;padding:8px 12px;font-size:.95rem}
.ang{position:relative;display:inline-block;white-space:nowrap;margin-top:.35em}.ang::before{content:"";position:absolute;left:-.05em;right:-.05em;top:-.28em;height:.3em;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 20' preserveAspectRatio='none'%3E%3Cpath d='M2 18 L50 3 L98 18' fill='none' stroke='%23888' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' vector-effect='non-scaling-stroke'/%3E%3C/svg%3E") center/100% 100% no-repeat;filter:brightness(0);}
@media (prefers-color-scheme:dark){.ang::before{filter:brightness(0) invert(1)}}
.tvw{overflow-x:auto;margin:8px 0}.tv{border-collapse:collapse;font-weight:500;font-variant-numeric:tabular-nums}.tv th,.tv td{border:1.5px solid var(--acc);padding:3px 6px;font-size:.92rem;text-align:center;white-space:nowrap}.tv th{background:var(--soft);color:var(--acc2)}
.fr{display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;font-size:.92em;margin:0 3px;line-height:1.25}.fr>span:first-child{border-bottom:1.5px solid currentColor;padding:0 4px}
.total{font:700 2.4rem "Space Grotesk",sans-serif}.total.good{color:var(--ok)}.total.low{color:var(--bad)}
ul.rev{list-style:none;padding:0;margin:0}ul.rev li{display:flex;gap:10px;padding:8px 0;border-top:1px solid var(--line)}ul.rev li:first-child{border-top:0}
.mk{flex:none;font-weight:700}li.ok .mk{color:var(--ok)}li.ko .mk{color:var(--bad)}.bonne{color:var(--ok);font-weight:600;margin-top:2px}
[hidden]{display:none!important}
html:fullscreen{overflow:auto}html:fullscreen .wrap{max-width:1100px}
</style>
</head>
<body>
<div class="wrap">
<header class="hero">
  <button class="fsbtn" id="fsbtn" type="button" title="Plein écran (touche F)">⛶ Plein écran</button>
  <div class="eyebrow">${c.n}<sup>e</sup> · quiz de cours</div>
  <h1>${esc(s.titre)}</h1>
  <p>10 questions du cours. Réponse définitive, corrigé tout de suite. Entrée valide ; touches 1 à 4 pour choisir.</p>
</header>
<div class="bar"><span class="tab" id="tab">Quiz<span class="n"></span></span><span class="score" id="score"></span></div>
<div class="pb"><i id="prog"></i></div>
<section class="card" id="jeu">
  <p class="num" id="num"></p>
  <p class="enonce" id="enonce"></p>
  <div class="choix" id="choix" role="group" aria-label="Réponses"></div>
  <div id="retour" aria-live="polite"></div>
  <button class="btn" id="val" type="button">Valider</button><button class="btn" id="suiv" type="button" hidden>Question suivante ▶</button>
</section>
<section id="fin" hidden>
  <div class="card"><p class="num">Mon score</p><div class="total" id="total"></div><p id="bilan" style="margin:6px 0 0"></p>
    <button class="btn" id="again" type="button">Nouvelle série</button></div>
  <div class="card"><p class="num">Mes réponses</p><ul class="rev" id="rev"></ul></div>
</section>
</div>
<script>window.QUIZ=${data};</script>
<script src="../../../ressources/outils/scores.js"></script>
<script src="../../../ressources/outils/quiz-cours.js?v=${V}"></script>
</body>
</html>
`;}
const LINK='<li><a href="outils-interactifs/quiz-cours.html" target="_blank" rel="noopener"><span>Quiz de cours</span><span class="kind">Quiz</span></a></li>';
for(const niv of ["6eme","3eme"]){
  for(const s of require("./data-"+niv+".js")){
    const d=path.join(niv,s.dir);
    fs.writeFileSync(path.join(d,"outils-interactifs","quiz-cours.html"),page(niv,s));
    const f=path.join(d,"index.html");let h=fs.readFileSync(f,"utf8");
    if(h.includes("outils-interactifs/quiz-cours.html"))continue;
    const m='id="outils">';const i=h.indexOf(m);if(i<0)throw new Error("pas de rubrique Outils : "+f);
    const u=h.indexOf('<ul class="res-list">',i);if(u<0)throw new Error("pas de liste Outils : "+f);
    const at=u+'<ul class="res-list">'.length;
    fs.writeFileSync(f,h.slice(0,at)+LINK+h.slice(at));
  }
}

/* Quiz par niveau : toutes les questions des séquences disponibles, nombre de questions au choix. */
const CSS=`
.setup{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:16px 18px;margin:12px 0}
.setup h2{font:700 1rem "Space Grotesk",sans-serif;margin:0 0 8px;color:var(--acc2)}
.setup label.sq{display:flex;gap:8px;align-items:center;padding:3px 0}
.setup .nb{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.setup .nb button{border:1.5px solid var(--line);background:var(--bg);color:var(--ink);border-radius:999px;padding:6px 14px;font:600 .95rem Inter,sans-serif;cursor:pointer}
.setup .nb button.on{border-color:var(--acc);background:var(--soft);color:var(--acc2)}
.setup input[type=number]{width:5em;padding:6px 8px;border:1.5px solid var(--line);border-radius:8px;background:var(--bg);color:var(--ink);font:600 1rem Inter,sans-serif}
.setup .lien{background:none;border:0;color:var(--acc2);text-decoration:underline;cursor:pointer;font:inherit;padding:0 6px}
body.setupmode .bar,body.setupmode .pb,body.setupmode #jeu,body.setupmode #fin{display:none}
body:not(.setupmode) #setup{display:none}`;
function pageNiveau(niv,list){
  const t={ "6eme":"6ème","3eme":"3ème"}[niv];
  const extra=require("./data-extra-"+niv+".js"),pool=[];
  list.forEach((s,i)=>s.q.concat(extra[s.dir]).forEach(q=>pool.push([i,q])));
  const seqs=list.map(s=>s.titre);
  let h=page(niv,{dir:"niveau",titre:"Quiz "+t,q:[]});
  h=h.replace(/\.\.\/\.\.\/\.\.\/ressources/g,"../ressources")
     .replace("<title>Quiz de cours : Quiz "+t+"</title>","<title>Quiz "+t+" : toutes les séquences disponibles</title>")
     .replace("quiz de cours</div>","quiz du niveau</div>")
     .replace("<h1>Quiz "+t+"</h1>","<h1>Quiz "+t+" : toutes les séquences disponibles</h1>")
     .replace(/<p>10 questions du cours\./,"<p>Tu choisis les séquences et le nombre de questions.")
     .replace("</style>",CSS+"\n</style>").replace("<body>",'<body class="setupmode">')
     .replace('<div class="bar">',`<section class="setup" id="setup">
  <h2>1. Séquences</h2><div id="seqs"></div>
  <h2 style="margin-top:12px">2. Nombre de questions <span id="dispo" style="font-weight:500;color:var(--muted)"></span></h2>
  <div class="nb" id="nb"></div>
  <button class="btn" id="go" type="button">Commencer</button>
</section>
<div class="bar">`);
  h=h.replace(/<script>window\.QUIZ=[\s\S]*?<\/script>\n<script src="..\/ressources\/outils\/scores.js"><\/script>\n<script src="[^"]*"><\/script>/,
`<script>window.POOL=${JSON.stringify({seqs,pool,key:niv}).replace(/</g,"\\u003c")};</script>
<script src="../ressources/outils/scores.js"></script>
<script src="../ressources/outils/quiz-niveau.js?v=${V}"></script>`);
  return h;
}
for(const niv of ["6eme","3eme"])
  fs.writeFileSync(path.join(niv,"quiz-niveau.html"),pageNiveau(niv,require("./data-"+niv+".js")));
for(const niv of ["6eme","3eme"]){
  const f=niv+".html";let h=fs.readFileSync(f,"utf8");
  if(h.includes('href="'+niv+'/quiz-niveau.html"'))continue;
  const t=niv==="6eme"?"6ème":"3ème";
  const band=`<a class="cm-band" href="${niv}/quiz-niveau.html" aria-label="Quiz ${t} : choisis le nombre de questions"><span class="cm-eq" aria-hidden="true">QCM <span class="cm-q">?</span></span><span class="cm-txt"><b><span aria-hidden="true">❓</span> Quiz ${t}</b><span>Questions de cours de toutes les séquences disponibles : tu choisis le nombre.</span></span><span class="cm-go"><span class="cm-go-t">C'est parti </span>→</span></a>\n`;
  const m='<div class="wrap-commun">';if(!h.includes(m))throw new Error("pas de wrap-commun : "+f);
  fs.writeFileSync(f,h.replace(m,band+m));
}
