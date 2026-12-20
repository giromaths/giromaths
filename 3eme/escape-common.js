/* Outils communs aux deux escape games 3e : nombres personnels (code élève), indices du code final, récompense. */
"use strict";
const EG=(()=>{
const AL="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const q=new URLSearchParams(location.search);
let code=(q.get("e")||"").toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,8);
if(!code){try{code=sessionStorage.getItem("eg-code")||""}catch(e){}}
if(!code){code=Array.from({length:5},()=>AL[Math.random()*AL.length|0]).join("")}
try{sessionStorage.setItem("eg-code",code)}catch(e){}
const prof=q.has("prof");
function h32(s){let h=1779033703^s.length;for(let i=0;i<s.length;i++){h=Math.imul(h^s.charCodeAt(i),3432918353);h=h<<13|h>>>19}return()=>{h=Math.imul(h^h>>>16,2246822507);h=Math.imul(h^h>>>13,3266489909);return(h^=h>>>16)>>>0}}
function rng(s){let a=h32(code+":"+s)();return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const ri=(r,a,b)=>a+Math.floor(r()*(b-a+1));
const pick=(r,l)=>l[Math.floor(r()*l.length)];
const shuf=(r,l)=>{l=l.slice();for(let i=l.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[l[i],l[j]]=[l[j],l[i]]}return l};
const fmt=n=>String(Math.round(n*1e6)/1e6).replace(".",",").replace("-","−");
/* Construit six salles : g[i](r) renvoie une salle dont le chiffre (dernière étape) est la propriété dig ; on cherche des chiffres tous différents. */
function build(gens,salt){let out;for(let a=0;a<30;a++){const used=[];out=[];let ok=true;gens.forEach((g,i)=>{const r=rng(salt+i+"/"+a);let R,k=0;do{R=g(r)}while(used.includes(R.dig)&&++k<200);if(used.includes(R.dig))ok=false;used.push(R.dig);out.push(R)});if(ok)break}return out}
/* Indices du code final : permutation aléatoire des chiffres, puis indices vrais jusqu'à ce qu'un seul code reste. */
const POS=["unités","dizaines","centaines","milliers","dizaines de mille","centaines de mille","millions"];
function perms(a){if(a.length<2)return[a];const o=[];a.forEach((x,i)=>perms(a.slice(0,i).concat(a.slice(i+1))).forEach(p=>o.push([x].concat(p))));return o}
function clues(digits,salt,noPrime,easy,noSq){const r=rng(salt+"code"),all=perms(digits),C=shuf(r,digits),n=digits.length;// C[p] = chiffre de la position p
 const sq=[1,4,9],pr=[2,3,5,7],cand=[];const P=n=>`mon chiffre des <b>${POS[n]}</b>`;
 for(let p=0;p<n;p++){const d=C[p],a=n=>(x=>x[p]===n);
  const props=[["est pair",x=>x%2===0],["est impair",x=>x%2===1]].concat(noSq?[]:[["est un carré parfait",x=>sq.includes(x)]]).concat(noPrime?[]:[["est un nombre premier",x=>pr.includes(x)]]).concat([["est un multiple de 3",x=>x%3===0],["est supérieur à 5",x=>x>5],["est inférieur à 5",x=>x<5]]);
  props.forEach(([t,f])=>{if(f(d))cand.push([`Mon chiffre des <b>${POS[p]}</b> ${t}.`,x=>f(x[p])])});
  if(d===Math.max(...digits))cand.push([`Mon chiffre des <b>${POS[p]}</b> est le plus grand de tes ${n==6?"six":n} chiffres.`,x=>x[p]===Math.max(...digits)]);
  if(d===Math.min(...digits))cand.push([`Mon chiffre des <b>${POS[p]}</b> est le plus petit de tes ${n==6?"six":n} chiffres.`,x=>x[p]===Math.min(...digits)]);
  for(let s=0;s<n;s++)if(s!==p){const e=C[s];
   if(d<e)cand.push([`Mon chiffre des <b>${POS[p]}</b> est plus petit que mon chiffre des <b>${POS[s]}</b>.`,x=>x[p]<x[s]]);
   if(d===2*e)cand.push([`Mon chiffre des <b>${POS[p]}</b> est le double de mon chiffre des <b>${POS[s]}</b>.`,x=>x[p]===2*x[s]]);
   if(easy&&d===3*e)cand.push([`Mon chiffre des <b>${POS[p]}</b> est le triple de mon chiffre des <b>${POS[s]}</b>.`,x=>x[p]===3*x[s]]);
   if(easy&&2*d===e)cand.push([`Mon chiffre des <b>${POS[p]}</b> est la moitié de mon chiffre des <b>${POS[s]}</b>.`,x=>2*x[p]===x[s]]);
   if(easy&&4*d===e)cand.push([`Mon chiffre des <b>${POS[p]}</b> est le quart de mon chiffre des <b>${POS[s]}</b>.`,x=>4*x[p]===x[s]]);
   if(s>p&&d+e<=12)cand.push([`La somme de mon chiffre des <b>${POS[p]}</b> et de mon chiffre des <b>${POS[s]}</b> vaut <b>${d+e}</b>.`,x=>x[p]+x[s]===d+e]);}}
 let left=all,out=[];if(easy)shuf(r,Array.from({length:n},(_,k)=>k)).slice(0,4).forEach(p=>{out.push(`Mon chiffre des <b>${POS[p]}</b> est <b>${C[p]}</b>.`);left=left.filter(x=>x[p]===C[p])});
 (easy?shuf(r,cand.filter(c=>/double|triple|moitié|quart/.test(c[0]))).concat(shuf(r,cand.filter(c=>!/somme|double|triple|moitié|quart/.test(c[0])))):shuf(r,cand)).forEach(([t,f])=>{if(left.length>1){const n=left.filter(f);if(n.length<left.length){left=n;out.push(t)}}});
 if(left.length>1){/* secours : on donne directement des positions */for(let p=0;p<n&&left.length>1;p++){out.push(`Mon chiffre des <b>${POS[p]}</b> est <b>${C[p]}</b>.`);left=left.filter(x=>x[p]===C[p])}}
 return{code:C.slice().reverse().join(""),list:shuf(r,out)}}
/* ---- récompense : décontamination (labo) ou exorcisme (manoir hanté) ---- */
function recompense(box,o){// o:{lab:bool,sec,hints,tone(f,d,type,v,t0)}
 const m=o.sec/60,rk=m<(o.g||25)?0:m<(o.s||40)?1:2,lab=o.lab,T=o.tone;
 const RK=[["OR","#fbbf24","#fde68a"],["ARGENT","#cbd5e1","#f1f5f9"],["BRONZE","#d08a4a","#f0c08a"]][rk];
 const NM=lab?["NIVEAU 0 · AIR PUR","NIVEAU 1 · TRACES RÉSIDUELLES","NIVEAU 2 · DÉCONTAMINÉ DE JUSTESSE"][rk]:["GRAND EXORCISTE","CHASSEUR DE FANTÔMES","APPRENTI EXORCISTE"][rk];
 const tx=lab?"#e6fdff":"#2a1a0e",bg=lab?"#02161c":"#f3e8cf",ac=lab?"#a3e635":"#7c1d1d",F=lab?"ui-monospace,monospace":"Georgia,serif",tm=`${o.sec/60|0} min ${String(o.sec%60).padStart(2,"0")} s`;
 const st=document.createElement("style");st.textContent=`.eg-w{position:fixed;inset:0;z-index:200;pointer-events:none}.eg-tr{width:190px;height:190px;margin:0 auto;display:block;animation:egpop 1.4s cubic-bezier(.2,1.6,.4,1) both}@keyframes egpop{from{transform:scale(0) rotate(-40deg)}to{transform:none}}
.eg-ray{transform-origin:100px 100px;animation:egspin 14s linear infinite}@keyframes egspin{to{transform:rotate(360deg)}}@keyframes egfl{50%{opacity:.55}}
.eg-cert{max-width:560px;margin:14px auto;padding:18px 22px;border:4px double ${RK[1]};border-radius:${lab?"6px":"10px"};background:${bg};color:${tx};text-align:center;box-shadow:0 0 40px ${lab?"#a3e63566":RK[1]+"88"};animation:egfade 2s .8s both}@keyframes egfade{from{opacity:0;transform:translateY(20px)}}
.eg-cert h3{margin:.1em 0;font:800 1.45rem ${F};letter-spacing:.06em;color:${lab?"#a3e635":"#7c1d1d"};text-transform:uppercase}.eg-cert input{background:transparent;border:0;border-bottom:2px dashed ${RK[1]};color:${tx};font:700 1.2rem ${F};text-align:center;width:80%;outline:0}
.eg-cert p{margin:.5em 0}.eg-rk{display:inline-block;padding:3px 16px;border-radius:30px;background:${RK[1]};color:#1a1005;font-weight:800;letter-spacing:.08em;font-size:.9rem}
.eg-btn{margin:6px;padding:9px 18px;border-radius:6px;border:1.5px solid ${lab?"#22d3ee":RK[1]};background:transparent;color:${lab?"#22d3ee":RK[1]};font:700 .95rem ui-monospace,monospace;cursor:pointer}
@media print{body.egp *{visibility:hidden!important}body.egp .eg-cert,body.egp .eg-cert *{visibility:visible!important}body.egp .eg-cert{position:absolute;left:5%;top:5%;width:90%;box-shadow:none;animation:none;color:#000;background:#fff;border-color:#000}body.egp .eg-cert h3,body.egp .eg-cert input{color:#000}}`;
 document.head.appendChild(st);
 const ring=Array.from({length:12},(_,k)=>`<polygon points="100,100 ${100+130*Math.cos(k*Math.PI/6-.1)},${100+130*Math.sin(k*Math.PI/6-.1)} ${100+130*Math.cos(k*Math.PI/6+.1)},${100+130*Math.sin(k*Math.PI/6+.1)}" fill="${lab?"#a3e635":RK[2]}"/>`).join("");
 const emblem=lab?`<svg class="eg-tr" viewBox="0 0 200 200" aria-hidden="true"><g class="eg-ray" opacity=".25">${ring}</g><g transform="translate(100,92)" fill="none" stroke-width="8" stroke-linecap="round"><animate attributeName="stroke" values="#ef4444;#ef4444;#a3e635" keyTimes="0;.2;1" dur="4s" fill="freeze"/><g><animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="24s" repeatCount="indefinite"/>${[0,120,240].map(a=>`<g transform="rotate(${a})"><circle cy="-30" r="28"/></g>`).join("")}<circle r="10" stroke-width="6"/></g></g><rect x="40" y="160" width="120" height="14" rx="7" fill="none" stroke="#22d3ee"/><rect x="42" y="162" width="0" height="10" rx="5" fill="#a3e635"><animate attributeName="width" values="0;116" dur="4s" fill="freeze"/></rect><text x="100" y="192" text-anchor="middle" font-family="monospace" font-size="13" fill="#a3e635">AIR PUR · CO₂ 0 %</text></svg>`
 :`<svg class="eg-tr" viewBox="0 0 200 200" aria-hidden="true"><defs><linearGradient id="egg" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="${RK[1]}"/><stop offset=".5" stop-color="${RK[2]}"/><stop offset="1" stop-color="${RK[1]}"/></linearGradient></defs><g class="eg-ray" opacity=".3">${ring}</g><path d="M70,10 L100,70 L130,10z" fill="#7c1d1d" stroke="#0005"/><circle cx="100" cy="105" r="58" fill="url(#egg)" stroke="#0006" stroke-width="3"/><circle cx="100" cy="105" r="48" fill="#1c1030" stroke="#0008" stroke-width="2"/><g transform="translate(100,104) scale(1.7)"><path d="M-14,14 V-4 a14,14 0 0 1 28,0 V14 l-5,-4 l-4.5,4 l-4.5,-4 l-4.5,4 l-4.5,-4z" fill="#fff" opacity=".95"><animateTransform attributeName="transform" type="translate" values="0,-1.5;0,1.5;0,-1.5" dur="2.4s" repeatCount="indefinite"/></path><circle cx="-5" cy="-3" r="2.2" fill="#1c1030"/><circle cx="5" cy="-3" r="2.2" fill="#1c1030"/><ellipse cy="4" rx="2.5" ry="3.5" fill="#1c1030"/></g><path d="M52,128 q48,40 96,0" fill="none" stroke="#fff4" stroke-width="3" stroke-dasharray="3 5"/><g transform="translate(100,172)"><rect x="-4" y="0" width="8" height="18" fill="#f1f5f9"/><path d="M0,-2 q-6,-10 0,-20 q6,10 0,20z" fill="#f59e0b"><animate attributeName="opacity" values="1;.5;1" dur=".4s" repeatCount="indefinite"/></path></g></svg>`;
 box.innerHTML=`${emblem}<div class="eg-cert"><div style="letter-spacing:.3em;font-size:.68rem;color:${lab?"#22d3ee":"#7c1d1d"}">GIROMATHS · ESCAPE GAME INDIVIDUEL</div><h3>${lab?"Certificat de décontamination":"Certificat d'exorcisme"}</h3>
 <p>décerné à<br><input id="egname" placeholder="écris ton prénom" maxlength="30" aria-label="Prénom"></p>
 <p>${lab?"qui a ouvert les six sas du « Laboratoire Giro », neutralisé la contamination et rendu l'air respirable.":"qui a démasqué le coupable et délivré le manoir "+(o.lieu||"Giro")+" de ses fantômes : plus un seul n'y hante les couloirs."}</p>
 <p><span class="eg-rk">${NM}</span></p>
 <p>Temps : <b>${tm}</b> · Indices : <b>${o.hints}</b> · Code élève : <b style="color:${ac}">${code}</b></p>
 <div style="font-size:.75rem;opacity:.75">${lab?"Saturation de l'air : 0 %. Zone déclarée sûre.":"La dernière bougie vacille, puis s'éteint : la nuit est enfin paisible."} Un jeu GiroMaths.</div></div>
 <div><button class="eg-btn" id="egprint" type="button">🖨 Imprimer le certificat</button><button class="eg-btn" id="egfw" type="button">${lab?"☣ Relancer la décontamination":"👻 Libérer les fantômes"}</button><button class="eg-btn" onclick="location.reload()">↻ Recommencer</button></div>`;
 box.querySelector("#egprint").onclick=()=>{document.body.classList.add("egp");window.print();setTimeout(()=>document.body.classList.remove("egp"),500)};
 /* sons */
 if(T){if(lab){[0,.25,.5].forEach(t=>T(520,.2,"square",.05,t));T(200,2,"sawtooth",.05,.9,900);[523,659,784,1047,1319].forEach((f,i)=>T(f,.9,"triangle",.07,2.4+i*.16))}
  else{[0,2.2,4.4].forEach(t=>{T(98,2.8,"sine",.22,t);T(98*2.76,1.8,"sine",.07,t);T(196,2.4,"triangle",.1,t)});[[392,0],[466,0],[587,0],[349,3],[440,3],[523,3]].forEach(([f,t])=>T(f,3.5,"triangle",.045,5+t));T(1760,1,"sine",.03,6)}}
 /* effets */
 const cv=document.createElement("canvas");cv.className="eg-w";document.body.appendChild(cv);const g=cv.getContext("2d");let W,H;const rs=()=>{W=cv.width=innerWidth;H=cv.height=innerHeight};rs();addEventListener("resize",rs);
 const P=[];let fr=0,live=true,scan=lab?0:null,boost=0;
 const ghost=(x,y,sz)=>{P.push({gh:1,x,y,sz,vy:-(.4+Math.random()*.7),ph:Math.random()*6,a:0,l:0})};
 for(let i=0;i<9;i++)ghost(Math.random()*innerWidth,innerHeight*(.3+Math.random()*.7),40+Math.random()*50);
 const dr=p=>{g.save();g.translate(p.x+Math.sin(fr/40+p.ph)*20,p.y);const s=p.sz,al=Math.min(p.l/60,1)*Math.max(0,Math.min(1,(p.y+60)/(H*.5)))*.5;g.globalAlpha=al;g.fillStyle="#e8f0ff";g.shadowColor="#b8c8ff";g.shadowBlur=24;g.beginPath();g.moveTo(-s/2,s/2);g.lineTo(-s/2,-s*.1);g.arc(0,-s*.1,s/2,Math.PI,0);g.lineTo(s/2,s/2);for(let k=0;k<4;k++){g.quadraticCurveTo(s/2-(k*2+.5)*s/8,s*.72+Math.sin(fr/8+k)*4,s/2-(k+1)*s/4,s/2)}g.closePath();g.fill();g.shadowBlur=0;g.fillStyle="#0a0a1a";g.beginPath();g.ellipse(-s*.17,-s*.12,s*.07,s*.11,0,0,7);g.ellipse(s*.17,-s*.12,s*.07,s*.11,0,0,7);g.fill();g.beginPath();g.ellipse(0,s*.1,s*.06,s*.1,0,0,7);g.fill();g.restore()};
 (function loop(){if(!live)return;g.clearRect(0,0,W,H);fr++;
  if(lab){/* rouge → vert : contamination qui s'efface, scan, bulles de gaz */
   const k=Math.min(fr/260,1);g.fillStyle=`rgba(239,68,68,${.28*(1-k)})`;g.fillRect(0,0,W,H);
   if(fr<260){const y=H*fr/260;g.fillStyle="rgba(163,230,53,.5)";g.fillRect(0,y-2,W,4);const gr=g.createLinearGradient(0,y-120,0,y);gr.addColorStop(0,"rgba(163,230,53,0)");gr.addColorStop(1,"rgba(163,230,53,.18)");g.fillStyle=gr;g.fillRect(0,y-120,W,120)}
   if(fr%2===0||boost>0)P.push({x:Math.random()*W,y:H+10,vx:Math.random()-.5,vy:-(1+Math.random()*2.5),r:2+Math.random()*7,l:300,c:Math.random()<.5?"34,211,238":"163,230,53"});if(boost>0)boost--;
   for(let i=P.length-1;i>=0;i--){const p=P[i];p.x+=p.vx+Math.sin(fr/30+i);p.y+=p.vy;p.l--;g.strokeStyle=`rgba(${p.c},${Math.min(.6,p.l/200)})`;g.lineWidth=1.5;g.beginPath();g.arc(p.x,p.y,p.r,0,7);g.stroke();if(p.l<=0||p.y<-20)P.splice(i,1)}
  }else{/* fantômes qui s'élèvent et quittent le manoir */
   if(fr%90===0||boost>0&&fr%8===0)ghost(Math.random()*W,H+40,40+Math.random()*60);if(boost>0)boost--;
   if(fr%5===0)P.push({x:Math.random()*W,y:H+5,vx:0,vy:-(.5+Math.random()),r:1+Math.random()*2,l:400,orb:1});
   for(let i=P.length-1;i>=0;i--){const p=P[i];p.y+=p.vy;p.l++;if(p.gh){if(p.l>5000)p.l=5000;dr(p);if(p.y<-120)P.splice(i,1)}else{p.l-=2;p.x+=Math.sin(fr/20+i)*.4;g.globalAlpha=Math.max(0,p.l/400)*.8;g.fillStyle="#fbbf24";g.beginPath();g.arc(p.x,p.y,p.r,0,7);g.fill();g.globalAlpha=1;if(p.l<=0)P.splice(i,1)}}
  }
  requestAnimationFrame(loop)})();
 box.querySelector("#egfw").onclick=()=>{boost=lab?90:60;fr=lab?0:fr;if(T){if(lab)[523,659,784].forEach((f,i)=>T(f,.7,"triangle",.07,i*.15));else T(98,2.8,"sine",.22,0)}};
 return{rk,stop(){live=false;cv.remove()}}}
/* musique alternée : des séquences de `seg` s prises tour à tour dans chaque morceau (chacun reprend où il s'était arrêté), enchaînées par un fondu.
   Deux éléments audio sont « débloqués » par un geste de l'élève (unlock) pour que iOS/Safari acceptent la lecture ensuite. */
function mix(list,o={}){const seg=(o.seg||30)*1000,fade=(o.fade||2)*1000,vol=o.vol||.6,pos=list.map(l=>l[1]||0),E=[new Audio(),new Audio()];
 let idx=-1,flip=0,act=[],tm=null,on=false,mut=false,nextAt=0;
 const unlock=()=>E.forEach((e,i)=>{if(e._u)return;e._u=1;e.muted=true;e.src=list[0][0];e.play().then(()=>e.pause()).catch(()=>{})});
 function launch(){idx=(idx+1)%list.length;const e=E[flip^=1],i=idx;e.onerror=null;e.src=list[i][0];e.volume=0;e.muted=mut;
  const go=()=>{try{e.currentTime=pos[i]}catch(_){}e.play().catch(()=>addEventListener("pointerdown",()=>e.play().catch(()=>{}),{once:true}))};
  e.onloadedmetadata=()=>{if(e.duration&&pos[i]>e.duration-seg/1000-1)pos[i]=0;go()};if(e.readyState>=1)e.onloadedmetadata();
  const t=performance.now();act.push({e,i,t});nextAt=t+seg-fade}
 function tick(){if(!on)return;const n=performance.now();if(n>=nextAt)launch();
  act=act.filter(a=>{const end=a.t+seg;if(n>=end){pos[a.i]=a.e.currentTime;a.e.pause();return false}
   a.e.volume=Math.max(0,Math.min(1,(n-a.t)/fade,(end-n)/fade))*vol;return true})}
 return{unlock,start(){if(on)return;on=true;launch();tm=setInterval(tick,100)},
  stop(){on=false;clearInterval(tm);act.forEach(a=>a.e.pause());act=[]},
  mute(b){mut=b;E.forEach(e=>e.muted=b)},get running(){return on},E}}
return{code,prof,rng,ri,pick,shuf,fmt,build,clues,recompense,POS,mix};
})();
