/* Contrôle des quiz de cours : structure des données + vérification numérique des calculs cités.
   Lancer : node tests/quiz-cours/check.js */
const assert=require("assert");
const D=[].concat(require("./data-6eme.js").map(s=>({niv:"6eme",...s})),require("./data-3eme.js").map(s=>({niv:"3eme",...s})));
let n=0;
D.forEach(s=>{assert.strictEqual(s.q.length,10,s.dir+" : 10 questions");
  s.q.forEach((q,i)=>{const id=s.dir+" Q"+(i+1);
    assert(q.length===4&&typeof q[0]==="string"&&typeof q[1]==="string"&&q[2].length===3&&q[3],id+" : format");
    const all=[q[1]].concat(q[2]);assert.strictEqual(new Set(all).size,4,id+" : 4 réponses différentes");
    all.forEach(a=>assert(!/\{[^}]*\{/.test(a)&&(a.match(/\{/g)||[]).length===(a.match(/\}/g)||[]).length,id+" : accolades"));n++;});});
const eq=(a,b,m)=>assert(Math.abs(a-b)<1e-9,m+" : "+a+" ≠ "+b);
// 6e
eq(60*19,60*20-60*1,"60×19");eq(25*17*4,1700,"25×17×4");eq(1200+500+200,1900,"og");
eq(34.7*2.6,90.22,"34,7×2,6");eq(8.4*.25,2.1,"8,4×0,25");eq(25*34*4,3400,"25×34×4");
eq(20-(3*1.95+4*1.2),9.35,"monnaie");eq(361.6-48.35,313.25,"361,6−48,35");eq(7.08+15.9,22.98,"7,08+15,9");eq(2.6+7.3+.4+2.7,13,"astucieux");
eq(15*42+7,637,"637");eq(8*205+2,1642,"1642");eq(6*8+4,52,"52");eq(52*4+22,230,"230");eq(6*12+3,75,"75");
const div36=[...Array(36)].map((_,i)=>i+1).filter(d=>36%d===0);assert.deepStrictEqual(div36,[1,2,3,4,6,9,12,18,36]);
assert.deepStrictEqual([2571,5958,7285,3418].filter(x=>String(x).split("").reduce((a,c)=>a+ +c,0)%9===0),[5958]);
eq(180-(50+70),60,"angle");eq((180-40)/2,70,"isocèle");eq((180-100)/2,40,"isocèle 100");eq(90-32,58,"rectangle");
// 3e
eq(-3+4*-5,-23,"A");eq(2/3*45,30,"2/3 de 45");eq(-14/4,-7/2,"fractions");
eq(10*3/ (6),5,"x");eq(5*4/6,10/3,"CR");eq(2*6/5,2.4,"AB papillon");eq(3*10/5,6,"AN");
eq(18/6.75,8/3,"réciproque");assert(2.1*5!==3.1*3.5);eq(6*7.2/4,10.8,"AN 10,8");eq(3*7.5/4.5-3,2,"BN");eq(4.5/7.5,.6,"coef");
eq(0.005*110*110,60.5,"freinage");eq(2*(5-3)+5,9,"f(5)");eq((19+1)/2,10,"antécédent");
eq(2/6,1/3,"S14 multiple de 3");eq(4/8+3/8,7/8,"S14 consonne");eq(1-3/12,3/4,"S14 contraire");eq(.3*.3,.09,"S14 avec remise");eq(.3*2/9,1/15,"S14 sans remise");eq(8/32,1/4,"S14 coeur");eq(3/8,3/8,"S14 rouge");eq(1/4+1/4,1/2,"S14 un pile");eq(6/36,1/6,"S14 somme 7");eq(6*6,36,"S14 36");
eq(99*99,9801,"99²");[-3,0,2,7].forEach(x=>{eq((x+4)*(2*x-1)+(x+4)*(x+5),(x+4)*(3*x+4),"S10 facteur commun");eq(x*x-10*x+25,(x-5)**2,"S10 IR2");eq(9*x*x-16,(3*x-4)*(3*x+4),"S10 IR3");eq(7*x+21,7*(x+3),"S10 FC");});eq((3-3)*(2*3+5),0,"S10 sol 3");eq((-2.5-3)*(2*-2.5+5),0,"S10 sol −5/2");eq(0*0-5*0,0,"S10 0");eq(5*5-5*5,0,"S10 5");eq(97*103,9991,"97×103");
eq((760+825+915+990+1065+1160+1296)/7,7011/7,"moyenne");assert.strictEqual(Math.round(7011/7),1002);
eq((25*3+30+35*4+40+50*2+70*3)/14,42.5,"moyenne pondérée");eq(70-25,45,"étendue");
assert.strictEqual(Math.round(6*Math.tan(43*Math.PI/180)*10)/10,5.6);
assert.strictEqual(Math.round(6/Math.tan(43*Math.PI/180)*10)/10,6.4);assert.strictEqual(Math.round(6*Math.cos(43*Math.PI/180)*10)/10,4.4);assert.strictEqual(Math.round(6*Math.sin(43*Math.PI/180)*10)/10,4.1);
eq(Math.tan(Math.PI/4),1,"tan 45°");eq(0.8**3*15,7.68,"mini-cône");eq(0.8*15,12,"x");eq(0.8**2*15,9.6,"y");eq(1.1**3*100,133.1,"éponge");
eq(Math.sqrt(10/400000),1/200,"échelle");eq(80*0.8,64,"80 −20%");
const med=a=>{a=[...a].sort((x,y)=>x-y);const m=a.length;return m%2?a[(m-1)/2]:(a[m/2-1]+a[m/2])/2;};
eq(med([13,16,17,5,4,5,7,59,12]),12,"médiane 9");eq(med([13,6,19,7,15,14]),13.5,"médiane 6");
const notes=[7,12,13,6,7,17,11,20,9,9,10,9,11,12,14,10,13,10,11,10];assert.strictEqual(notes.filter(x=>x===10).length,4);assert.strictEqual(new Set(notes).size,10);assert.strictEqual(notes.length,20);
eq(19+37+46,102,"ECC");
// questions supplémentaires (quiz par niveau) : structure + calculs
for(const niv of ["6eme","3eme"]){const E=require("./data-extra-"+niv+".js"),dirs=require("./data-"+niv+".js").map(s=>s.dir);
  assert.deepStrictEqual(Object.keys(E),dirs,niv+" : mêmes séquences");
  for(const d of dirs){assert.strictEqual(E[d].length,10,d+" : 10 questions en plus");
    const base=require("./data-"+niv+".js").find(s=>s.dir===d).q.map(q=>q[0]);
    E[d].forEach((q,i)=>{const id=d+" extra Q"+(i+1);
      assert(q.length===4&&q[2].length===3&&q[3],id+" : format");
      const all=[q[1]].concat(q[2]);assert.strictEqual(new Set(all).size,4,id+" : 4 réponses différentes");
      all.forEach(a=>assert((a.match(/\{/g)||[]).length===(a.match(/\}/g)||[]).length,id+" : accolades"));
      assert(!base.includes(q[0]),id+" : doublon avec le quiz de séquence");n+=1;});}}
const r1=x=>Math.round(x*10)/10,rad=a=>a*Math.PI/180;
// 6e supplémentaires
eq(8*37*125,37000,"8×37×125");eq(7000-2345,4655,"7000−2345");eq(8.5-3.27,5.23,"8,5−3,27");eq(45.6-9.99,35.61,"45,6−9,99");eq(98.7-30.2,68.5,"og");
eq(3*2.4,7.2,"pommes");eq(6*1.5,9,"bouteilles");eq(12.5*8,100,"12,5×8");eq(.06*5,.3,"0,06×5");eq(3.2*.5,1.6,"3,2×0,5");eq(.0042*1000,4.2,"0,0042×1000");
eq(180-90-25,65,"C");eq((180-30)/2,75,"base 30");eq(6+6+5,17,"périmètre");eq(135-40*3,15,"cars");eq(200-15*13,5,"livre");
assert.strictEqual(47%5,2);assert.strictEqual((47-2)/5,9);assert.strictEqual(100%12,4);assert.strictEqual(Math.floor(100/12),8);
assert([1235].every(x=>x%5===0)&&[1234,1236,1232].every(x=>x%5));assert(2451%3===0&&[2452,2453,2455].every(x=>x%3));assert(3270%10===0&&[3207,3727,3072].every(x=>x%10));
assert.strictEqual(7*8,56);assert(3+4<8&&4+4>7&&5+6>7&&3+3>3);
// 3e supplémentaires
eq(-12/4,-3,"÷");eq(-4+9,5,"relatifs");eq(2/3+1/4,11/12,"2/3+1/4");eq(3/5*10/9,2/3,"3/5×10/9");eq(Math.hypot(5,12),13,"5-12-13");eq(Math.sqrt(100-36),8,"AC");
assert(8*8!==5*5+6*6);eq(2-3*-4,14,"2−3×(−4)");eq(18/24,3/4,"simpl.");
eq(2*7.5/5,3,"MN");eq(3*10/4,7.5,"AN");eq(4*6/3,8,"DE");eq(.4*10,4,"MN 0,4");eq(6*4/8,3,"x");eq(2*12/5,4.8,"x2");eq(1.8*10/2,9,"arbre");
eq(2*2+3*(2-0),10,"id"); // sentinelle
const dev=(f,g,x)=>eq(f(x),g(x),"développement");
[-3,0,1.5,4,7].forEach(x=>{dev(x=>(x+3)*(x-2),x=>x*x+x-6,x);dev(x=>(x-5)**2,x=>x*x-10*x+25,x);dev(x=>(x+6)*(x-6),x=>x*x-36,x);
  dev(x=>(2*x+5)**2,x=>4*x*x+20*x+25,x);dev(x=>3*x*(2*x-4),x=>6*x*x-12*x,x);dev(x=>2*(x+1)-3*(x-4),x=>-x+14,x);dev(x=>x*(x-3),x=>x*x-3*x,x);dev(x=>5*(x+2),x=>5*x+10,x);});
eq(101**2,10201,"101²");eq(51*49,2499,"51×49");
eq(3*4-1,11,"f(4)");eq((11-5)/2,3,"antécédent");eq(2*(0-3)+5,-1,"f(0)");eq(2*3+1,7,"f(3)");eq(4*-2+1,-7,"f(−2)");
eq(6/9,8/12,"Thalès réc.");assert(3/5!==4/7);eq(4+2,6,"AM");eq(8*15/10,12,"AN réc.");eq(2.5/5,3/6,"0,5");eq(4.5/6,.75,"0,75");assert(5*16===8*10);
eq((8+12+10+14+6)/5,10,"moy");const med2=a=>{a=[...a].sort((x,y)=>x-y);const m=a.length;return m%2?a[(m-1)/2]:(a[m/2-1]+a[m/2])/2;};
eq(med2([3,9,4,7,5]),5,"méd");eq(19-5,14,"étendue");eq(6/24,.25,"25 %");eq((2*10+3*14)/5,12.4,"pondérée");eq(med2([2,4,8,10]),6,"méd 4");eq(5+12+8+3,28,"eff.");eq(4+6,10,"ECC");
eq(3/5,.6,"cos");eq(10*Math.sin(rad(30)),5,"AB");eq(Math.sin(rad(30)),.5,"sin30");assert.strictEqual(r1(8*Math.tan(rad(50))),9.5);assert.strictEqual(r1(8/Math.tan(rad(50))),6.7);
assert.strictEqual(r1(8*Math.cos(rad(50))),5.1);assert.strictEqual(r1(8/Math.cos(rad(50))),12.4);eq(5/Math.cos(rad(60)),10,"BC");assert.strictEqual(r1(10*Math.cos(rad(30))),8.7);
eq(10/4,2.5,"g");eq(-12/-3,4,"x");eq(50*1.1,55,"+10 %");eq(6/2,15/5,"proportion");
eq(10*.5,5,"réd.");eq(4*9,36,"aire ×9");eq(5*8,40,"vol ×8");eq(Math.sqrt(16),4,"k");eq(Math.cbrt(8),2,"k3");eq(1/27,(1/3)**3,"cône");eq(Math.sqrt(200/50),2,"k aire");
eq(4*50000/100000,2,"échelle");eq(12*2.25,27,"aire 1,5²");eq(6**3,216,"cube");
console.log("OK : "+D.length+" quiz, "+n+" questions, calculs vérifiés");
