/* Test du principe « score par série » sur les outils d'exercices (module ressources/outils/scores.js).
   Lancer depuis la racine du dépôt : NODE_PATH=$(npm root -g) node tests/scores/test-scores.js [filtre] */
const {chromium}=require('playwright');const assert=require('assert');
const TOOLS=[
 {n:'6e S1',f:'6eme/01-nombres-entiers/outils-interactifs/nombres-entiers-exercices.html',wrong:'9999999'},
 {n:'6e S2',f:'6eme/02-droites-et-cercles/outils-interactifs/droites-cercles-schema-phrase-notation.html',wrong:'9999999'},
 {n:'6e S3',f:'6eme/03-nombres-decimaux/outils-interactifs/nombres-decimaux-ecritures.html',wrong:'9999999'},
 {n:'6e S5',f:'6eme/05-comparer-additionner-et-soustraire-des-nombres-decimaux/outils-interactifs/nombres-decimaux-exercices.html',wrong:'9999999'},
 {n:'6e S7',f:'6eme/07-multiplier-des-nombres-decimaux-problemes/outils-interactifs/multiplication-decimaux-exercices.html',wrong:'9999999'},
 {n:'6e S9',f:'6eme/09-division-euclidienne/outils-interactifs/division-euclidienne-exercices.html',wrong:'9999999'},
 {n:'3e S3',f:'3eme/03-calcul-litteral-1-3-developpement/outils-interactifs/developper-et-reduire.html',wrong:'7x+13'},
];
const only=process.argv[2];
(async()=>{const b=await chromium.launch();
for(const T of TOOLS){if(only&&!T.n.includes(only))continue;
  const ctx=await b.newContext();const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
  const url='file://'+process.cwd()+'/'+T.f;await p.goto(url);
  const st=()=>p.evaluate(()=>{const k=Object.keys(localStorage).find(k=>k.startsWith('giromaths-'));return JSON.parse(localStorage.getItem(k));});
  const score=()=>p.textContent('#score');
  const tabCls=i=>p.getAttribute(`[data-tab="${i}"]`,'class');
  const nTabs=await p.locator('[data-tab]').count();
  // onglet avec le plus de QCM, et onglet avec une question à saisie
  let best=-1,bestN=0,inp=-1;
  for(let i=0;i<nTabs;i++){await p.click(`[data-tab="${i}"]`);const d=await st();const qs=d.state[d.cur];
    const m=qs.filter(q=>q.kind==='qcm').length;if(m>bestN){bestN=m;best=i;}
    if(inp<0&&qs.some(q=>q.kind!=='qcm'&&q.kind!=='order')&&await p.locator('[data-check]').count())inp=i;}
  assert.ok(best>=0,T.n+' : pas de QCM');
  // 4) bouton Correction grisé tant que non vérifié, sur une question à saisie
  if(inp>=0){await p.click(`[data-tab="${inp}"]`);const d=await st();let j=-1;for(let k=0;k<d.state[d.cur].length&&j<0;k++){const q=d.state[d.cur][k];if(['num','poly'].includes(q.kind)&&await p.locator(`input[data-j="${k}"]`).count()===1)j=k;}
    if(j>=0){const q=d.state[d.cur][j];assert.ok(await p.isDisabled(`[data-corr="${j}"]`),T.n+' Correction grisée au départ');
      await p.locator(`input[data-j="${j}"]`).first().fill(T.wrong);await p.click(`[data-check="${j}"]`);
      if(await p.getAttribute('#q'+j,'class')&&(await p.getAttribute('#q'+j,'class')).includes('bad'))assert.ok(!(await p.isDisabled(`[data-corr="${j}"]`)),T.n+' Correction active après vérification');
      await p.locator(`input[data-j="${j}"]`).first().fill(T.wrong+'1');assert.ok(await p.isDisabled(`[data-corr="${j}"]`),T.n+' Correction regrisée après modification');}}
  await p.click(`[data-tab="${best}"]`);await p.click('#newSerie');
  let d=await st();let qs=d.state[d.cur];const qj=qs.map((q,j)=>q.kind==='qcm'?j:-1).filter(j=>j>=0);
  const n=qs.length;
  assert.equal(await score(),`${n} exercices · 0 réussi · 0 raté`,T.n+' score initial');
  assert.ok(!(await tabCls(best)).match(/good|low/),T.n+' onglet neutre au départ');
  assert.ok(await p.isDisabled(`[data-corr="${qj[0]}"]`),T.n+' Correction grisée (QCM)');
  const answer=async(j,good)=>{const sol=String((await st()).state[(await st()).cur][j].sol);
    const opts=p.locator(`[data-ch="${j}"]`);const c=await opts.count();
    for(let k=0;k<c;k++){const o=await opts.nth(k).getAttribute('data-o');if((o===sol)===good){await opts.nth(k).click();return;}}
    throw new Error(T.n+' option introuvable');};
  // 1) une erreur puis la correction : l'erreur reste comptée
  await answer(qj[0],false);
  assert.ok(!(await p.isDisabled(`[data-corr="${qj[0]}"]`)),T.n+' Correction active après vérification');
  assert.equal(await score(),`${n} exercices · 0 réussi · 1 raté`,T.n+' après erreur');
  assert.ok((await tabCls(best)).includes('low'),T.n+' rouge après erreur');
  await answer(qj[0],true);
  assert.equal(await score(),`${n} exercices · 0 réussi · 1 raté`,T.n+' erreur toujours comptée après correction');
  // 2) rafraîchissement
  const qtxt=await p.textContent('#q'+qj[0]);
  await p.reload();assert.equal(await p.getAttribute(`[data-tab="${best}"]`,'aria-selected'),'true',T.n+' onglet gardé');
  assert.equal(await score(),`${n} exercices · 0 réussi · 1 raté`,T.n+' score gardé');
  assert.equal(await p.textContent('#q'+qj[0]),qtxt,T.n+' série gardée');
  assert.ok((await tabCls(best)).includes('low'),T.n+' couleur gardée');
  assert.ok(!(await p.isDisabled(`[data-corr="${qj[0]}"]`)),T.n+' état vérifié gardé');
  // 3) seuil 75 % : 1 raté + 3 réussis = 75 % → vert ; un 2e raté → rouge
  if(qj.length>=5){for(const j of qj.slice(1,4))await answer(j,true);
    assert.ok((await tabCls(best)).includes('good'),T.n+' 3/4 = 75 % vert');
    await answer(qj[4],false);assert.ok((await tabCls(best)).includes('low'),T.n+' 3/5 = 60 % rouge');}
  else if(qj.length>=2){await p.click('#newSerie');const d2=await st();const j2=d2.state[d2.cur].findIndex(q=>q.kind==='qcm');await answer(j2,true);assert.ok((await tabCls(best)).includes('good'),T.n+' tout juste = vert');}
  // 5) Nouvelle série remet à zéro, y compris après rafraîchissement
  await p.click('#newSerie');
  assert.equal(await score(),`${n} exercices · 0 réussi · 0 raté`,T.n+' nouvelle série');
  assert.ok(!(await tabCls(best)).match(/good|low/),T.n+' onglet neutre après nouvelle série');
  await p.reload();assert.equal(await score(),`${n} exercices · 0 réussi · 0 raté`,T.n+' zéro après rafraîchissement');
  // 6) toutes les séries, tous types de questions : saisie, rafraîchissement, aucun plantage à la restauration
  for(let i=0;i<nTabs;i++){await p.click(`[data-tab="${i}"]`);
    const d3=await st();const k=d3.state[d3.cur].findIndex(q=>['num','poly'].includes(q.kind)&&true);
    if(k>=0){const el=p.locator(`input[data-j="${k}"]`);if(await el.count()===1){await el.fill(T.wrong);await p.click(`[data-check="${k}"]`);}}}
  const snap=()=>p.evaluate(()=>JSON.stringify(Object.keys(localStorage).sort().map(k=>localStorage.getItem(k))));
  const before=await snap();await p.reload();
  for(let i=0;i<nTabs;i++)await p.click(`[data-tab="${i}"]`);
  assert.equal(await snap(),before,T.n+' état identique après rafraîchissement');
  assert.deepEqual(errs,[],T.n+' erreurs JS');
  console.log('OK',T.n,'('+qj.length+' QCM dans l\'onglet '+best+')');await ctx.close();}
await b.close();})().catch(e=>{console.error('ÉCHEC',e.message);process.exit(1);});

