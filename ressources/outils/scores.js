/* GiroMaths : score par série pour les outils d'exercices par thème.
   - réussi = bonne réponse sans erreur avant ; raté = au moins une erreur, même corrigée ensuite ;
   - onglet vert si réussis / (réussis + ratés) ≥ 75 %, rouge sinon, neutre si rien de traité ;
   - état gardé dans le navigateur (localStorage, aucune donnée personnelle) ; seule « Nouvelle série » remet à zéro. */
(function(w){
"use strict";
var SEUIL=0.75;
var css=".tab.good{background:var(--oksoft,#dcfce7);border-color:var(--ok,#15803d);color:var(--ok,#15803d)}"+
".tab.low{background:var(--badsoft,#fee2e2);border-color:var(--bad,#b91c1c);color:var(--bad,#b91c1c)}"+
".tab.good[aria-selected=\"true\"]{background:var(--ok,#15803d);color:var(--bg,#fff)}"+
".tab.low[aria-selected=\"true\"]{background:var(--bad,#b91c1c);color:var(--bg,#fff)}"+
".chip.good{background:var(--oksoft,#dcfce7);border-color:var(--ok,#15803d);color:var(--ok,#15803d)}.chip.low{background:var(--badsoft,#fee2e2);border-color:var(--bad,#b91c1c);color:var(--bad,#b91c1c)}"+
".chip.good.on{background:var(--ok,#15803d);color:#fff}.chip.low.on{background:var(--bad,#b91c1c);color:#fff}"+
".btn:disabled{opacity:.45;cursor:not-allowed}.sok{color:var(--ok,#15803d)}.sko{color:#c0392b}";
var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);

/* s = tableau de questions {st:"ok"|"bad"|null, failed:bool} */
function stats(s){
  var n=s.length,ra=s.filter(function(q){return q.failed;}).length,re=s.filter(function(q){return q.st==="ok"&&!q.failed;}).length;
  var t=re+ra;return {n:n,re:re,ra:ra,cl:t?(re/t>=SEUIL?"good":"low"):""};
}
function tabsHTML(TABS,state,cur){
  return TABS.map(function(t,i){var s=state[i],txt="",cls="";
    if(s){var k=stats(s);cls=" "+k.cl;txt=k.re+"/"+k.n+(k.ra?" · "+k.ra+" ✗":"");}
    return '<button class="tab'+cls+'" role="tab" aria-selected="'+(i===cur)+'" data-tab="'+i+'">'+t.name+'<span class="n">'+txt+'</span></button>';}).join("");
}
function pl(k,a,b){return k+" "+(k>1?b:a);}
/* met à jour #score et #prog pour la série affichée */
function paint(s){
  var k=stats(s||[]);
  document.getElementById("score").innerHTML=pl(k.n,"exercice","exercices")+' · <span class="sok">'+pl(k.re,"réussi","réussis")+'</span> · <span class="sko">'+pl(k.ra,"raté","ratés")+'</span>';
  var p=document.getElementById("prog");if(p)p.style.width=(k.n?100*k.re/k.n:0)+"%";
}
/* « Correction » grisée tant que l'exercice n'est pas vérifié */
function syncCorr(q,j){
  var b=document.querySelector('[data-corr="'+j+'"]');
  if(b){b.disabled=!q.st;if(!q.st){var c=document.getElementById("co"+j);if(c)c.hidden=true;}}
}
function corrAttrs(q){return q.st?"":' disabled title="Vérifie ta réponse d\'abord"';}
/* clé = une par outil (et par mode) ; window.name sert de secours si localStorage est refusé */
function makeStore(key){
  return {
    save:function(o){var j=JSON.stringify(o);try{localStorage.setItem(key,j);}catch(e){}
      try{if(!w.name||w.name.indexOf(key)===0)w.name=key+j;}catch(e){}},
    load:function(){try{var j=localStorage.getItem(key);if(j)return JSON.parse(j);}catch(e){}
      try{if(w.name.indexOf(key)===0)return JSON.parse(w.name.slice(key.length));}catch(e){}return null;}
  };
}
/* remplit state (en place) depuis la sauvegarde d et renvoie l'onglet courant */
function applySaved(d,TABS,state){
  if(!d||!Array.isArray(d.state))return 0;
  TABS.forEach(function(t,i){var s=d.state[i];state[i]=Array.isArray(s)&&s.length?s:null;});
  var c=d.cur|0;return c<0||c>=TABS.length?0:c;
}

/* Outils « une question à la fois » (pas de série fixe) : compteurs par onglet, id = identifiant d'onglet.
   « exercices » = questions traitées depuis la dernière « Nouvelle série ». */
function counters(key,ids,tabEl,scoreEl){
  var store=makeStore(key),d=store.load()||{},c={};
  ids.forEach(function(id){var v=d.c&&d.c[id];c[id]=Array.isArray(v)&&v.length===2?[v[0]|0,v[1]|0]:[0,0];});
  tabEl=tabEl||function(id){return document.querySelector('.tab[data-t="'+id+'"]');};
  var o={cur:ids.indexOf(d.cur)>=0?d.cur:null,
    save:function(){store.save({cur:o.cur,c:c});},
    mark:function(id,ok){c[id][ok?0:1]++;o.save();},
    reset:function(id){c[id]=[0,0];o.save();},
    paint:function(id){
      var s=c[id],n=s[0]+s[1],sc=scoreEl?scoreEl(id):document.getElementById("score");
      if(sc)sc.innerHTML=pl(n,"exercice","exercices")+' · <span class="sok">'+pl(s[0],"réussi","réussis")+'</span> · <span class="sko">'+pl(s[1],"raté","ratés")+'</span>';
      ids.forEach(function(i){var t=tabEl(i);if(!t)return;var r=c[i],m=r[0]+r[1];
        t.classList.toggle("good",m>0&&r[0]/m>=SEUIL);t.classList.toggle("low",m>0&&r[0]/m<SEUIL);
        var sp=t.querySelector(".n");if(!sp){sp=document.createElement("span");sp.className="n";sp.style.cssText="margin-left:6px;font-variant-numeric:tabular-nums;font-weight:500";t.appendChild(sp);}
        sp.textContent=m?r[0]+"/"+m+(r[1]?" · "+r[1]+" ✗":""):"";});
    }};
  return o;
}
w.GMScores={counters:counters,stats:stats,tabsHTML:tabsHTML,paint:paint,syncCorr:syncCorr,corrAttrs:corrAttrs,makeStore:makeStore,applySaved:applySaved};
})(window);
