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
const POS=["unités","dizaines","centaines","milliers","dizaines de mille","centaines de mille"];
function perms(a){if(a.length<2)return[a];const o=[];a.forEach((x,i)=>perms(a.slice(0,i).concat(a.slice(i+1))).forEach(p=>o.push([x].concat(p))));return o}
function clues(digits,salt){const r=rng(salt+"code"),all=perms(digits),C=shuf(r,digits);// C[p] = chiffre de la position p
 const sq=[1,4,9],pr=[2,3,5,7],cand=[];const P=n=>`mon chiffre des <b>${POS[n]}</b>`;
 for(let p=0;p<6;p++){const d=C[p],a=n=>(x=>x[p]===n);
  const props=[["est pair",x=>x%2===0],["est impair",x=>x%2===1],["est un carré parfait",x=>sq.includes(x)],["est un nombre premier",x=>pr.includes(x)],["est un multiple de 3",x=>x%3===0],["est supérieur à 5",x=>x>5],["est inférieur à 5",x=>x<5]];
  props.forEach(([t,f])=>{if(f(d))cand.push([`Mon chiffre des <b>${POS[p]}</b> ${t}.`,x=>f(x[p])])});
  if(d===Math.max(...digits))cand.push([`Mon chiffre des <b>${POS[p]}</b> est le plus grand de tes six chiffres.`,x=>x[p]===Math.max(...digits)]);
  if(d===Math.min(...digits))cand.push([`Mon chiffre des <b>${POS[p]}</b> est le plus petit de tes six chiffres.`,x=>x[p]===Math.min(...digits)]);
  for(let s=0;s<6;s++)if(s!==p){const e=C[s];
   if(d<e)cand.push([`Mon chiffre des <b>${POS[p]}</b> est plus petit que mon chiffre des <b>${POS[s]}</b>.`,x=>x[p]<x[s]]);
   if(d===2*e)cand.push([`Mon chiffre des <b>${POS[p]}</b> est le double de mon chiffre des <b>${POS[s]}</b>.`,x=>x[p]===2*x[s]]);
   if(s>p&&d+e<=12)cand.push([`La somme de mon chiffre des <b>${POS[p]}</b> et de mon chiffre des <b>${POS[s]}</b> vaut <b>${d+e}</b>.`,x=>x[p]+x[s]===d+e]);}}
 let left=all,out=[];shuf(r,cand).forEach(([t,f])=>{if(left.length>1){const n=left.filter(f);if(n.length<left.length){left=n;out.push(t)}}});
 if(left.length>1){/* secours : on donne directement des positions */for(let p=0;p<6&&left.length>1;p++){out.push(`Mon chiffre des <b>${POS[p]}</b> est <b>${C[p]}</b>.`);left=left.filter(x=>x[p]===C[p])}}
 return{code:C.slice().reverse().join(""),list:shuf(r,out)}}