/* cas particuliers : niveau choisi en 6e S1, mode expert en 6e S9 (un état par mode) */
(async()=>{if(process.argv[2]&&!/S1|S9/.test(process.argv[2]))return;
  const b=await chromium.launch();const ctx=await b.newContext();const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
  const s1='file://'+process.cwd()+'/'+TOOLS[0].f;await p.goto(s1);
  await p.click('[data-lv="3"]');await p.reload();
  assert.equal(await p.getAttribute('[data-lv="3"]','aria-pressed'),'true','S1 : niveau gardé');
  const s9='file://'+process.cwd()+'/'+TOOLS[5].f;await p.goto(s9);
  await p.click('[data-tab="1"]');const ch=p.locator('[data-ch]').first();await ch.click();
  const normal=await p.textContent('#score');
  await p.goto(s9+'?expert');assert.equal(await p.textContent('#score').then(t=>t.includes('0 réussi · 0 raté')),true,'S9 : le mode expert a son propre compteur');
  await p.goto(s9);assert.equal(await p.textContent('#score'),normal,'S9 : le mode normal est retrouvé');
  assert.deepEqual(errs,[]);console.log('OK S1 niveau, S9 expert');await b.close();})().catch(e=>{console.error('ÉCHEC',e.message);process.exit(1);});
