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
eq(99*99,9801,"99²");eq(97*103,9991,"97×103");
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
console.log("OK : "+D.length+" quiz, "+n+" questions, calculs vérifiés");
