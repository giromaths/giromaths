/* Parcours de chaque quiz dans un vrai navigateur : 10 bonnes réponses (vert), puis série avec 3 erreurs, rechargement.
   NODE_PATH=/opt/node22/lib/node_modules node tests/quiz-cours/e2e.js  (depuis la racine du dépôt) */
const {chromium}=require("playwright"),path=require("path");
const D=[["6eme",require("./data-6eme.js")],["3eme",require("./data-3eme.js")]];
const fr=t=>t.replace(/\^\{([^{}\/]+)\}/g,"$1").replace(/\{([^{}\/]+)\/([^{}\/]+)\}/g,"$1$2").replace(/<[^>]+>/g,"").replace(/\s+/g," ").trim();
(async()=>{const b=await chromium.launch();let n=0;
 for(const [niv,list] of D)for(const s of list){
  const p=await b.newPage(),errs=[];p.on("pageerror",e=>errs.push(e.message));p.on("console",m=>m.type()==="error"&&errs.push(m.text()));
  await p.goto("file://"+path.resolve(niv,s.dir,"outils-interactifs/quiz-cours.html"));
  async function play(wrongAt){
    for(let i=0;i<10;i++){
      const enonce=(await p.textContent("#enonce")).replace(/\s+/g," ").trim();
      const q=s.q.find(q=>fr(q[0])===enonce);
      if(!q)throw new Error(s.dir+" énoncé introuvable : "+enonce);
      let target=null,other=null;
      for(const bt of await p.$$("#choix .ch")){const t=(await bt.textContent()).slice(1).replace(/\s+/g," ").trim();if(t===fr(q[1]))target=bt;else other=bt;}
      if(!target)throw new Error(s.dir+" bonne réponse absente : "+q[1]);
      await (wrongAt.includes(i)?other:target).click();await p.keyboard.press("Enter");
      const ok=!!(await p.$("#retour .msg.ok"));if(ok===wrongAt.includes(i))throw new Error(s.dir+" Q"+(i+1)+" verdict inattendu");
      await p.keyboard.press("Enter");
    }
  }
  await play([]);
  if((await p.textContent("#total"))!=="10 / 10"||!(await p.getAttribute("#tab","class")).includes("good"))throw new Error(s.dir+" : 10/10 doit être vert");
  await p.click("#again");await play([1,4,7]);
  if((await p.textContent("#total"))!=="7 / 10"||!(await p.getAttribute("#tab","class")).includes("low"))throw new Error(s.dir+" : 7/10 (70 % < 75 %) doit être rouge");
  await p.reload();if(await p.isHidden("#fin"))throw new Error(s.dir+" : la série finie doit se retrouver après rechargement");
  await p.click("#again");if(await p.isHidden("#jeu")||(await p.textContent("#num")).trim()!=="Question 1 sur 10")throw new Error(s.dir+" : nouvelle série");
  if(errs.length)throw new Error(s.dir+" erreurs console : "+errs.join(" | "));
  await p.close();n++;}
 await b.close();console.log("OK : "+n+" quiz parcourus");})().catch(e=>{console.error(e.message);process.exit(1)});
