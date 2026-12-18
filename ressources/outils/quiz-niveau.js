/* GiroMaths : quiz d'un niveau. La page définit window.POOL={seqs:[titres], pool:[[indice séquence, question]], key}.
   L'élève coche les séquences et choisit le nombre de questions ; on tire au hasard puis on lance le moteur quiz-cours.js. */
(function(){
"use strict";
var P=window.POOL,$=function(id){return document.getElementById(id);},n=10;
function dispo(){var on=[].map.call(document.querySelectorAll("#seqs input:checked"),function(i){return +i.value;});
  return P.pool.filter(function(p){return on.indexOf(p[0])>=0;});}
function maj(){var d=dispo().length;$("dispo").textContent="(jusqu’à "+d+")";
  var i=$("custom");i.max=d;if(+i.value>d)i.value=d||"";n=Math.min(n,d);
  [].forEach.call($("nb").querySelectorAll("button"),function(b){var v=b.dataset.n==="all"?d:+b.dataset.n;b.hidden=b.dataset.n!=="all"&&v>d;b.classList.toggle("on",v===n);});
  $("go").disabled=!n;}
function pick(v){n=v;$("custom").value=v;maj();}
document.addEventListener("DOMContentLoaded",function(){
  $("seqs").innerHTML=P.seqs.map(function(t,i){var c=P.pool.filter(function(p){return p[0]===i;}).length;
    return '<label class="sq"><input type="checkbox" value="'+i+'" checked> <span>S'+(i+1)+' · '+t+' <small>('+c+' questions)</small></span></label>';}).join("");
  $("nb").innerHTML=[5,10,15,20,30,50,100].map(function(v){return '<button type="button" data-n="'+v+'">'+v+'</button>';}).join("")+
    '<button type="button" data-n="all">Toutes</button> <label>ou : <input type="number" id="custom" min="1" value="10"></label>';
  $("seqs").addEventListener("change",maj);
  $("nb").addEventListener("click",function(e){var b=e.target.closest("button");if(b)pick(b.dataset.n==="all"?dispo().length:+b.dataset.n);});
  $("custom").addEventListener("input",function(){var v=Math.floor(+this.value);if(v>0){n=Math.min(v,dispo().length);maj();}});
  $("go").addEventListener("click",function(){
    var d=dispo(),a=d.slice(),i,j,t;n=Math.min(Math.max(n,1),a.length);if(!a.length)return;
    for(i=a.length-1;i>0;i--){j=Math.floor(Math.random()*(i+1));t=a[i];a[i]=a[j];a[j]=t;}
    window.QUIZ={key:"niveau-"+P.key,niveau:1,q:a.slice(0,n).map(function(p){return p[1];})};
    try{localStorage.removeItem("gm-quizcours-"+window.QUIZ.key);window.name="";}catch(e){}
    document.body.classList.remove("setupmode");
    var s=document.createElement("script");s.src="../ressources/outils/"+"quiz-cours.js?v="+Date.now();
        document.body.appendChild(s);
    var r=document.createElement("button");r.className="lien";r.type="button";r.textContent="← Changer les réglages";
    r.onclick=function(){location.reload();};document.querySelector(".bar").appendChild(r);
  });
  maj();
});
})();