/* ---- récompense ---- */
function recompense(box,o){// o:{lab:bool,sec,hints,tone(f,d,type,v,t0),rank}
 const m=o.sec/60,rk=m<25?0:m<40?1:2,RK=[["OR","#fbbf24","#fde68a"],["ARGENT","#cbd5e1","#f1f5f9"],["BRONZE","#d08a4a","#f0c08a"]][rk];
 const lab=o.lab,tx=lab?"#e6fdff":"#2a1a0e",bg=lab?"#02161c":"#fbf1d6",ac=lab?"#a3e635":"#7c1d1d",tm=`${o.sec/60|0} min ${String(o.sec%60).padStart(2,"0")} s`;
 const st=document.createElement("style");st.textContent=`.eg-w{position:fixed;inset:0;z-index:200;pointer-events:none}.eg-tr{width:170px;height:170px;margin:0 auto;animation:egpop 1.4s cubic-bezier(.2,1.6,.4,1) both}@keyframes egpop{from{transform:scale(0) rotate(-40deg)}to{transform:none}}
.eg-ray{transform-origin:100px 100px;animation:egspin 14s linear infinite}@keyframes egspin{to{transform:rotate(360deg)}}
.eg-cert{max-width:560px;margin:14px auto;padding:18px 22px;border:4px double ${RK[1]};border-radius:10px;background:${bg};color:${tx};text-align:center;box-shadow:0 0 40px ${RK[1]}88;animation:egfade 2s .8s both}@keyframes egfade{from{opacity:0;transform:translateY(20px)}}
.eg-cert h3{margin:.1em 0;font:800 1.5rem ${lab?"ui-monospace,monospace":"Georgia,serif"};letter-spacing:.06em;color:${RK[1]};text-transform:uppercase}.eg-cert input{background:transparent;border:0;border-bottom:2px dashed ${RK[1]};color:${tx};font:700 1.2rem ${lab?"ui-monospace,monospace":"Georgia,serif"};text-align:center;width:80%;outline:0}
.eg-cert p{margin:.5em 0}.eg-rk{display:inline-block;padding:3px 16px;border-radius:30px;background:${RK[1]};color:#1a1005;font-weight:800;letter-spacing:.12em}
.eg-btn{margin:6px;padding:9px 18px;border-radius:6px;border:1.5px solid ${RK[1]};background:transparent;color:${RK[1]};font:700 .95rem ui-monospace,monospace;cursor:pointer}
@media print{body.egp *{visibility:hidden!important}body.egp .eg-cert,body.egp .eg-cert *{visibility:visible!important}body.egp .eg-cert{position:absolute;left:5%;top:5%;width:90%;box-shadow:none;animation:none;color:#000;background:#fff;border-color:#000}body.egp .eg-cert h3,body.egp .eg-cert input{color:#000}}`;
 document.head.appendChild(st);
 const cup=`<svg class="eg-tr" viewBox="0 0 200 200" aria-hidden="true"><g class="eg-ray" opacity=".35">${Array.from({length:12},(_,k)=>`<polygon points="100,100 ${100+130*Math.cos(k*Math.PI/6-.1)},${100+130*Math.sin(k*Math.PI/6-.1)} ${100+130*Math.cos(k*Math.PI/6+.1)},${100+130*Math.sin(k*Math.PI/6+.1)}" fill="${RK[2]}"/>`).join("")}</g>
 <defs><linearGradient id="egg" x1="0" x2="1"><stop offset="0" stop-color="${RK[1]}"/><stop offset=".45" stop-color="${RK[2]}"/><stop offset="1" stop-color="${RK[1]}"/></linearGradient><clipPath id="egc"><path d="M62,40h76v32a38,38 0 0 1-76,0z"/></clipPath></defs>
 <path d="M62,48H40a6,6 0 0 0-6,6c0,22 14,36 32,38M138,48h22a6,6 0 0 1 6,6c0,22-14,36-32,38" fill="none" stroke="url(#egg)" stroke-width="7"/>
 <path d="M62,40h76v32a38,38 0 0 1-76,0z" fill="url(#egg)" stroke="#0004" stroke-width="2"/>
 <rect x="-60" y="30" width="26" height="100" fill="#fff" opacity=".55" clip-path="url(#egc)" transform="rotate(20 100 80)"><animate attributeName="x" values="20;190;190" keyTimes="0;.4;1" dur="3s" repeatCount="indefinite"/></rect>
 <rect x="92" y="108" width="16" height="30" fill="url(#egg)"/><rect x="66" y="138" width="68" height="14" rx="3" fill="url(#egg)" stroke="#0004"/><rect x="56" y="152" width="88" height="16" rx="3" fill="${RK[1]}" stroke="#0004"/>
 <text x="100" y="80" text-anchor="middle" font-size="40" fill="#1a1005" font-weight="800">★</text></svg>`;
  box.innerHTML=`${cup}<div class="eg-cert"><div style="letter-spacing:.3em;font-size:.7rem;color:${RK[1]}">GIROMATHS · ESCAPE GAME INDIVIDUEL</div><h3>Certificat d'évasion</h3>
 <p>décerné à<br><input id="egname" placeholder="écris ton prénom" maxlength="30" aria-label="Prénom"></p>
 <p>qui a résolu les six énigmes de « ${lab?"Laboratoire Giro":"Meurtre au manoir Giro"} »</p>
 <p><span class="eg-rk">MÉDAILLE ${RK[0]}</span></p>
 <p>Temps : <b>${tm}</b> · Indices : <b>${o.hints}</b> · Code élève : <b style="color:${ac}">${code}</b></p>
 <div style="font-size:.75rem;opacity:.7">${rk===0?"Moins de 25 minutes : exceptionnel !":rk===1?"Moins de 40 minutes : très belle évasion !":"Évasion réussie : bravo pour ta persévérance !"} Un jeu GiroMaths.</div></div>
 <div><button class="eg-btn" id="egprint" type="button">🖨 Imprimer le certificat</button><button class="eg-btn" id="egfw" type="button">🎆 Feu d'artifice</button><button class="eg-btn" onclick="location.reload()">↻ Recommencer</button></div>`;
 box.querySelector("#egprint").onclick=()=>{document.body.classList.add("egp");window.print();setTimeout(()=>document.body.classList.remove("egp"),500)};
 /* fanfare */
 const T=o.tone;if(T){[[392,0],[392,.18],[392,.36],[523,.54],[659,.9],[523,1.1],[659,1.3],[784,1.6]].forEach(([f,t])=>{T(f,.5,"triangle",.1,t);T(f/2,.5,"sawtooth",.04,t)});[523,659,784,1047].forEach(f=>T(f,1.6,"triangle",.07,2.1))}
 /* feu d'artifice + confettis */
 const cv=document.createElement("canvas");cv.className="eg-w";document.body.appendChild(cv);const g=cv.getContext("2d");let W,H;const rs=()=>{W=cv.width=innerWidth;H=cv.height=innerHeight};rs();addEventListener("resize",rs);
 const P=[],cols=lab?["#22d3ee","#a3e635","#f472b6","#fde047","#fff"]:["#fbbf24","#ef4444","#22c55e","#fff","#f9a8d4"];let fr=0,live=true;
 const boom=(x,y)=>{const c=pick(Math.random,cols),n=70;for(let i=0;i<n;i++){const a=i/n*6.283,v=2+Math.random()*4;P.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:70+Math.random()*30,c,k:0})}if(T){T(160+Math.random()*100,.4,"sine",.05,0,40)}};
 const rockets=[];
 (function loop(){if(!live)return;g.clearRect(0,0,W,H);fr++;
  if(fr%28===1)rockets.push({x:W*(.15+Math.random()*.7),y:H,vy:-9-Math.random()*4,ty:H*(.15+Math.random()*.35)});
  if(fr%4===0)P.push({x:Math.random()*W,y:-10,vx:Math.random()*2-1,vy:2+Math.random()*3,l:260,c:pick(Math.random,cols),k:1,r:Math.random()*6});
  rockets.forEach((k,i)=>{k.y+=k.vy;k.vy*=.985;g.fillStyle="#fff";g.fillRect(k.x,k.y,3,10);if(k.y<k.ty||k.vy>-2){boom(k.x,k.y);rockets.splice(i,1)}});
  for(let i=P.length-1;i>=0;i--){const p=P[i];p.x+=p.vx;p.y+=p.vy;p.l--;if(p.k){p.r+=.2;g.fillStyle=p.c;g.save();g.translate(p.x,p.y);g.rotate(p.r);g.fillRect(-4,-2,8,4);g.restore()}else{p.vy+=.06;p.vx*=.99;g.globalAlpha=Math.max(0,p.l/80);g.fillStyle=p.c;g.fillRect(p.x,p.y,3,3);g.globalAlpha=1}if(p.l<=0||p.y>H+20)P.splice(i,1)}
  requestAnimationFrame(loop)})();
 box.querySelector("#egfw").onclick=()=>{for(let i=0;i<5;i++)setTimeout(()=>boom(W*(.15+Math.random()*.7),H*(.15+Math.random()*.4)),i*180)};
 setTimeout(()=>{rockets.length=0},60000);
 return{rk,stop(){live=false;cv.remove()}}}
return{code,prof,rng,ri,pick,shuf,fmt,build,clues,recompense,POS};
})();
