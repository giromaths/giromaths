/* Outils « une question à la fois » : 3e S7 trigo, 3e S8 linéaires et pourcentages, 3e S6 statistiques,
   6e S8 médiatrice, 6e S6 triangles particuliers. Compteurs par onglet, couleur à 75 %, rafraîchissement,
   Nouvelle série, bouton Correction grisé. Lancer depuis la racine : NODE_PATH=$(npm root -g) node tests/scores/test-scores-flux.js */
const {chromium}=require('playwright');const assert=require('assert');
const D3='3eme/',D6='6eme/';
const txt=(re,ra)=>{const n=re+ra,pl=(k,a,b)=>k+' '+(k>1?b:a);return `${pl(n,'exercice','exercices')} · ${pl(re,'réussi','réussis')} · ${pl(ra,'raté','ratés')}`;};
const TOOLS=[
 {n:'3e S7 trigo',f:D3+'07-trigonometrie-1-2-cah-soh-toa/outils-interactifs/trigo-exercices.html',score:'#score',tab:'.tab[data-t="voc"]',nouv:'#nouvSerie',
  async play(p){await p.locator('.ch').first().click();return !(await p.locator('.ch.faux').count());},next:'#suivante'},
 {n:'3e S8 linéaires',f:D3+'08-fonctions-2-3-fonctions-lineaires/outils-interactifs/fonctions-lineaires-exercices.html',score:'#score',tab:'.tab >> nth=1',nouv:'#nouvSerie',voir:'#voir',
  async play(p){await p.fill('#rep','123456');await p.click('#ver');return (await p.getAttribute('#retour .msg','class')).includes('ok');},next:'#suivante',tabClick:'.tab >> nth=1'},
 {n:'3e S8 pourcentages',f:D3+'08-fonctions-2-3-fonctions-lineaires/outils-interactifs/augmentations-reductions-prix.html',score:'#score',tab:'.tab >> nth=1',nouv:'#nouvSerie',voir:'#voir',
  async play(p){await p.fill('#rep','123456');await p.click('#ver');return (await p.getAttribute('#retour .msg','class')).includes('ok');},next:'#suivante',tabClick:'.tab >> nth=1'},
 {n:'3e S6 statistiques',f:D3+'06-statistiques-moyenne-etendue-mediane/outils-interactifs/statistiques-exercices.html',score:'#score',tab:'#tabs [data-i="1"]',nouv:'#newSerie',voir:'#q0 .sol',tabClick:'#tabs [data-i="1"]',
  async play(p,j){await p.locator(`#q${j} .choice`).first().click();await p.click(`#q${j} .chk`);return (await p.getAttribute('#q'+j,'class')).includes('ok');},series:true},
 {n:'6e S8 droites',f:D6+'08-raisonner-avec-des-droites-et-des-mediatrices/outils-interactifs/exercices-droites.html',score:'#score',tab:'#tabs .chip >> nth=0',nouv:'#nouvSerie',
  async play(p,j,good){await p.evaluate(g=>g?window.__cur.solve():window.__cur.wrong(),good);return good;},next:'text=Exercice suivant',choose:true},
 {n:'6e S8 médiatrice',f:D6+'08-raisonner-avec-des-droites-et-des-mediatrices/outils-interactifs/exercices-mediatrices.html',score:'#score',tab:'#tabs .chip >> nth=0',nouv:'#nouvSerie',
  async play(p,j,good){await p.evaluate(g=>g?window.__cur.solve():window.__cur.wrong(),good);return good;},next:'text=Exercice suivant',choose:true},
 {n:'6e S6 triangles',f:D6+'06-construction-de-triangles-et-proprietes/outils-interactifs/triangles-particuliers.html',score:'#sc3',tab:'#t3',nouv:'#nouv3',voir:'#sol3',tabClick:'#t3',
  async play(p,j,good){const a=await p.evaluate(()=>cur3.ans);await p.fill('#ans3',good?String(a):'1');await p.click('#ok3');return good;},next:'#next3',choose:true},
];
const only=process.argv[2];
(async()=>{const b=await chromium.launch();
for(const T of TOOLS){if(only&&!T.n.includes(only))continue;
  const ctx=await b.newContext();const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
  await p.goto('file://'+process.cwd()+'/'+T.f);if(T.tabClick)await p.click(T.tabClick);
  const sc=()=>p.textContent(T.score);const cls=()=>p.locator(T.tab).getAttribute('class');
  assert.equal(await sc(),txt(0,0),T.n+' score initial');
  if(T.voir)assert.ok(await p.isDisabled(T.voir),T.n+' Correction grisée au départ');
  let re=0,ra=0;
  const go=async(good)=>{const q=T.series?0:null;let r;
    if(T.series){const j=ra+re;r=await T.play(p,j%4);}else r=await T.play(p,0,good);
    r?re++:ra++;if(T.voir)assert.ok(!(await p.isDisabled(T.voir)),T.n+' Correction active après vérification');
    assert.equal(await sc(),txt(re,ra),T.n+' compteur');
    if(T.next&&!T.series)await p.click(T.next);};
  // raté puis réussis : le seuil de 75 % se lit sur le compteur
  if(T.choose){await go(false);await go(true);await go(true);await go(true);}
  else{for(let i=0;i<4;i++){await go();}}
  const rate=re/(re+ra);assert.ok((await cls()).includes(rate>=0.75?'good':'low'),T.n+' couleur '+(rate>=0.75?'verte':'rouge')+' ('+re+'/'+(re+ra)+')');
  // rafraîchissement
  await p.reload();if(T.tabClick)await p.click(T.tabClick);
  assert.equal(await sc(),txt(re,ra),T.n+' compteur gardé');
  assert.ok((await cls()).includes(rate>=0.75?'good':'low'),T.n+' couleur gardée');
  if(T.voir)assert.ok(await p.isDisabled(T.voir),T.n+' Correction grisée sur la nouvelle question');
  // Nouvelle série
  await p.click(T.nouv);assert.equal(await sc(),txt(0,0),T.n+' remis à zéro');
  assert.ok(!(await cls()).match(/good|low/),T.n+' onglet neutre');
  await p.reload();if(T.tabClick)await p.click(T.tabClick);assert.equal(await sc(),txt(0,0),T.n+' zéro après rafraîchissement');
  assert.deepEqual(errs,[],T.n+' erreurs JS');console.log('OK',T.n,`(${re} réussis, ${ra} ratés avant remise à zéro)`);await ctx.close();}
await b.close();})().catch(e=>{console.error('ÉCHEC',e.message);process.exit(1);});
