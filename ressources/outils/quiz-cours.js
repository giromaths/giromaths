/* GiroMaths : quiz de cours (10 questions QCM, une bonne réponse) pour une séquence.
   La page définit window.QUIZ = {key, titre, niveau, couleur, q:[[énoncé, bonne réponse, [3 mauvaises], explication], ...]}
   et charge scores.js avant ce fichier. Dans les textes : {a/b} = fraction.
   Une réponse = définitive (une erreur est toujours comptée) ; onglet vert si réussis ≥ 75 %, rouge sinon ;
   la série en cours est gardée dans le navigateur ; « Nouvelle série » mélange et remet à zéro. */
(function(){
"use strict";
var Q=window.QUIZ,S=window.GMScores,$=function(id){return document.getElementById(id);};
var N=Q.q.length,store=S.makeStore("gm-quizcours-"+Q.key);
function fr(t){return String(t).replace(/\^\{([^{}\/]+)\}/g,'<span class="ang">$1</span>').replace(/\{([^{}\/]+)\/([^{}\/]+)\}/g,'<span class="fr"><span>$1</span><span>$2</span></span>');}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
var st;                      /* {ord:[indices], perm:[[ordre des 4 choix]], res:[null|"ok"|"ko"], pos, picked} */
function fresh(){var ord=shuffle(Q.q.map(function(_,i){return i;}));
  st={ord:ord,perm:ord.map(function(){return shuffle([0,1,2,3]);}),res:ord.map(function(){return null;}),pos:0};}
function valid(d){return d&&Array.isArray(d.ord)&&d.ord.length===N&&Array.isArray(d.perm)&&d.perm.length===N&&Array.isArray(d.res)&&d.res.length===N&&d.pos>=0&&d.pos<=N;}
function save(){store.save(st);}
var picked=null;             /* choix sélectionné, pas encore validé */
function stat(){var s=st.res.map(function(r){return {st:r?"ok":null,failed:r==="ko"};});return S.stats(s);}
function head(){
  var k=stat(),t=$("tab");t.className="tab"+(k.cl?" "+k.cl:"");
  t.querySelector(".n").textContent=(k.re+k.ra)?k.re+"/"+(k.re+k.ra)+(k.ra?" · "+k.ra+" ✗":""):"";
  $("score").innerHTML='<span class="sok">'+k.re+(k.re>1?" réussies":" réussie")+'</span> · <span class="sko">'+k.ra+(k.ra>1?" ratées":" ratée")+'</span>';
  $("prog").style.width=(100*(k.re+k.ra)/N)+"%";
}
function show(){
  head();
  if(st.pos>=N){end();return;}
  var qi=st.ord[st.pos],q=Q.q[qi],ans=[q[1]].concat(q[2]),perm=st.perm[st.pos];
  $("fin").hidden=true;$("jeu").hidden=false;
  $("num").textContent="Question "+(st.pos+1)+" sur "+N;
  $("enonce").innerHTML=fr(q[0]);
  $("choix").innerHTML=perm.map(function(c,i){
    return '<button type="button" class="ch" data-c="'+c+'" aria-pressed="false"><b>'+"ABCD"[i]+'</b><span>'+fr(ans[c])+'</span></button>';}).join("");
  $("retour").innerHTML="";$("val").hidden=false;$("val").disabled=true;$("suiv").hidden=true;picked=null;
}
function reveal(c){
  var q=Q.q[st.ord[st.pos]],ok=c===0;
  [].forEach.call($("choix").children,function(b){var v=+b.dataset.c;b.disabled=true;
    if(v===0)b.classList.add("bon");else if(v===c)b.classList.add("faux");});
  $("retour").innerHTML='<div class="msg '+(ok?"ok":"ko")+'">'+(ok?"Bravo, c’est exact.":"Ce n’est pas la bonne réponse.")+'</div><div class="expl"><b>Pourquoi ?</b> '+fr(q[3])+'</div>';
  $("val").hidden=true;$("suiv").hidden=false;$("suiv").textContent=st.pos===N-1?"Voir mon score ▶":"Question suivante ▶";$("suiv").focus();
  st.res[st.pos]=ok?"ok":"ko";save();head();
}
function choose(b){if(b.disabled)return;[].forEach.call($("choix").children,function(x){x.classList.remove("sel");x.setAttribute("aria-pressed","false");});
  b.classList.add("sel");b.setAttribute("aria-pressed","true");picked=+b.dataset.c;$("val").disabled=false;}
function validate(){if(picked!==null&&!st.res[st.pos])reveal(picked);}
function next(){st.pos++;save();show();}
function end(){
  var k=stat(),pct=Math.round(100*k.re/N);
  $("jeu").hidden=true;$("fin").hidden=false;
  $("total").className="total "+(k.cl||"");$("total").textContent=k.re+" / "+N;
  $("bilan").textContent=pct>=75?"Très bien : tu maîtrises "+(Q.niveau?"ces séquences.":"le cours de cette séquence."):pct>=50?"C’est un bon début : relis les points ratés dans le cours puis refais une série.":"Relis le cours, puis refais une série : les questions seront mélangées.";
  $("rev").innerHTML=st.ord.map(function(qi,p){var q=Q.q[qi],ok=st.res[p]==="ok";
    return '<li class="'+(ok?"ok":"ko")+'"><span class="mk">'+(ok?"✓":"✗")+'</span><div>'+fr(q[0])+(ok?"":'<div class="bonne">Bonne réponse : '+fr(q[1])+'</div><div class="expl">'+fr(q[3])+'</div>')+'</div></li>';}).join("");
}
function again(){fresh();save();show();window.scrollTo(0,0);}
function init(){
  $("choix").addEventListener("click",function(e){var b=e.target.closest(".ch");if(b)choose(b);});
  $("val").addEventListener("click",validate);$("suiv").addEventListener("click",next);$("again").addEventListener("click",again);
  document.addEventListener("keydown",function(e){
    if(e.ctrlKey||e.metaKey||e.altKey)return;
    if(e.key==="Enter"){e.preventDefault();if(!$("fin").hidden)again();else if(!$("suiv").hidden)next();else validate();return;}
    var i="1234abcdABCD".indexOf(e.key);
    if(i>=0&&!$("jeu").hidden&&!st.res[st.pos]){var b=$("choix").children[i%4];if(b)choose(b);}
    if(e.key==="f"||e.key==="F"){var f=$("fsbtn");if(document.activeElement.tagName!=="INPUT")f.click();}
  });
  var fs=$("fsbtn"),root=document.documentElement;
  fs.addEventListener("click",function(){if(document.fullscreenElement)document.exitFullscreen();else if(root.requestFullscreen)root.requestFullscreen();});
  var d=store.load();if(valid(d)){st=d;if(st.pos<N&&st.res[st.pos])st.pos++;}else{fresh();save();}
  show();
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
