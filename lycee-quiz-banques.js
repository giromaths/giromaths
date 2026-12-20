/* Banques de questions du quiz Terminale (chapitres 1 à 7). Chaque générateur tire de nouvelles valeurs
   et calcule la bonne réponse par programme. mk() lève une erreur si les options ne sont pas distinctes : la question est alors retirée. */
(function(g){
var R=function(a,b){return a+Math.floor(Math.random()*(b-a+1));};
var P=function(t){return t[R(0,t.length-1)];};
var sh=function(t){t=t.slice();for(var i=t.length-1;i>0;i--){var j=R(0,i),x=t[i];t[i]=t[j];t[j]=x;}return t;};
var N=function(x,d){var s=(+x).toFixed(d===undefined?3:d);if(s.indexOf('.')>=0)s=s.replace(/0+$/,'').replace(/\.$/,'');return s.replace('.',',').replace('-','−');};
var Fx=function(x,d){return (+x).toFixed(d).replace('.',',').replace('-','−');};
var C=function(n,k){var r=1;for(var i=1;i<=k;i++)r=r*(n-k+i)/i;return Math.round(r);};
var bp=function(n,p,k){return C(n,k)*Math.pow(p,k)*Math.pow(1-p,n-k);};
var cum=function(n,p,k){var s=0;for(var i=0;i<=k;i++)s+=bp(n,p,i);return s;};
/* mk : question à choix ; ok = bonne réponse ; bad = tableau de mauvaises réponses (3 retenues) ; fix = ordre conservé */
function mk(q,ok,bad,fb,fix){
  var seen={},o=[String(ok)];seen[String(ok)]=1;
  bad.forEach(function(b){b=String(b);if(!seen[b]&&o.length<4){seen[b]=1;o.push(b);}});
  if(o.length<4&&!fix)throw new Error('options');
  return {q:q,o:o,a:0,fb:fb,fix:fix};
}
function vf(q,ok,fb){return {q:q,o:['Vrai','Faux'],a:ok?0:1,fb:fb,fix:true};}
var INF='+∞',MINF='−∞',NOL='pas de limite';
var fr=function(x){return N(x,3);};
function lim_q(q){ if(q>1)return INF; if(q>-1&&q<1)return '0'; if(q==1)return '1'; return NOL; }

/* ================= Chapitre 4 ================= */
var B4=[
function(){ var q=P([2,3,1.5,0.5,0.9,-0.5,-2,-1,1,0.99,1.01,-0.8,-3,0.2,5/4]);
  var qs=(q===5/4)?'5/4':N(q,2); var a=lim_q(q);
  return mk('Quelle est la limite de la suite (q<sup>n</sup>) pour q = '+qs+' ?',a,[INF,'0','1',NOL],
   'Si q &gt; 1 : +∞ ; si −1 &lt; q &lt; 1 : 0 ; si q = 1 : 1 ; si q ≤ −1 : pas de limite. Ici q = '+qs+' : <b>'+a+'</b>.',true);},
function(){ var u0=P([-5,-3,-2,2,3,4,6]),q=P([2,3,1.5,0.5,0.8,-0.5,-2,-3,0.1]);
  var a=(q>1)?(u0>0?INF:MINF):(q>-1&&q<1)?'0':NOL;
  return mk('(u<sub>n</sub>) est géométrique de premier terme u<sub>0</sub> = '+u0+' et de raison q = '+N(q,2)+'. Que vaut sa limite ?',a,[INF,MINF,'0',NOL],
   'u<sub>n</sub> = '+u0+' × ('+N(q,2)+')<sup>n</sup>. On regarde q <b>puis</b> le signe de u<sub>0</sub> : <b>'+a+'</b>.',true);},
function(){ var A=P([2,3,4,5]),B=P([2,3,4,5]);if(A==B)throw 0;
  var a=A>B?INF:MINF;
  return mk('Limite de u<sub>n</sub> = '+A+'<sup>n</sup> − '+B+'<sup>n</sup> ?',a,[INF,MINF,'0','1'],
   'On factorise par le plus grand : '+Math.max(A,B)+'<sup>n</sup>(1 − ('+Math.min(A,B)+'/'+Math.max(A,B)+')<sup>n</sup>) ou son opposé. Le facteur entre parenthèses tend vers 1 : limite <b>'+a+'</b>.',true);},
function(){ var A=P([2,3,4,5,6]),B=P([2,3,4,5,6]);if(A==B)throw 0;
  var a=A>B?INF:'0';
  return mk('Limite de u<sub>n</sub> = '+A+'<sup>n</sup> / '+B+'<sup>n</sup> ?',a,[INF,'0','1',MINF],
   'u<sub>n</sub> = ('+A+'/'+B+')<sup>n</sup> et '+A+'/'+B+(A>B?' &gt; 1':' &lt; 1')+' : limite <b>'+a+'</b>.',true);},
function(){ var A=R(1,9),Bc=P([-6,-4,-3,2,3,5]),q=P([0.5,0.2,0.9,0.1,-0.5]);
  return mk('Limite de u<sub>n</sub> = '+A+' + ('+Bc+') × ('+N(q,1)+')<sup>n</sup> ?',String(A),[String(A+Bc),'0',INF,String(Bc)],
   'Comme −1 &lt; '+N(q,1)+' &lt; 1, ('+N(q,1)+')<sup>n</sup> → 0 donc u<sub>n</sub> → '+A+' + 0 = <b>'+A+'</b>.',false);},
function(){ var b=R(-6,4);
  var a=(b>=-1)?'croissante':'ni croissante ni décroissante';
  return mk('Sens de variation de u<sub>n</sub> = n² '+(b>=0?'+ ':'− ')+Math.abs(b)+'n + 3 (n ∈ ℕ) ?',a,['croissante','décroissante','ni croissante ni décroissante','constante'],
   'u<sub>n+1</sub> − u<sub>n</sub> = 2n + 1 '+(b>=0?'+ ':'− ')+Math.abs(b)+' = '+(2*0+1+b)+' pour n = 0 et il augmente avec n. '+(b>=-1?'Toujours ≥ 0 : <b>croissante</b>.':'Négatif pour n = 0, positif ensuite : <b>ni croissante ni décroissante</b>.'),true);},
function(){ var A=P([1,2,3,5]),r=P([2,3,0.5,0.25,1,1.5,0.9]);
  var a=r>1?'croissante':r<1?'décroissante':'constante';
  return mk('u<sub>n</sub> = '+A+' × '+N(r,2)+'<sup>n</sup>. Quel est son sens de variation (méthode du quotient) ?',a,['croissante','décroissante','constante','ni croissante ni décroissante'],
   'u<sub>n</sub> &gt; 0 et u<sub>n+1</sub>/u<sub>n</sub> = '+N(r,2)+(r>1?' &gt; 1':r<1?' &lt; 1':' = 1')+' : <b>'+a+'</b>.',true);},
function(){ var a0=R(2,9),d=R(1,5),s=P([1,-1]);
  var a=s>0?'croissante':'décroissante';
  return mk('u<sub>n</sub> = '+a0+' '+(s>0?'+ ':'− ')+d+'n. Quel est son sens de variation ?',a,['croissante','décroissante','constante','ni croissante ni décroissante'],
   'u<sub>n+1</sub> − u<sub>n</sub> = '+(s>0?'':'−')+d+(s>0?' &gt; 0':' &lt; 0')+' : <b>'+a+'</b>.',true);},
function(){ var a=P([0.01,0.02,0.05,0.1,0.2,0.5]),n=P([10,20,50,100]);
  var ok=1+n*a;
  return mk('Avec l\'inégalité de Bernoulli, quelle minoration obtient-on de (1 + '+N(a,2)+')<sup>'+n+'</sup> ?','(1 + '+N(a,2)+')<sup>'+n+'</sup> ≥ '+N(ok,2),
   ['(1 + '+N(a,2)+')<sup>'+n+'</sup> ≥ '+N(1+n+a,2),'(1 + '+N(a,2)+')<sup>'+n+'</sup> ≥ '+N(n*a,2),'(1 + '+N(a,2)+')<sup>'+n+'</sup> ≥ '+N(1+Math.pow(a,n),2)],
   'Pour a &gt; 0, (1 + a)<sup>n</sup> ≥ 1 + na : 1 + '+n+' × '+N(a,2)+' = <b>'+N(ok,2)+'</b>.',false);},
function(){ var a=P([1,2,3,4,5]),b=P([1,2,3]),c=P([0,1,2,3]);
  var cases=[
   {t:'1/(n+1)',r:'bornée'},{t:'n²',r:'minorée mais non majorée'},{t:'−n',r:'majorée mais non minorée'},
   {t:'(−2)<sup>n</sup>',r:'ni majorée ni minorée'},{t:'(−1)<sup>n</sup>',r:'bornée'},{t:'3 − 2<sup>n</sup>',r:'majorée mais non minorée'},
   {t:'2 + 1/(n+1)',r:'bornée'},{t:'n + (−1)<sup>n</sup>',r:'minorée mais non majorée'},{t:'3<sup>n</sup>',r:'minorée mais non majorée'},{t:'(0,5)<sup>n</sup>',r:'bornée'}];
  var k=P(cases);
  return mk('La suite u<sub>n</sub> = '+k.t+' (n ∈ ℕ) est :',k.r,['bornée','minorée mais non majorée','majorée mais non minorée','ni majorée ni minorée'],
   'Réponse : <b>'+k.r+'</b>. Une suite est bornée si elle est majorée <i>et</i> minorée.',true);},
function(){ var M=R(2,9);
  return mk('(u<sub>n</sub>) est croissante et majorée par '+M+'. Que peut-on affirmer ?','Elle converge vers un réel ℓ avec ℓ ≤ '+M,
   ['Elle converge vers '+M,'Elle diverge vers +∞','Elle converge vers un réel ℓ avec ℓ ≥ '+M],
   'Théorème de convergence monotone : elle converge, mais sa limite est seulement ≤ '+M+' (le théorème ne donne pas la valeur de ℓ).',false);},
function(){ var s=P([0,1]);
  var t=s?'décroissante et non minorée':'croissante et non majorée';
  var a=s?MINF:INF;
  return mk('(u<sub>n</sub>) est '+t+'. Que peut-on affirmer ?','Elle diverge vers '+a,['Elle converge','Elle diverge vers '+(s?INF:MINF),'Elle n\'a pas de limite'],
   'Propriété du cours : '+t+' ⇒ divergence vers '+a+'.',false);},
function(){ var a=P([0.5,0.2,0.4,0.6,0.8]),l=R(2,20),ai=Math.round(a*10);
  var b=l*(10-ai)/10;
  return mk('(u<sub>n</sub>) définie par u<sub>n+1</sub> = '+N(a,1)+'u<sub>n</sub> + '+N(b,2)+' converge vers ℓ. Que vaut ℓ ?',String(l),[N(b,2),String(l+1),N(b/a,2),String(l*2)],
   'ℓ = f(ℓ) : ℓ = '+N(a,1)+'ℓ + '+N(b,2)+' ⇒ '+N(1-a,1)+'ℓ = '+N(b,2)+' ⇒ <b>ℓ = '+l+'</b>.',false);},
function(){ var a=P([0.5,0.2,0.4,0.6,0.8]),l=R(2,20),b=l*(1-a);
  return mk('u<sub>n+1</sub> = '+N(a,1)+'u<sub>n</sub> + '+N(b,2)+' et ℓ = '+l+'. La suite v<sub>n</sub> = u<sub>n</sub> − '+l+' est géométrique de raison :',N(a,1),[N(1-a,1),String(l),N(b,2)],
   'v<sub>n+1</sub> = u<sub>n+1</sub> − ℓ = '+N(a,1)+'(u<sub>n</sub> − ℓ) = '+N(a,1)+' v<sub>n</sub>.',false);},
function(){ var m=P([2,3,4,5,6]),k=m*m-m;
  return mk('u<sub>n+1</sub> = √(u<sub>n</sub> + '+k+') converge vers ℓ. Que vaut ℓ ?',String(m),[N(1-m,0),String(m+1),String(k),String(m-1)],
   'ℓ = √(ℓ + '+k+') ⇒ ℓ ≥ 0 et ℓ² = ℓ + '+k+' ⇒ ℓ² − ℓ − '+k+' = 0, racines '+m+' et '+(1-m)+'. On garde la racine positive : <b>'+m+'</b>.',false);},
function(){ var q=P([1.1,1.5,2,1.05,1.2,3]),A=P([100,1000,10000,1e6]);
  var n=0;while(Math.pow(q,n)<=A)n++; var r=Math.pow(q,n)/A,r2=Math.pow(q,n-1)/A;
  if(Math.abs(r-1)<1e-6||Math.abs(r2-1)<1e-6)throw 0;
  return mk('Plus petit entier n tel que '+N(q,2)+'<sup>n</sup> &gt; '+A+' ?',String(n),[String(n-1),String(n+1),String(n+10)],
   'On teste avec une boucle <code>while</code> : '+N(q,2)+'<sup>'+(n-1)+'</sup> ≈ '+N(Math.pow(q,n-1),1)+' ≤ '+A+' et '+N(q,2)+'<sup>'+n+'</sup> ≈ '+N(Math.pow(q,n),1)+' &gt; '+A+'.',false);},
function(){ var q=P([0.9,0.8,0.5,0.95,0.99]),e=P([0.1,0.01,0.001,1e-6]);
  var n=0;while(Math.pow(q,n)>=e)n++; var r=Math.pow(q,n)/e,r2=Math.pow(q,n-1)/e;
  if(Math.abs(r-1)<1e-6||Math.abs(r2-1)<1e-6)throw 0;
  return mk('Plus petit entier n tel que '+N(q,2)+'<sup>n</sup> &lt; '+N(e,6)+' ?',String(n),[String(n-1),String(n+1),String(n+10)],
   ''+N(q,2)+'<sup>'+(n-1)+'</sup> ≈ '+N(Math.pow(q,n-1),6)+' ≥ '+N(e,6)+' et '+N(q,2)+'<sup>'+n+'</sup> ≈ '+N(Math.pow(q,n),6)+' &lt; '+N(e,6)+'.',false);},
function(){ var M=P([1,2,3,4,5,6]);
  var ok=3+M-M; // 1+2/n ≤ 3
  return mk('(u<sub>n</sub>) est définie pour n ≥ 1 par u<sub>n</sub> = '+(M)+' + '+(2*M)+'/n. Quel nombre est un majorant de (u<sub>n</sub>) ?',String(3*M),[String(3*M-1),String(2*M),String(M)],
   'Pour n ≥ 1, 0 &lt; 1/n ≤ 1 donc '+M+' &lt; u<sub>n</sub> ≤ '+M+' + '+(2*M)+' = '+(3*M)+'. Seul <b>'+(3*M)+'</b> est ≥ tous les termes (u<sub>1</sub> = '+(3*M)+').',false);},
function(){ var L=[
 ['Si (u<sub>n</sub>) est croissante, alors elle tend vers +∞.',0,'Contre-exemple : u<sub>n</sub> = 1 − 1/(n+1) est croissante et converge vers 1.'],
 ['Toute suite convergente est bornée.',1,'Propriété du cours.'],
 ['Toute suite bornée converge.',0,'Contre-exemple : (−1)<sup>n</sup>.'],
 ['Une suite décroissante et minorée converge.',1,'Théorème de convergence monotone.'],
 ['Si (u<sub>n</sub>) est croissante et majorée par 4, sa limite vaut 4.',0,'Elle converge vers un réel ℓ ≤ 4, pas forcément 4.'],
 ['La suite (0,99<sup>n</sup>) converge vers 0.',1,'−1 &lt; 0,99 &lt; 1.'],
 ['La suite ((−1,01)<sup>n</sup>) converge.',0,'−1,01 ≤ −1 : pas de limite.'],
 ['Une suite non majorée tend vers +∞.',0,'Non : u<sub>n</sub> = n·(−1)<sup>n</sup> n\'est pas majorée et n\'a pas de limite. Il faut aussi qu\'elle soit croissante.'],
 ['Une suite croissante et non majorée diverge vers +∞.',1,'Propriété du cours (théorème de convergence monotone).'],
 ['Si u<sub>n</sub> &gt; 0 pour tout n et (u<sub>n</sub>) converge vers ℓ, alors ℓ &gt; 0.',0,'On a seulement ℓ ≥ 0 : u<sub>n</sub> = 1/(n+1).'],
 ['Si u<sub>n+1</sub> = f(u<sub>n</sub>) avec f croissante, alors (u<sub>n</sub>) est croissante.',0,'Pas toujours : tout dépend de u<sub>0</sub> (ex. f(x) = x/2, u<sub>0</sub> = 4 est décroissante).'],
 ['q<sup>n</sup> → 0 si −1 &lt; q &lt; 1.',1,'C\'est le cours.']];
  var e=P(L);return vf(e[0],e[1],e[2]);},
function(){ return mk('Dans la démonstration par récurrence, l\'<b>hérédité</b> consiste à :','Supposer P(k) vraie et montrer que P(k+1) est vraie',
   ['Vérifier P(0)','Montrer P(n) pour toutes les valeurs de n une par une','Supposer P(k+1) vraie et montrer P(k)'],'Initialisation : P(0). Hérédité : P(k) ⇒ P(k+1). Conclusion : P(n) pour tout n.',false);},
function(){ var M=R(2,6);
  return mk('Pour montrer par récurrence que 0 ≤ u<sub>n</sub> ≤ u<sub>n+1</sub> ≤ '+M+' avec u<sub>n+1</sub> = f(u<sub>n</sub>), que doit-on savoir sur f ?','f est croissante sur [0 ; '+M+']',
   ['f est positive','f est décroissante sur [0 ; '+M+']','f est dérivable en 0'],
   'On applique f aux inégalités : cela conserve leur sens seulement si f est croissante.',false);},
function(){ var A=R(2,9);
  return mk('(u<sub>n</sub>) est croissante et converge vers ℓ. Que peut-on dire de u<sub>0</sub> et ℓ ?','u<sub>0</sub> ≤ ℓ',['u<sub>0</sub> ≥ ℓ','u<sub>0</sub> = ℓ','On ne peut rien dire'],
   'Croissante : tous les termes sont ≤ ℓ (le passage à la limite dans u<sub>n</sub> ≥ u<sub>0</sub> donne ℓ ≥ u<sub>0</sub>). Utile pour éliminer une solution de ℓ = f(ℓ).',false);},
function(){ var a=R(1,4),b=R(1,4);
  var q=P([3,4,5]),u0=P([1,2,3]);
  return mk('(u<sub>n</sub>) est géométrique de raison '+q+' et u<sub>0</sub> = '+u0+'. Alors lim S<sub>n</sub> = lim (u<sub>0</sub> + … + u<sub>n</sub>) vaut :',INF,[MINF,'0',N(u0/(1-q),2)],
   'La raison est &gt; 1 et u<sub>0</sub> &gt; 0 : les termes tendent vers +∞, donc la somme aussi. (La formule u<sub>0</sub>/(1 − q) ne vaut que pour |q| &lt; 1.)',false);},
function(){ var q=P([0.5,0.2,0.8]),u0=P([2,5,10]);
  return mk('Avec la suite géométrique de raison '+N(q,1)+' et de premier terme u<sub>0</sub> = '+u0+', la suite (u<sub>n</sub>) est :','décroissante et converge vers 0',
   ['croissante et converge vers 0','décroissante et diverge vers −∞','croissante et diverge vers +∞'],
   'u<sub>0</sub> &gt; 0 et 0 &lt; q &lt; 1 : les termes diminuent et tendent vers 0.',false);},
function(){ var q=P([2,3,1.5]),u0=P([-1,-2,-3]);
  return mk('(u<sub>n</sub>) est géométrique de raison '+N(q,1)+' et de premier terme '+N(u0,0)+'. Sa limite est :',MINF,[INF,'0',NOL],
   'q &gt; 1 donc q<sup>n</sup> → +∞ ; comme u<sub>0</sub> &lt; 0 : <b>−∞</b>.',true);},
function(){ var u0=P([0.5,2,3]),n=P([1,2]);
  var l=1-0;
  return mk('Pour u<sub>n+1</sub> = u<sub>n</sub> + 1/u<sub>n</sub> avec u<sub>0</sub> = 1, une limite finie ℓ vérifierait ℓ = ℓ + 1/ℓ. Que conclut-on ?','C\'est impossible : la suite n\'est pas majorée et tend vers +∞',
   ['ℓ = 1','ℓ = 0','La suite converge vers 1/ℓ'],'ℓ = ℓ + 1/ℓ donne 1/ℓ = 0 : impossible. Croissante non majorée ⇒ diverge vers +∞.',false);},
function(){ var q=P([0.5,0.6,0.9,1.5,1.2,-0.5]);
  var a=q>1?'croissante':'décroissante'; if(q<0)throw 0;
  return mk('Pour la suite géométrique de premier terme 1 et de raison '+N(q,1)+', le rapport u<sub>n+1</sub>/u<sub>n</sub> vaut :',N(q,1),['1',N(1/q,2),N(q-1,1)],
   'Dans une suite géométrique, le quotient de deux termes consécutifs est la raison.',false);},
function(){ var ap=R(2,6);
  return mk('On trace la droite d\'équation y = x et la courbe de f pour représenter u<sub>n+1</sub> = f(u<sub>n</sub>). Pour passer de u<sub>n</sub> à u<sub>n+1</sub> sur l\'axe des abscisses, on utilise :',
   'la courbe de f (pour lire l\'ordonnée) puis la droite y = x (pour reporter)',['la droite y = x seulement','l\'axe des ordonnées seulement','la tangente à la courbe'],
   'On monte jusqu\'à la courbe (ordonnée f(u<sub>n</sub>) = u<sub>n+1</sub>) puis on reporte cette valeur sur l\'axe des abscisses avec la droite y = x.',false);}
,
function(){ var a=R(2,6),k=P([1,2]);
  var f=(k==1)?a+' − e<sup>−x</sup>':a+' − e<sup>−x²</sup>';
  var ok=(k==1)?'Croissante sur ℝ':'Croissante sur [0 ; +∞[';
  return mk('La fonction f définie par f(x) = '+f+' est :',ok,['Décroissante sur ℝ','Décroissante sur [0 ; +∞[','Croissante sur ]−∞ ; 0]'],
   (k==1)?'f\'(x) = e<sup>−x</sup> &gt; 0 : f est <b>croissante</b> sur ℝ.':'f\'(x) = 2x·e<sup>−x²</sup> ≥ 0 pour x ≥ 0 : f est <b>croissante</b> sur [0 ; +∞[.',true);},
function(){ var v0=P([1,2,3]);
  return mk('v<sub>0</sub> = '+v0+' et v<sub>n+1</sub> = v<sub>n</sub>·e<sup>−v<sub>n</sub></sup>. La suite (v<sub>n</sub>) est :','Décroissante et minorée par 0, donc convergente',['Croissante et majorée, donc convergente','Décroissante et tend vers −∞','Non monotone'],
   'v<sub>n</sub> &gt; 0 donc e<sup>−v<sub>n</sub></sup> &lt; 1 et v<sub>n+1</sub> − v<sub>n</sub> = v<sub>n</sub>(e<sup>−v<sub>n</sub></sup> − 1) &lt; 0. Décroissante, minorée par 0 : <b>elle converge</b>.',true);}
];

/* ================= Chapitre 5 ================= */
/* ---- tableaux de loi ---- */
function loiTab(){ var xs=P([[0,1,2,3],[1,2,3,4],[-1,0,1,2],[0,2,4,6],[-2,0,1,5]]);
  var ps; do{ ps=[R(1,5)*5,R(1,5)*5,R(1,5)*5]; }while(ps[0]+ps[1]+ps[2]>=95);
  ps.push(100-ps[0]-ps[1]-ps[2]); return {xs:xs,ps:ps}; }
var B5=[
function(){ var n=R(4,10),p=P([0.2,0.3,0.4,0.6,0.7]),k=R(1,n-1),q=1-p;
  var ok=fr(bp(n,p,k));
  return mk('X suit B('+n+' ; '+N(p,1)+'). Que vaut P(X = '+k+') (arrondi à 10<sup>−3</sup>) ?',ok,
   [fr(Math.pow(p,k)*Math.pow(q,n-k)),fr(C(n,k)*Math.pow(p,n-k)*Math.pow(q,k)),fr(cum(n,p,k))],
   'P(X = '+k+') = C('+n+','+k+') × '+N(p,1)+'<sup>'+k+'</sup> × '+N(q,1)+'<sup>'+(n-k)+'</sup> = C('+n+','+k+') = '+C(n,k)+' ⇒ <b>'+ok+'</b>.',false);},
function(){ var n=P([10,20,25,40,50,100]),p=P([0.1,0.2,0.3,0.4,0.05]);
  return mk('X suit B('+n+' ; '+N(p,2)+'). Que vaut E(X) ?',N(n*p,2),[N(n*(1-p),2),N(n*p*(1-p),2),N(n+p,2)],
   'E(X) = np = '+n+' × '+N(p,2)+' = <b>'+N(n*p,2)+'</b>.',false);},
function(){ var n=P([10,20,40,50,100]),p=P([0.1,0.2,0.3,0.4,0.5]);
  return mk('X suit B('+n+' ; '+N(p,1)+'). Que vaut V(X) ?',N(n*p*(1-p),2),[N(n*p,2),N(Math.sqrt(n*p*(1-p)),2),N(n*p*p,2)],
   'V(X) = np(1 − p) = '+n+' × '+N(p,1)+' × '+N(1-p,1)+' = <b>'+N(n*p*(1-p),2)+'</b>.',false);},
function(){ var n=P([10,20,40,50,100]),p=P([0.1,0.2,0.3,0.4,0.5]);
  return mk('X suit B('+n+' ; '+N(p,1)+'). L\'écart type σ(X) vaut (arrondi à 10<sup>−2</sup>) :',N(Math.sqrt(n*p*(1-p)),2),[N(n*p*(1-p),2),N(n*p,2),N(Math.sqrt(n*p),2)],
   'σ = √(np(1 − p)) = √'+N(n*p*(1-p),2)+' ≈ <b>'+N(Math.sqrt(n*p*(1-p)),2)+'</b>.',false);},
function(){ var n=R(3,12),p=P([0.1,0.2,0.3,0.4,0.5]);
  var ok=fr(1-Math.pow(1-p,n));
  return mk('X suit B('+n+' ; '+N(p,1)+'). Que vaut P(X ≥ 1) (arrondi à 10<sup>−3</sup>) ?',ok,[fr(Math.pow(1-p,n)),fr(1-Math.pow(p,n)),fr(n*p)],
   'P(X ≥ 1) = 1 − P(X = 0) = 1 − '+N(1-p,1)+'<sup>'+n+'</sup> ≈ <b>'+ok+'</b>.',false);},
function(){ var k=R(3,8),a=R(2,5),b=a+R(2,4),T=P([0,1,2,3,4]);
  var L=[
   ['« au moins '+k+' succès »','1 − P(X ≤ '+(k-1)+')',['1 − P(X ≤ '+k+')','P(X ≤ '+k+')','P(X ≤ '+(k-1)+')']],
   ['« plus de '+k+' succès » (strictement)','1 − P(X ≤ '+k+')',['1 − P(X ≤ '+(k-1)+')','P(X ≤ '+k+')','P(X ≥ '+(k-1)+')']],
   ['« au plus '+k+' succès »','P(X ≤ '+k+')',['P(X ≤ '+(k-1)+')','1 − P(X ≤ '+k+')','P(X ≥ '+k+')']],
   ['« moins de '+k+' succès » (strictement)','P(X ≤ '+(k-1)+')',['P(X ≤ '+k+')','1 − P(X ≤ '+(k-1)+')','P(X ≥ '+k+')']],
   ['« entre '+a+' et '+b+' succès » (inclus)','P(X ≤ '+b+') − P(X ≤ '+(a-1)+')',['P(X ≤ '+b+') − P(X ≤ '+a+')','P(X ≤ '+b+') + P(X ≤ '+(a-1)+')','P(X ≤ '+(b-1)+') − P(X ≤ '+(a-1)+')']]];
  var e=L[T];
  return mk('Pour X ~ B(n ; p), l\'événement '+e[0]+' a pour probabilité :',e[1],e[2],'Pour une variable à valeurs entières, « X &lt; k » = « X ≤ k − 1 » et « X ≥ k » est le contraire de « X ≤ k − 1 ».',false);},
function(){ var L=[
 ['On tire <b>avec remise</b> 5 boules dans une urne contenant 3 rouges et 7 noires. X est le nombre de boules rouges.',1,'Épreuves identiques et indépendantes (avec remise) : B(5 ; 0,3).'],
 ['On tire <b>sans remise</b> 5 boules dans une urne de 10 boules dont 3 rouges. X est le nombre de boules rouges.',0,'Sans remise, la composition de l\'urne change : épreuves non indépendantes.'],
 ['On lance 8 fois un dé équilibré. X est le nombre de 6 obtenus.',1,'Répétitions indépendantes de même probabilité 1/6 : B(8 ; 1/6).'],
 ['On lance un dé jusqu\'à obtenir le premier 6. X est le nombre de lancers.',0,'Le nombre de répétitions n\'est pas fixé à l\'avance.'],
 ['On lance 3 dés. X est la somme des faces.',0,'X ne compte pas des succès.'],
 ['Un QCM de 12 questions à 4 choix : on répond au hasard. X est le nombre de bonnes réponses.',1,'B(12 ; 1/4).'],
 ['On lance 10 fois une pièce équilibrée. X est le nombre de Pile.',1,'B(10 ; 0,5).'],
 ['Un joueur dont la probabilité de réussir s\'améliore à chaque tentative tire 10 fois. X est son nombre de réussites.',0,'La probabilité de succès n\'est pas constante.'],
 ['Dans une grande population (assimilé à un tirage avec remise), 6 % des pièces sont défectueuses. On en prélève 50. X est le nombre de pièces défectueuses.',1,'B(50 ; 0,06) : l\'énoncé autorise l\'assimilation avec remise.']];
  var e=P(L);return {q:'X suit-elle une loi binomiale ? '+e[0],o:['Oui','Non'],a:e[1]?0:1,fb:e[2],fix:true};},
function(){ var n=R(5,20),E=[['un 6','1/6'],['un nombre pair','1/2'],['un multiple de 3','1/3'],['un 1 ou un 2','1/3']];
  var e=P(E),p=e[1];
  return mk('On lance '+n+' fois un dé équilibré à 6 faces. X est le nombre de fois où l\'on obtient '+e[0]+'. Quelle est la loi de X ?','B('+n+' ; '+p+')',
   ['B('+p.split('/')[1]+' ; '+n+')','B('+n+' ; '+(p=='1/2'?'1/3':'1/2')+')','B('+n+' ; 1/'+n+')'],
   'n = nombre de répétitions = '+n+' ; p = probabilité du succès « '+e[0]+' » = '+p+'.',false);},
function(){ var a=P([0.4,0.5,0.6,0.7]),p1=P([2,3,4,5]),p2=P([6,8,10]);
  var ok=a*p1/100+(1-a)*p2/100;
  return mk('Un fournisseur A livre '+Math.round(a*100)+' % des pièces ('+p1+' % défectueuses), un fournisseur B le reste ('+p2+' % défectueuses). Quelle est la probabilité qu\'une pièce soit défectueuse ?',N(ok,4),
   [N(a*p1/100,4),N((p1+p2)/200,4),N((p1+p2)/100,4)],
   'Probabilités totales : P(D) = '+N(a,1)+' × '+N(p1/100,2)+' + '+N(1-a,1)+' × '+N(p2/100,2)+' = <b>'+N(ok,4)+'</b>.',false);},
function(){ var a=P([0.4,0.5,0.6,0.7]),p1=P([2,3,4,5]),p2=P([6,8,10]);
  var pd=a*p1/100+(1-a)*p2/100,ok=a*p1/100/pd;
  return mk('Même situation (A : '+Math.round(a*100)+' % des pièces, '+p1+' % défectueuses ; B : '+p2+' % défectueuses). Une pièce est défectueuse : probabilité qu\'elle vienne de A (arrondi à 10<sup>−3</sup>) ?',fr(ok),
   [fr(a),fr(a*p1/100),fr(1-ok)],
   'P<sub>D</sub>(A) = P(A ∩ D)/P(D) = '+N(a*p1/100,4)+' / '+N(pd,4)+' ≈ <b>'+fr(ok)+'</b>.',false);},
function(){ var T=P([[0.2,0.5,0.3],[0.1,0.6,0.3],[0.25,0.25,0.5],[0.4,0.4,0.2],[0.3,0.3,0.4]]),x=P([[-1,2,5],[0,1,3],[-2,0,4],[1,2,6]]);
  var E=T[0]*x[0]+T[1]*x[1]+T[2]*x[2];
  return mk('X prend les valeurs '+x.map(function(v){return N(v,0);}).join(' ; ')+' avec les probabilités '+T.map(function(v){return N(v,2);}).join(' ; ')+'. Que vaut E(X) ?',N(E,2),
   [N((x[0]+x[1]+x[2])/3,2),N(E+1,2),N(T[2]*x[0]+T[1]*x[1]+T[0]*x[2],2)],
   'E(X) = somme des p<sub>i</sub> x<sub>i</sub> = <b>'+N(E,2)+'</b> (moyenne <i>pondérée</i>).',false);},
function(){ var T=P([[0.2,0.5,0.3],[0.1,0.6,0.3],[0.25,0.25,0.5],[0.4,0.4,0.2]]),x=P([[-1,2,5],[0,1,3],[-2,0,4],[1,2,6]]);
  var E=T[0]*x[0]+T[1]*x[1]+T[2]*x[2],E2=T[0]*x[0]*x[0]+T[1]*x[1]*x[1]+T[2]*x[2]*x[2],V=E2-E*E;
  return mk('X prend les valeurs '+x.map(function(v){return N(v,0);}).join(' ; ')+' avec les probabilités '+T.map(function(v){return N(v,2);}).join(' ; ')+'. Que vaut V(X) ?',N(V,4),
   [N(E2,4),N(E*E,4),N(Math.sqrt(V),4)],'V(X) = E(X²) − E(X)² = '+N(E2,4)+' − '+N(E*E,4)+' = <b>'+N(V,4)+'</b>.',false);},
function(){ var cf=P([[25,0.2,2],[100,0.5,5],[36,0.5,3],[100,0.2,4],[16,0.5,2],[64,0.5,4]]),n=cf[0],p=cf[1],sg=cf[2];
  return mk('X suit la loi B('+n+' ; '+N(p,2)+'). Écart-type σ(X) ?',String(sg),[N(n*p,0),N(n*p*(1-p),0),String(sg+1)].filter(function(x){return x!==String(sg);}),
   'V(X) = np(1 − p) = '+n+' × '+N(p,2)+' × '+N(1-p,2)+' = '+N(n*p*(1-p),0)+', donc σ(X) = <b>'+sg+'</b>.',false);},
function(){ var n=R(5,10),k=R(2,n-2);
  var ok=C(n,k);
  return mk('Que vaut le coefficient binomial C('+n+', '+k+') (nombre de chemins avec '+k+' succès parmi '+n+') ?',String(ok),[String(n*k),String(C(n,k+1)),String(Math.pow(n,k))],
   'C('+n+','+k+') = '+n+'! / ('+k+'!×'+(n-k)+'!) = <b>'+ok+'</b>.',false);},
function(){ var n=R(3,6),k=R(1,n-1),ok=cum(n,0.5,k);
  return mk('X suit B('+n+' ; 0,5). Que vaut P(X ≤ '+k+') (arrondi à 10<sup>−3</sup>) ?',fr(ok),[fr(bp(n,0.5,k)),fr(cum(n,0.5,k-1)),fr(1-ok)],
   'P(X ≤ '+k+') = '+Array.apply(null,Array(k+1)).map(function(_,i){return 'P(X = '+i+')';}).join(' + ')+' ≈ <b>'+fr(ok)+'</b>. (À la calculatrice : loi binomiale, P(X ≤ '+k+') avec n = '+n+' et p = 0,5.)',false);},
function(){ var cf=P([[10,0.3],[12,0.5],[20,0.1],[15,0.4],[8,0.5]]),n=cf[0],p=cf[1],al=P([0.9,0.95]);
  var cum=0,k,pc=0;for(k=0;k<=n;k++){pc=cum;cum+=C(n,k)*Math.pow(p,k)*Math.pow(1-p,n-k);if(cum>=al)break;}
  if(Math.abs(cum-al)<1e-9||Math.abs(pc-al)<1e-9||k<1)throw 0;
  return mk('X suit la loi B('+n+' ; '+N(p,2)+'). Plus petit entier k tel que P(X ≤ k) ≥ '+N(al,2)+' ? (calculatrice)',String(k),[String(k-1),String(k+1),String(Math.round(n*p))],
   'On dresse le tableau de P(X ≤ k) : P(X ≤ '+(k-1)+') ≈ '+N(pc,3)+' &lt; '+N(al,2)+' et P(X ≤ '+k+') ≈ '+N(cum,3)+' ≥ '+N(al,2)+'. Donc k = <b>'+k+'</b>.',false);},
function(){ var n=R(8,30),p=P([0.1,0.2,0.3,0.4,0.6]);
  var m=(n+1)*p; if(Math.abs(m-Math.round(m))<1e-9)throw 0; var k=Math.floor(m);
  var best=0,bi=0;for(var i=0;i<=n;i++){var v=bp(n,p,i);if(v>best){best=v;bi=i;}}
  if(bi!=k)throw new Error('mode');
  return mk('X suit B('+n+' ; '+N(p,1)+'). Pour quelle valeur de k la probabilité P(X = k) est-elle maximale ?',String(k),[String(k+1),String(k-1),String(Math.round(n*(1-p)))],
   'P(X = k+1) &gt; P(X = k) ⇔ k &lt; (n+1)p − 1 = '+N(m-1,2)+'. Le maximum est en k = ⌊(n+1)p⌋ = <b>'+k+'</b>.',false);},
function(){ var a=P([0.5,0.2,0.4,0.25]),b=P([0.5,0.2,0.1,0.25]),c=P([0.5,0.4,0.2,0.1]);
  var ok=a*b*c;
  return mk('Trois épreuves indépendantes ont pour probabilités de succès '+N(a,2)+', '+N(b,2)+' et '+N(c,2)+'. Probabilité des trois succès ?',N(ok,4),[N(a+b+c,4),N((a+b+c)/3,4),N((1-a)*(1-b)*(1-c),4)],
   'Principe multiplicatif : '+N(a,2)+' × '+N(b,2)+' × '+N(c,2)+' = <b>'+N(ok,4)+'</b>.',false);},
function(){ var p=P([0.2,0.3,0.4,0.6,0.7]);
  return mk('X suit la loi de Bernoulli de paramètre '+N(p,1)+'. Que vaut V(X) ?',N(p*(1-p),2),[N(p,1),N(p*p,2),N(1-p,1)],'V(X) = p(1 − p) = '+N(p,1)+' × '+N(1-p,1)+' = <b>'+N(p*(1-p),2)+'</b>.',false);},
function(){ var n=R(3,6),p=P([0.5,0.6,0.7,0.8,0.9]);
  var ok=Math.pow(p,n);
  return mk('X suit B('+n+' ; '+N(p,1)+'). Que vaut P(X = '+n+') ?',N(ok,4),[N(n*p,2),N(1-Math.pow(p,n),4),N(Math.pow(1-p,n),4)],'Un seul chemin : '+N(p,1)+'<sup>'+n+'</sup> = <b>'+N(ok,4)+'</b>.',false);},
function(){ var x=P([0.15,0.2,0.3,0.25]),y=P([0.35,0.3,0.1,0.5]);
  if(x+y>=1)throw 0;
  return mk('X prend les valeurs 1, 2 et 3 avec les probabilités '+N(x,2)+' ; '+N(y,2)+' et a. Que vaut a ?',N(1-x-y,2),[N(x+y,2),N(1-x,2),N(1-y,2)],'La somme des probabilités vaut 1 : a = 1 − '+N(x,2)+' − '+N(y,2)+' = <b>'+N(1-x-y,2)+'</b>.',false);},
function(){ var n=P([10,20,30]),p=P([0.2,0.3,0.4,0.5]),a=P([2,3,5]),b=P([1,2,4]);
  return mk('X suit B('+n+' ; '+N(p,1)+'). Le gain d\'un jeu est G = '+a+'X − '+b+'. Que vaut E(G) ?',N(a*n*p-b,2),[N(a*n*p+b,2),N(n*p-b,2),N(a*a*n*p-b,2)],
   'E(G) = aE(X) + b = '+a+' × '+N(n*p,2)+' − '+b+' = <b>'+N(a*n*p-b,2)+'</b>.',false);},
function(){ var L=[
 ['Si X suit B(1 ; 0,5), alors P(X ≥ 1) = 1 − P(X ≤ 1).',0,'P(X ≥ 1) = 1 − P(X ≤ <b>0</b>) = 1 − P(X = 0) = 0,5.'],
 ['Si X suit une loi binomiale, E(X) est forcément un entier.',0,'E(X) = np n\'est pas forcément entier (ex. B(5 ; 0,3) : 1,5).'],
 ['Pour X ~ B(n ; 0,5), P(X = k) = P(X = n − k).',1,'Symétrie : C(n,k) = C(n,n−k) et p = 1 − p.'],
 ['L\'écart type de X ~ B(n ; p) est np(1 − p).',0,'C\'est la <b>variance</b>. L\'écart type est √(np(1 − p)).'],
 ['La somme P(X = 0) + … + P(X = n) vaut 1.',1,'La somme des probabilités d\'une loi vaut toujours 1.'],
 ['E(X) n\'est pas forcément une valeur prise par X.',1,'Par exemple, E(X) = 1,5 pour B(5 ; 0,3).'],
 ['Pour X ~ B(n ; p), P(X ≥ k) = 1 − P(X ≤ k).',0,'P(X ≥ k) = 1 − P(X ≤ <b>k − 1</b>).'],
 ['Si X ~ B(10 ; 0,3), alors V(X) = np(1 − p) = 2,1.',1,'V(X) = 10 × 0,3 × 0,7 = 2,1.']];
  var e=P(L);return vf(e[0],e[1],e[2]);},
function(){ return mk('Sur la calculatrice, pour avoir P(X ≤ k) avec X ~ B(n ; p), on choisit dans le menu de la loi binomiale :','la probabilité cumulée (P(X ≤ k))',['la probabilité ponctuelle (P(X = k))','le coefficient binomial C(n, k)','l\'espérance np'],
   'La probabilité ponctuelle donne P(X = k) ; la probabilité <i>cumulée</i> donne P(X ≤ k).',false);},
function(){ return mk('Que signifie E(X) = 2,4 pour le nombre de succès X de 6 épreuves ?','En moyenne, sur de nombreuses séries de 6 épreuves, on obtient 2,4 succès par série',
   ['On obtient toujours 2,4 succès','Il y a une probabilité 2,4 d\'avoir un succès','Le plus probable est d\'obtenir 2,4 succès'],'E(X) est une <b>moyenne</b> à long terme, pas une valeur prise par X.',false);},
function(){ var L=loiTab(),a=L.ps[3],i=R(0,3),ps=L.ps.slice(),m=ps[i];
  var d=['0,'+(i+1)+'0'];var tot=100-(ps.reduce(function(x,y){return x+y;},0)-m);
  var txt=L.xs.map(function(x,j){return 'P(X = '+x+') = '+(j==i?'a':N(ps[j]/100,2));}).join(' ; ');
  return mk('La loi de X est donnée par : '+txt+'. Quelle est la valeur de a ?',N(m/100,2),[N((100-m)/100,2),N((m+5)/100,2),N(Math.abs(m-5)/100+0.1,2),N(m/50,2)],
   'La somme des probabilités vaut 1 : a = 1 − (somme des autres) = <b>'+N(m/100,2)+'</b>.',false);},
function(){ var L=loiTab(),E=0,E2=0;L.xs.forEach(function(x,j){E+=x*L.ps[j]/100;E2+=x*x*L.ps[j]/100;});
  var ok=N(E,2);
  return mk('Loi de X : valeurs '+L.xs.map(function(x){return N(x,0);}).join(' ; ')+' de probabilités '+L.ps.map(function(p){return N(p/100,2);}).join(' ; ')+'. Que vaut E(X) ?',ok,[N(L.xs.reduce(function(a,b){return a+b;},0)/4,2),N(E+0.5,2),N(E2,2),N(E-0.3,2)],
   'E(X) = Σ x<sub>i</sub>P(X = x<sub>i</sub>) = <b>'+ok+'</b>.',false);},
function(){ var L=loiTab(),E=0,E2=0;L.xs.forEach(function(x,j){E+=x*L.ps[j]/100;E2+=x*x*L.ps[j]/100;});
  var V=E2-E*E,ok=N(V,4);
  return mk('Loi de X : valeurs '+L.xs.map(function(x){return N(x,0);}).join(' ; ')+' de probabilités '+L.ps.map(function(p){return N(p/100,2);}).join(' ; ')+'. Que vaut V(X) ?',ok,[N(E2,4),N(E*E,4),N(Math.sqrt(Math.abs(V)),4),N(V+0.25,4)],
   'V(X) = E(X²) − E(X)² = '+N(E2,4)+' − '+N(E*E,4)+' = <b>'+ok+'</b>.',false);},
function(){ var L=loiTab(),j=R(1,2),s=0;for(var i=j;i<4;i++)s+=L.ps[i];
  var ok=N(s/100,2),b=[];for(var i=j+1;i<4;i++){var t=0;for(var k=i;k<4;k++)t+=L.ps[k];b.push(N(t/100,2));}
  return mk('Loi de X : valeurs '+L.xs.map(function(x){return N(x,0);}).join(' ; ')+' de probabilités '+L.ps.map(function(p){return N(p/100,2);}).join(' ; ')+'. Que vaut P(X ≥ '+L.xs[j]+') ?',ok,b.concat([N(L.ps[j]/100,2),N(1-s/100,2)]),
   'On additionne les probabilités des valeurs ≥ '+L.xs[j]+' : <b>'+ok+'</b>.',false);},
function(){ var n=P([3,4,5]),p=P([0.2,0.3,0.4,0.5]),k=R(0,n),E=0,E2=0,t=[];for(var i=0;i<=n;i++){t.push(bp(n,p,i));E+=i*t[i];}
  var ok=N(E,2);
  return mk('On construit le tableau de la loi de X ~ B('+n+' ; '+N(p,1)+') et on calcule Σ k·P(X = k). On trouve :',ok,[N(E+0.5,2),N(n*p*(1-p),2),N(n*p*p,2),N(n/p,2)],
   'On retrouve E(X) = np = '+n+' × '+N(p,1)+' = <b>'+ok+'</b>.',false);}
];
/* ================= Chapitre 1 : récurrence et limites de suites ================= */
var lin=function(a,b){var s='';if(a!=0){s+=(a==1?'':a==-1?'−':N(a,0))+'n';}if(b!=0){s+=(b>0&&s?' + ':b<0?(s?' − ':'−'):'')+N(Math.abs(b),0);}return s||'0';};
var gcd=function(a,b){a=Math.abs(a);b=Math.abs(b);while(b){var t=a%b;a=b;b=t;}return a;};
var FRX=function(a,c){if(c<0){a=-a;c=-c;}var g=gcd(a,c);a/=g;c/=g;return c==1?Fx(a,0):Fx(a,0)+'/'+c;};
var cf=function(a,v){return a==1?v:a==-1?'−'+v:Fx(a,0)+v;};
var eqs=function(a,b,c,d){var o='';[[a,'x'],[b,'y'],[c,'z']].forEach(function(t){if(t[0]==0)return;var ab=Math.abs(t[0]);o+=(o?(t[0]<0?' − ':' + '):(t[0]<0?'−':''))+(ab==1?'':ab)+t[1];});if(d!=0)o+=(d<0?' − ':' + ')+Math.abs(d);return o+' = 0';};
var B1=[
function(){ var a=P([-3,-2,-1,1,2,3,5]),b=P([-4,-2,1,3,6]),c=P([-5,-1,2,7]);
  var ok=a>0?INF:MINF;
  return mk('Limite de u<sub>n</sub> = '+cf(a,'n²')+' '+(b<0?'− ':'+ ')+Math.abs(b)+'n '+(c<0?'− ':'+ ')+Math.abs(c)+' ?',ok,[INF,MINF,'0',NOL].concat([a>0?MINF:INF]),
   'Pour un polynôme, on garde le terme de plus haut degré : '+cf(a,'n²')+'. Limite <b>'+ok+'</b>.',true);},
function(){ var a=P([2,3,4,6,-3,-2,5]),c=P([1,2,3,4,5]),b=P([1,2,3,-1,-4]),d=P([1,2,5,-3]);
  var ok=FRX(a,c);
  return mk('Limite de u<sub>n</sub> = ('+lin(a,b)+') / ('+lin(c,d)+') ?',ok,[FRX(c,a),Fx(a,0),'0',INF,MINF],
   'On divise par n : le quotient tend vers a/c = '+Fx(a,0)+'/'+Fx(c,0)+' = <b>'+ok+'</b>.',false);},
function(){ var p=P([2,3]),q=P([2,3]);var A=P([1,2,3]),B=P([1,2,5]);if(p==q)throw 0;
  var ok=p>q?INF:'0';
  return mk('Limite de u<sub>n</sub> = ('+cf(A,'n<sup>'+p+'</sup>')+' + 1) / ('+cf(B,'n<sup>'+q+'</sup>')+' + 3) ?',ok,[INF,'0',FRX(A,B),MINF,'1'],
   'On compare les degrés : numérateur de degré '+p+', dénominateur de degré '+q+'. Limite <b>'+ok+'</b>.',false);},
function(){ var a=P([2,3,4,5]),b=P([1,2,3]),A=P([100,500,1000,2000]);
  var n=Math.floor((A-b)/a)+1;
  return mk('u<sub>n</sub> = '+a+'n + '+b+'. Quel est le plus petit entier n tel que u<sub>n</sub> &gt; '+A+' ?',n,[n-1,n+1,n+2,Math.round(A/a)],
   a+'n + '+b+' &gt; '+A+' ⇔ n &gt; '+N((A-b)/a,2)+' : le plus petit entier est <b>'+n+'</b>.',false);},
function(){ var k=P([1,2,3,5]),p=P([2,3,4]);var n=Math.pow(10,p)-k+1;
  return mk('À partir de quel entier n a-t-on 1/(n + '+k+') &lt; 10<sup>−'+p+'</sup> ?',n,[n-1,n+1,Math.pow(10,p),Math.pow(10,p)-k],
   '1/(n+'+k+') &lt; 10<sup>−'+p+'</sup> ⇔ n + '+k+' &gt; '+Math.pow(10,p)+' ⇔ n ≥ <b>'+n+'</b>.',false);},
function(){ var a=P([2,3,-2,0.5]),b=P([-3,-1,1,4]),u0=P([1,2,3]);var u=u0,t=[u0];for(var i=0;i<3;i++){u=a*u+b;t.push(u);}
  var ok=N(t[3],3);
  return mk('u<sub>0</sub> = '+u0+' et u<sub>n+1</sub> = '+N(a,1)+'u<sub>n</sub> '+(b<0?'− ':'+ ')+Math.abs(b)+'. Que vaut u<sub>3</sub> ?',ok,[N(t[2],3),N(a*t[3]+b,3),N(t[3]+1,3),N(a*u0+b,3)],
   'u<sub>1</sub> = '+N(t[1],3)+', u<sub>2</sub> = '+N(t[2],3)+', u<sub>3</sub> = <b>'+ok+'</b>.',false);},
function(){ var v=P([0,1]);
  return v?vf('Pour démontrer une propriété par récurrence, il suffit de démontrer l\'hérédité.',false,'Il faut <b>aussi</b> l\'initialisation : sans elle, « héréditaire » ne prouve rien (exemple : « 2<sup>n</sup> &lt; 0 » est héréditaire !).')
   :vf('Dans l\'hérédité, on suppose la propriété vraie au rang k et on démontre qu\'elle est vraie au rang k + 1.',true,'C\'est exactement la structure de l\'hérédité (k est un entier fixé).');},
function(){ var k=P([1,2,3]);var f=P(['sin n','cos n','(−1)<sup>n</sup>']);
  return mk('Limite de u<sub>n</sub> = ('+f+') / (n + '+k+') ?','0',[INF,'1',NOL,MINF],
   'Encadrement −1/(n+'+k+') ≤ u<sub>n</sub> ≤ 1/(n+'+k+') et théorème des gendarmes : limite <b>0</b>.',true);},
function(){ var ok='+∞ − ∞';
  return mk('Laquelle de ces formes est indéterminée ?',ok,['+∞ + ∞','(+∞) × (+∞)','5 / (+∞)'],
   'La somme de deux infinis de signes opposés est une forme indéterminée : on ne peut pas conclure sans transformer.',false);},
function(){ var p=P([[3,2],[6,4],[9,6],[5,2],[10,4],[4,1],[8,2]]);var a=p[0],b=p[1],k=P([1,2,3,5]);var ok=N(a/b,2);
  return mk('Limite de u<sub>n</sub> = ('+a+'n² + '+k+'n) / ('+b+'n² − '+k+') ?',ok,[N(b/a,2),'0',INF,N(a,0)].filter(function(x){return x!==ok;}),
   'Forme indéterminée ∞/∞ : je factorise par le terme de plus haut degré, n², au numérateur et au dénominateur : u<sub>n</sub> = ('+a+' + '+k+'/n) / ('+b+' − '+k+'/n²) → '+a+'/'+b+' = <b>'+ok+'</b>.',false);},
function(){ var ok='On ne peut pas conclure';
  return mk('On a u<sub>n</sub> ≤ v<sub>n</sub> pour tout n et lim v<sub>n</sub> = +∞. Que peut-on dire de lim u<sub>n</sub> ?',ok,[INF,MINF,'0'],
   'Le théorème de comparaison dit : u<sub>n</sub> ≥ v<sub>n</sub> et v<sub>n</sub> → +∞ donne u<sub>n</sub> → +∞. Ici l\'inégalité est dans l\'autre sens : on ne peut rien conclure.',false);},
function(){ var a=P([2,3,4,5]),k=P([1,2,3,4]);var b=a*(1-k);
  var lin=function(c,d){var m=function(t){return t.replace(/-/g,'−');};return m((c===1?'':c===-1?'−':String(c))+'x'+(d===0?'':(d<0?' − ':' + ')+Math.abs(d)));};
  var ok='('+lin(-a,a-b)+')e<sup>−x</sup>';
  return mk('Dérivée de f(x) = ('+lin(a,b)+')e<sup>−x</sup> ?',ok,['('+lin(a,a+b)+')e<sup>−x</sup>','('+lin(a,b)+')e<sup>−x</sup>','('+lin(-a,-a-b)+')e<sup>−x</sup>'].filter(function(x){return x!=='('+lin(-a,a-b)+')e<sup>−x</sup>';}),
   'f = uv avec u = '+lin(a,b)+', v = e<sup>−x</sup>, v\' = −e<sup>−x</sup> : f\' = u\'v + uv\' = ('+a+' − ('+lin(a,b)+'))e<sup>−x</sup> = <b>'+ok+'</b>.',false);},
function(){ var a=P([2,3,4]),k=P([1,2,3,4]);var b=a*(1-k);
  var lin=function(c,d){var m=function(t){return t.replace(/-/g,'−');};return m((c===1?'':c===-1?'−':String(c))+'x'+(d===0?'':(d<0?' − ':' + ')+Math.abs(d)));};
  return mk('f(x) = ('+lin(a,b)+')e<sup>−x</sup> sur ℝ. En quelle valeur f admet-elle un maximum ?',N(k,0),[N(-k,0),N(k-1,0),N(k+1,0),N(a,0)].filter(function(x){return x!==N(k,0);}),
   'f\'(x) = ('+lin(-a,a-b)+')e<sup>−x</sup> a le signe de '+lin(-a,a-b)+', positif avant '+k+' puis négatif : maximum en x = <b>'+k+'</b>.',false);},
function(){ var c=P([2,3,4]);
  return mk('f(x) = e<sup>x</sup>/(x + '+c+') sur ]−'+c+' ; +∞[. f\'(x) = e<sup>x</sup>(x + '+(c-1)+')/(x + '+c+')². En quelle valeur f admet-elle un minimum ?',N(1-c,0),[N(c-1,0),N(-c,0),'0',N(c,0)],
   'f\' a le signe de x + '+(c-1)+' : négative avant '+(1-c)+', positive après : minimum en x = <b>'+(1-c)+'</b>.',false);},
function(){ var a=P([2,3,4,5]),b=P([1,2,3,-1,-2]);var ok='('+Fx(a,0)+'x '+(a+b<0?'− ':'+ ')+Math.abs(a+b)+')e<sup>x</sup>';
  return mk('Dérivée de f(x) = ('+Fx(a,0)+'x '+(b<0?'− ':'+ ')+Math.abs(b)+')e<sup>x</sup> ?',ok,['('+Fx(a,0)+'x '+(b<0?'− ':'+ ')+Math.abs(b)+')e<sup>x</sup>',Fx(a,0)+'e<sup>x</sup>','('+Fx(a,0)+'x '+'+ '+(a+b+1)+')e<sup>x</sup>'],
   'f = uv avec u = '+Fx(a,0)+'x '+(b<0?'− ':'+ ')+Math.abs(b)+', v = e<sup>x</sup> : f\' = u\'v + uv\' = ('+Fx(a,0)+' + '+Fx(a,0)+'x '+(b<0?'− ':'+ ')+Math.abs(b)+')e<sup>x</sup> = <b>'+ok+'</b>.',false);}
];

/* ================= Chapitre 2 : droites, plans et vecteurs de l'espace ================= */
var pt=function(p){return '('+p.map(function(x){return Fx(x,0);}).join(' ; ')+')';};
var rp=function(){return [R(-5,5),R(-5,5),R(-5,5)];};
var B2=[
function(){ var A=rp(),B=rp();var v=[B[0]-A[0],B[1]-A[1],B[2]-A[2]];
  return mk('A'+pt(A)+' et B'+pt(B)+'. Coordonnées du vecteur AB ?',pt(v),[pt([-v[0],-v[1],-v[2]]),pt([A[0]+B[0],A[1]+B[1],A[2]+B[2]]),pt([v[0],v[1],-v[2]]),pt([v[1],v[0],v[2]])],
   'AB = (x<sub>B</sub> − x<sub>A</sub> ; y<sub>B</sub> − y<sub>A</sub> ; z<sub>B</sub> − z<sub>A</sub>) = <b>'+pt(v)+'</b> (« arrivée moins départ »).',false);},
function(){ var A=[2*R(-3,3),2*R(-3,3),2*R(-3,3)],B=[2*R(-3,3),2*R(-3,3),2*R(-3,3)];
  var m=[(A[0]+B[0])/2,(A[1]+B[1])/2,(A[2]+B[2])/2];
  return mk('Milieu I de [AB] avec A'+pt(A)+' et B'+pt(B)+' ?',pt(m),[pt([A[0]+B[0],A[1]+B[1],A[2]+B[2]]),pt([(B[0]-A[0])/2,(B[1]-A[1])/2,(B[2]-A[2])/2]),pt([m[0],m[1],-m[2]]),pt([m[1],m[0],m[2]])],
   'Chaque coordonnée de I est la moyenne des coordonnées de A et B : <b>'+pt(m)+'</b>.',false);},
function(){ var u=[R(1,4),R(-4,4),R(-4,4)],k=P([-3,-2,2,3,0.5,-0.5]);var v=[u[0]*k,u[1]*k,u[2]*k];
  return mk('u'+pt(u)+' et v'+pt(v.map(function(x){return Math.round(x*10)/10;}))+' sont colinéaires. Le réel k tel que v = k·u vaut :',N(k,1),[N(-k,1),N(1/k,2),N(k+1,1),'0'],
   'On compare les coordonnées : v = '+N(k,1)+' × u, donc k = <b>'+N(k,1)+'</b>.',false);},
function(){ var A=rp(),B=rp(),C=rp();var D=[A[0]+C[0]-B[0],A[1]+C[1]-B[1],A[2]+C[2]-B[2]];
  return mk('A'+pt(A)+', B'+pt(B)+', C'+pt(C)+'. Coordonnées de D tel que ABCD soit un parallélogramme ?',pt(D),[pt([B[0]+C[0]-A[0],B[1]+C[1]-A[1],B[2]+C[2]-A[2]]),pt([A[0]+B[0]-C[0],A[1]+B[1]-C[1],A[2]+B[2]-C[2]]),pt([(A[0]+C[0])/2,(A[1]+C[1])/2,(A[2]+C[2])/2])],
   'ABCD parallélogramme ⇔ AD = BC, donc D = A + BC = A + C − B = <b>'+pt(D)+'</b>.',false);},
function(){ var u=rp(),v=rp(),a=P([2,3,-1,-2]),b=P([-3,2,1,-2]);var w=[a*u[0]+b*v[0],a*u[1]+b*v[1],a*u[2]+b*v[2]];
  return mk('u'+pt(u)+', v'+pt(v)+'. Coordonnées de '+a+'u '+(b<0?'− ':'+ ')+Math.abs(b)+'v ?',pt(w),[pt([a*u[0]-b*v[0],a*u[1]-b*v[1],a*u[2]-b*v[2]]),pt([u[0]+v[0],u[1]+v[1],u[2]+v[2]]),pt([-w[0],-w[1],-w[2]]),pt([a*u[0]+b*v[0],a*u[1]+b*v[1],w[2]+1])],
   'On calcule coordonnée par coordonnée : <b>'+pt(w)+'</b>.',false);},
function(){ return vf('Deux droites de l\'espace qui n\'ont aucun point commun sont forcément parallèles.',false,'Faux : elles peuvent être <b>non coplanaires</b> (exemple : deux arêtes (AB) et (CG) d\'un cube).');},
function(){ var p=P([2,3,4,-1,-2]),q=P([3,5,-2,2]);var m=1-p-q;
  return mk('A(1 ; 0 ; 0), B(0 ; 1 ; 0), C(0 ; 0 ; 1), D('+Fx(p,0)+' ; '+Fx(q,0)+' ; m). Pour quelle valeur de m les points sont-ils coplanaires ?',N(m,0),[N(m+1,0),N(-m,0),N(p+q,0),N(m-1,0)],
   'AD = a·AB + b·AC donne a = '+Fx(q,0)+', b = m et '+Fx(p-1,0)+' = −a − b, d\'où m = 1 − ('+Fx(p,0)+') − ('+Fx(q,0)+') = <b>'+Fx(m,0)+'</b>.',false);},
function(){ return vf('Trois vecteurs non coplanaires de l\'espace forment une base de l\'espace.',true,'Oui : c\'est la définition d\'une base de l\'espace (tout vecteur s\'écrit alors de façon unique x·i + y·j + z·k).');},
function(){ var a=P([2,3,-1,-2]),b=P([3,-2,2,1]);
  return mk('(u ; v) dirige un plan P et w = '+a+'u '+(b<0?'− ':'+ ')+Math.abs(b)+'v dirige une droite d. Position de d et P ?','d est parallèle à P',['d est sécante à P','d est incluse dans P','d est orthogonale à P'],
   'w est combinaison linéaire de u et v : les vecteurs u, v, w sont coplanaires, donc <b>d est parallèle à P</b> (ou contenue dans P).',true);},
function(){ var A=rp(),v=[R(-3,3),R(1,3),R(-3,3)],t=P([2,3,-1,-2,0.5]);var M=[A[0]+t*v[0],A[1]+t*v[1],A[2]+t*v[2]];
  return mk('A'+pt(A)+', vecteur directeur u'+pt(v)+'. Point M de la droite tel que AM = '+N(t,1)+'·u ?',pt(M.map(function(x){return Math.round(x*10)/10;})),[pt([A[0]-t*v[0],A[1]-t*v[1],A[2]-t*v[2]].map(function(x){return Math.round(x*10)/10;})),pt([t*v[0],t*v[1],t*v[2]].map(function(x){return Math.round(x*10)/10;})),pt([A[0]+v[0],A[1]+v[1],A[2]+v[2]])],
   'M = A + '+N(t,1)+'·u = <b>'+pt(M.map(function(x){return Math.round(x*10)/10;}))+'</b>.',false);}
];

/* ================= Chapitre 3 : limites de fonctions ================= */
var B3=[
function(){ var n=P([2,3,4,5]),s=P(['+','−']);var neg=(s==='−'?n%2==1:false);
  var ok=(s==='+')?INF:(n%2==0?INF:MINF);
  return mk('Limite de x<sup>'+n+'</sup> quand x → '+(s==='+'?'+∞':'−∞')+' ?',ok,[INF,MINF,'0','1'],
   'Puissance '+(n%2==0?'paire':'impaire')+' : '+(s==='+'?'toujours +∞ en +∞':'en −∞ le signe suit la parité de l\'exposant')+' : <b>'+ok+'</b>.',true);},
function(){ var a=P([-3,-1,2,4,5]),s=P(['+','−']);var ok=(s==='+')?INF:MINF;
  return mk('Limite de 1/(x '+(a<0?'+ ':'− ')+Math.abs(a)+') quand x → '+N(a,0)+(s==='+'?'<sup>+</sup>':'<sup>−</sup>')+' ?',ok,[INF,MINF,'0','1'],
   'Quand x → '+N(a,0)+'<sup>'+s+'</sup>, le dénominateur tend vers 0<sup>'+s+'</sup> : l\'inverse tend vers <b>'+ok+'</b>.',true);},
function(){ var a=P([2,3,4,-3,6]),c=P([1,2,3,-1,5]),b=P([1,-2,5]),d=P([-3,4,2]);var ok=FRX(a,c);
  return mk('Limite en +∞ de f(x) = ('+cf(a,'x²')+(b<0?' − ':' + ')+cf(Math.abs(b),'x')+') / ('+cf(c,'x²')+(d<0?' − ':' + ')+Math.abs(d)+') ?',ok,[FRX(c,a),'0',INF,Fx(a,0)],
   'Terme de plus haut degré au numérateur et au dénominateur : '+Fx(a,0)+'x²/'+Fx(c,0)+'x² = <b>'+ok+'</b>.',false);},
function(){ var a=P([2,3,5,-4]),b=P([1,3,-2]);
  return mk('Limite en +∞ de f(x) = '+Fx(a,0)+(b<0?' − ':' + ')+cf(Math.abs(b),'e<sup>−x</sup>')+' ?',Fx(a,0),[Fx(a+b,0),'0',INF,Fx(b,0)],
   'e<sup>−x</sup> → 0 quand x → +∞ : limite <b>'+Fx(a,0)+'</b> (asymptote horizontale y = '+Fx(a,0)+').',false);},
function(){ var n=P([1,2,3,4]);var t=P([0,1,2]);
  var q=['Limite en +∞ de x<sup>'+n+'</sup>e<sup>−x</sup> ?','Limite en +∞ de e<sup>x</sup>/x<sup>'+n+'</sup> ?','Limite en −∞ de x<sup>'+n+'</sup>e<sup>x</sup> ?'][t];
  var ok=[ '0',INF,'0'][t];
  return mk(q,ok,[INF,MINF,'0','1'],'Croissances comparées : l\'exponentielle l\'emporte sur toute puissance de x. Limite <b>'+ok+'</b>.',true);},
function(){ var a=P([2,3,-2,5]),b=P([1,-3,4]),c=P([1,2,-1,3]),d=P([-3,2,4,1]);if(c*d==0)throw 0;
  var h=FRX(a,c),vx=FRX(-d,c);
  return mk('f(x) = ('+cf(a,'x')+(b<0?' − ':' + ')+Math.abs(b)+') / ('+cf(c,'x')+(d<0?' − ':' + ')+Math.abs(d)+'). Équation de l\'asymptote horizontale ?','y = '+h,['y = '+FRX(c,a),'x = '+h,'y = '+vx,'y = 0'],
   'Limite en ±∞ : '+h+'. L\'asymptote horizontale est <b>y = '+h+'</b> (et l\'asymptote verticale x = '+vx+').',false);},
function(){ var f=P(['sin x','cos x']);
  return mk('Limite en +∞ de ('+f+') / x ?','0',[INF,'1',NOL,MINF],
   'Pour x &gt; 0 : −1/x ≤ ('+f+')/x ≤ 1/x ; théorème des gendarmes : limite <b>0</b>.',true);},
function(){ var a=P([1,2,3,5]),b=P([1,-2,3]);var s=P(['+','−']);var ok=(s==='+')?'0':INF;
  return mk('Limite de e<sup>'+cf(-a,'x')+(b<0?' − ':' + ')+Math.abs(b)+'</sup> quand x → '+(s==='+'?'+∞':'−∞')+' ?',ok,[INF,'0','1',MINF],
   'En composant : '+cf(-a,'x')+' + ('+Fx(b,0)+') → '+(s==='+'?'−∞':'+∞')+', et e<sup>X</sup> → '+ok+'. Limite <b>'+ok+'</b>.',true);},
function(){ var a=P([2,4,6,8,10]);var ok=N(a/2,0);
  return mk('Limite en +∞ de √(x² + '+a+'x) − x ?',ok,[N(a,0),'0',INF,N(a/4,2)],
   'Quantité conjuguée : '+a+'x / (√(x²+'+a+'x) + x) → '+a+'/2 = <b>'+ok+'</b>.',false);},
function(){ return vf('La courbe d\'une fonction ne peut jamais couper son asymptote horizontale.',false,'Faux : f(x) = sin(x)/x a pour asymptote y = 0 en +∞ et la courbe coupe cet axe une infinité de fois.');},
function(){ var ok='+∞ − ∞';
  return mk('Laquelle de ces limites conduit à une forme indéterminée ?','lim<sub>x→+∞</sub> (x² − e<sup>x</sup>)',['lim<sub>x→+∞</sub> (x² + e<sup>x</sup>)','lim<sub>x→+∞</sub> (3 − x)','lim<sub>x→0<sup>+</sup></sub> 1/x'],
   'x² → +∞ et e<sup>x</sup> → +∞ : la différence est de la forme +∞ − ∞, indéterminée (on factorise par e<sup>x</sup> et on utilise les croissances comparées).',true);}
];

/* ================= Chapitre 6 : produit scalaire dans l'espace ================= */
var sq=function(n){var r=Math.round(Math.sqrt(n));return r*r==n?String(r):'√'+n;};
var trip=function(){return [R(-4,4),R(-4,4),R(-4,4)];};
var B6=[
function(){ var u=trip(),v=trip();var p=u[0]*v[0]+u[1]*v[1]+u[2]*v[2];
  return mk('u'+pt(u)+' et v'+pt(v)+' dans un repère orthonormé. u·v = ?',N(p,0),[N(-p,0),N(u[0]*v[0]+u[1]*v[1]-u[2]*v[2],0),N(p+1,0),N(u[0]*v[1]+u[1]*v[2]+u[2]*v[0],0)],
   'u·v = xx\' + yy\' + zz\' = <b>'+p+'</b>.',false);},
function(){ var u=trip();var n=u[0]*u[0]+u[1]*u[1]+u[2]*u[2];if(n==0)throw 0;
  return mk('Dans un repère orthonormé, norme de u'+pt(u)+' ?',sq(n),[sq(n+1),sq(Math.abs(u[0]+u[1]+u[2])),String(n),sq(n-1>0?n-1:n+2)],
   '‖u‖ = √(x² + y² + z²) = √'+n+(sq(n)[0]==='√'?'':' = '+sq(n))+'.',false);},
function(){ var a=P([1,2,3]),b=P([1,-1,2,-2]),c=P([1,2,-1,-3]),x=P([1,2,3,-1]),y=P([1,-2,2,3]);
  var s=a*x+b*y;var m=-s/c;if(m!=Math.round(m)||m==0)throw 0;
  return mk('u'+pt([a,b,c])+' et v('+Fx(x,0)+' ; '+Fx(y,0)+' ; m). Pour quelle valeur de m a-t-on u ⊥ v ?',N(m,0),[N(-m,0),N(m+1,0),N(s,0),N(m-1,0)],
   'u·v = '+Fx(a*x,0)+' + ('+Fx(b*y,0)+') + ('+Fx(c,0)+')×m = '+Fx(s,0)+' + ('+Fx(c,0)+')m = 0 ⇔ m = <b>'+Fx(m,0)+'</b>.',false);},
function(){ var t=P([[2,3,6],[1,2,2],[2,6,9],[4,4,7],[2,-3,6],[6,-2,3]]);var l=Math.sqrt(t[0]*t[0]+t[1]*t[1]+t[2]*t[2]);var A=rp();var B=[A[0]+t[0],A[1]+t[1],A[2]+t[2]];
  return mk('A'+pt(A)+' et B'+pt(B)+' dans un repère orthonormé. Distance AB ?',N(l,0),[N(l+1,0),N(l-1,0),N(l*l,0),N(Math.abs(t[0])+Math.abs(t[1])+Math.abs(t[2]),0)],
   'AB = √('+t[0]*t[0]+' + '+t[1]*t[1]+' + '+t[2]*t[2]+') = √'+l*l+' = <b>'+l+'</b>.',false);},
function(){ var n=P([[1,2,2],[2,-1,2],[2,3,6],[1,-2,2],[-2,1,2]]);var A=rp(),w=trip();if(!w[0]&&!w[1]&&!w[2])throw 0;
  var yes=R(0,1)===0;
  if(yes){ var r=trip();var c=[n[1]*r[2]-n[2]*r[1],n[2]*r[0]-n[0]*r[2],n[0]*r[1]-n[1]*r[0]];if(!c[0]&&!c[1]&&!c[2])throw 0;w=c; }
  var M=[A[0]+w[0],A[1]+w[1],A[2]+w[2]];var p=w[0]*n[0]+w[1]*n[1]+w[2]*n[2];if(!yes&&p===0)throw 0;
  return mk('Le plan P passe par A'+pt(A)+' et a pour vecteur normal n'+pt(n)+'. Le point M'+pt(M)+' appartient-il à P ?',yes?'Oui, car AM·n = 0':'Non, car AM·n = '+p,[yes?'Non, car AM·n ≠ 0':'Oui, car AM·n = 0',yes?'Non, car AM = n':'On ne peut pas savoir',yes?'Oui, car AM est colinéaire à n':'Non, car AM est colinéaire à n'],
   'AM'+pt(w)+' donc AM·n = <b>'+p+'</b> : '+(yes?'nul, M est dans P.':'non nul, M n\'est pas dans P.'),false);},
function(){ var n=P([[1,2,2],[2,-1,2],[2,3,6],[4,4,7],[-2,1,2]]);var A=rp(),w=trip();var p=w[0]*n[0]+w[1]*n[1]+w[2]*n[2];if(p===0)throw 0;
  var M=[A[0]+w[0],A[1]+w[1],A[2]+w[2]];var l=Math.sqrt(n[0]*n[0]+n[1]*n[1]+n[2]*n[2]);var ok=N(Math.abs(p)/l,2);
  return mk('Le plan P passe par A'+pt(A)+' et a pour vecteur normal n'+pt(n)+'. Distance du point M'+pt(M)+' à P (au centième) ?',ok,[N(Math.abs(p),2),N(Math.abs(p)*l,2),N(Math.abs(p)/(l*l),2),N((Math.abs(p)+1)/l,2)],
   'Le projeté H vérifie H = M + t·n et AH·n = 0, d\'où t = −AM·n/‖n‖² ; MH = |t|·‖n‖ = |AM·n|/‖n‖ = '+Math.abs(p)+'/'+l+' = <b>'+ok+'</b>.',false);},
function(){ return vf('Deux droites orthogonales de l\'espace sont toujours perpendiculaires (sécantes).',false,'Faux : elles peuvent être non coplanaires (par exemple (EH) et (BF) dans un cube) ; « perpendiculaires » = orthogonales <b>et</b> sécantes.');},
function(){ var a=P([1,2,3,5]);var t=R(0,2);
  var q=['AB·AG','AC·AG','AH·BF'][t],ok=[a*a,2*a*a,a*a][t];
  return mk('ABCDEFGH est un cube d\'arête '+a+'. Que vaut '+q+' ?',N(ok,0),[N(ok+a*a,0),N(Math.abs(ok-a*a)||3*a*a,0),N(3*a*a,0),N(ok*a,0)].filter(function(x){return x!=N(ok,0);}).concat(['0']),
   'Dans le repère (A ; AB, AD, AE)/'+a+' : '+q+' = <b>'+ok+'</b>.',false);},
function(){ return vf('Une droite orthogonale à deux droites sécantes d\'un plan est orthogonale à ce plan.',true,'Oui, c\'est le théorème de la porte : il suffit de deux droites <b>sécantes</b>.');},
function(){ var n=P([[1,2,2],[2,-1,2],[1,1,1],[1,-2,3],[2,3,1]]);var r1=trip(),r2=trip();
  var cr=function(a,b){return [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];};
  var u=cr(n,r1),v=cr(n,r2);var cc=cr(u,v);if((!u[0]&&!u[1]&&!u[2])||(!v[0]&&!v[1]&&!v[2])||(!cc[0]&&!cc[1]&&!cc[2]))throw 0;
  var q=[u[0]+v[0],u[1]+v[1],u[2]+v[2]];var bad=[q,[n[0],n[1],-n[2]],[n[0]+1,n[1],n[2]],[u[0]-v[0],u[1]-v[1],u[2]-v[2]]];
  var o=[pt(n)];bad.forEach(function(b){var t=pt(b);if(o.indexOf(t)<0&&o.length<4&&(b[0]*u[0]+b[1]*u[1]+b[2]*u[2]!==0||b[0]*v[0]+b[1]*v[1]+b[2]*v[2]!==0))o.push(t);});
  if(o.length<3)throw 0;
  return mk('u'+pt(u)+' et v'+pt(v)+' sont deux vecteurs non colinéaires d\'un plan P (repère orthonormé). Lequel de ces vecteurs est normal à P ?',o[0],o.slice(1),
   'Un vecteur normal doit être orthogonal à u <b>et</b> à v : n·u = 0 et n·v = 0 pour <b>'+pt(n)+'</b>.',false);},
function(){ return mk('Dans un cube ABCDEFGH, la mesure de l\'angle GAB est d\'environ :','54,7°',['45°','60°','35,3°','90°'],'cos(GAB) = AB·AG/(AB×AG) = 1/√3 ≈ 0,577, donc l\'angle vaut environ <b>54,7°</b>.',true);}
];

/* ================= Chapitre 7 : continuité, dérivabilité, variations ================= */
var B7=[
function(){ var t=R(0,2);
  var Q=[['Une fonction continue en a est dérivable en a.',false,'Faux : |x| est continue en 0 mais pas dérivable en 0.'],['Une fonction dérivable en a est continue en a.',true,'Vrai : propriété du cours.'],['La fonction partie entière est continue sur ℝ.',false,'Faux : elle fait un saut en chaque entier (E(2,9) = 2 mais E(3) = 3).']][t];
  return vf(Q[0],Q[1],Q[2]);},
function(){ var c=P([1,2]),k=P([1,3,5]);if(c==2&&k%2==0)throw 0;var a=(c*c+k-1)/c;
  return mk('f(x) = ax + 1 si x &lt; '+c+' et f(x) = x² + '+k+' si x ≥ '+c+'. Pour quelle valeur de a f est-elle continue en '+c+' ?',N(a,1),[N(a+1,1),N(-a,1),N(a-1,1),N((c*c+k)/c,1)].filter(function(x){return x!==N(a,1);}),
   'Continuité en '+c+' : a·'+c+' + 1 = '+c+'² + '+k+' = '+(c*c+k)+', donc a = <b>'+N(a,1)+'</b>.',false);},
function(){ var v=P([2.6,-1.3,5.9,-0.4,-3.7,0.2,7.5,-2.2]);var ok=Math.floor(v);
  var cand=[Math.trunc(v),Math.round(v),ok+1,ok-1,ok+2,ok-2,ok];var o=[];cand.forEach(function(x){if(o.indexOf(x)<0)o.push(x);});
  return mk('E désigne la partie entière. E('+String(v).replace('.',',').replace('-','−')+') = ?',N(ok,0),o.filter(function(x){return x!==ok;}).slice(0,3).map(function(x){return N(x,0);}),
   'E(x) est le plus grand entier ≤ x : <b>'+ok+'</b>.',false);},
function(){ return vf('La fonction x ↦ √x est dérivable en 0.',false,'Faux : le taux d\'accroissement √h/h = 1/√h tend vers +∞ quand h → 0⁺ ; √x est continue en 0 mais pas dérivable en 0.');},
function(){ var a=P([0.5,0.2,0.8,-0.5,0.4]),b=P([1,2,3,4,6]);var l=b/(1-a);
  return mk('(u<sub>n</sub>) converge et u<sub>n+1</sub> = '+N(a,1)+'u<sub>n</sub> + '+b+'. Sa limite ℓ vaut :',N(l,2),[N(b,0),N(b*(1-a),2),N(-l,2),N(b/(1+a),2)].filter(function(x){return x!==N(l,2);}),
   'f(x) = '+N(a,1)+'x + '+b+' est continue, donc ℓ = f(ℓ) : ℓ(1 − '+N(a,1)+') = '+b+', ℓ = <b>'+N(l,2)+'</b>.',false);},
function(){ var k=P([2,6,12,20,30]);var l=(1+Math.sqrt(1+4*k))/2;var m=(1-Math.sqrt(1+4*k))/2;
  return mk('u<sub>0</sub> = 1, u<sub>n+1</sub> = √(u<sub>n</sub> + '+k+'), (u<sub>n</sub>) converge. Sa limite ℓ vaut :',N(l,0),[N(m,0),N(k,0),N(l+1,0),N(l-1,0)],
   'f(x) = √(x + '+k+') est continue, donc ℓ = f(ℓ) : ℓ² = ℓ + '+k+' avec ℓ ≥ 0, d\'où ℓ = <b>'+N(l,0)+'</b> (l\'autre solution '+N(m,0)+' est négative).',false);},
function(){ var k=P([-3,-1,0,2,4,7]);
  return mk('E désigne la partie entière. Pour un entier relatif k = '+N(k,0)+', lim E(x) quand x → k<sup>−</sup> vaut :',N(k-1,0),[N(k,0),N(k+1,0),N(k-2,0)],
   'Juste à gauche de '+N(k,0)+', x est dans [k−1 ; k[ donc E(x) = k − 1 = <b>'+N(k-1,0)+'</b> alors que E(k) = '+N(k,0)+' : E n\'est pas continue en k.',false);},
function(){ var k=P([4,9,16,25]),l=Math.sqrt(k);
  return mk('u<sub>0</sub> = 1, u<sub>n+1</sub> = (2u<sub>n</sub> + '+k+')/(u<sub>n</sub> + 2), (u<sub>n</sub>) converge vers ℓ &gt; 0. Que vaut ℓ ?',N(l,0),[N(-l,0),N(k,0),N(k/2,1),N(l+1,0)],
   'f(x) = (2x + '+k+')/(x + 2) est continue sur [0 ; +∞[, donc ℓ = f(ℓ) : ℓ(ℓ + 2) = 2ℓ + '+k+', ℓ² = '+k+', ℓ = <b>'+N(l,0)+'</b>.',false);},
function(){ var c=P([1,2,3]),k=P([1,2,5]),m=c*c+k;
  return mk('f(x) = x² + '+k+' si x ≠ '+c+' et f('+c+') = b. Pour quelle valeur de b f est-elle continue en '+c+' ?',N(m,0),[N(m+1,0),N(m-1,0),N(c+k,0),N(k,0)].filter(function(x){return x!==N(m,0);}),
   'lim<sub>x→'+c+'</sub> f(x) = '+c+'² + '+k+' = '+m+' ; il faut f('+c+') = <b>'+m+'</b>.',false);},
function(){ var k=P([1,2,3,5]);
  return vf('f(x) = x − E(x) est continue en x = '+k+'.',false,'Faux : f('+k+') = 0 mais, pour x &lt; '+k+' proche de '+k+', E(x) = '+(k-1)+' donc f(x) → 1 : f n\'est pas continue en '+k+'.');}
];

g.QUIZ_BANQUES={ch1:{t:'Quiz : Raisonnement par récurrence et limites de suites',q:B1},ch2:{t:'Quiz : Droites, plans et vecteurs de l\'espace',q:B2},ch3:{t:'Quiz : Limites de fonctions',q:B3},ch4:{t:'Quiz : Limites des suites géométriques et des suites monotones',q:B4},ch5:{t:'Quiz : Rappels sur les probabilités et loi binomiale',q:B5},ch6:{t:'Quiz : Produit scalaire dans l\'espace, orthogonalité et distances',q:B6},ch7:{t:'Quiz : Continuité, dérivée d\'une composée et convexité de fonctions',q:B7}};
g.QUIZ_SH=sh;g.QUIZ_R=R;
if(typeof module!=='undefined')module.exports=g.QUIZ_BANQUES;
})(typeof window!=='undefined'?window:globalThis);
