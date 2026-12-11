// v0.33 — cele 19 pachete de limbă (lang/<cod>.js, lang/pagina.<cod>.js): se încarcă la cerere din aplicație și din pagina de prezentare, fără erori și fără cereri în afară;
// textele se schimbă, idișul trece pe dreapta-stânga, o limbă fără pachet lasă aplicația în engleză, iar README, ghidul și subtitrarea există în toate cele 27 de limbi.
const {chromium}=require("playwright");const fs=require("fs"),path=require("path"),root=path.resolve(__dirname,"..");
const XL=["uk","ru","bg","sr","mk","hr","sk","cs","pl","el","tr","crh","sq","hy","yi","rue","rmy","eo","la"],ALL=["ro","en","fr","it","es","pt","de","hu"].concat(XL);
(async()=>{const b=await chromium.launch();const errs=[],R={};const watch=p=>{p.on("pageerror",e=>errs.push(e.message));p.on("request",r=>{if(!r.url().startsWith("file:")&&!r.url().startsWith("data:")&&!r.url().startsWith("blob:"))errs.push("extern: "+r.url());});};
 const p=await b.newPage({viewport:{width:1100,height:800}});watch(p);await p.goto("file://"+path.join(root,"COMANDOR.html"));await p.waitForTimeout(500);
 R.options=await p.evaluate(()=>document.querySelectorAll("#lg option").length);if(R.options!==27)errs.push("selectorul nu are 27 de limbi");
 const en=await p.evaluate(()=>{S.lang="en";render();return document.querySelector("#nav").textContent;});R.app={};
 for(const l of XL){await p.selectOption("#lg",l);await p.waitForFunction(l=>S.lang===l,l,{timeout:5000}).catch(()=>{});
  const r=await p.evaluate(()=>({lang:S.lang,nav:document.querySelector("#nav").textContent,n:TRL[S.lang]?TRL[S.lang].length:0,tpl:tplTr("Level 3!"),sp:nm(NH[9]),dir:document.documentElement.dir,suf:SUF[S.lang]}));
  R.app[l]=r.n+" "+r.dir+" "+r.suf;if(r.lang!==l||r.nav===en)errs.push("aplicație "+l+": pachetul nu s-a aplicat");if(!r.tpl.includes("3"))errs.push("aplicație "+l+": șablon stricat");if((l==="yi")!==(r.dir==="rtl"))errs.push("aplicație "+l+": direcție "+r.dir);
  for(const tab of ["ca","nh","ab"]){await p.evaluate(t=>go(t),tab);await p.waitForTimeout(60);}await p.evaluate(()=>go("ev"));}
 if(process.env.SHOTS){await p.selectOption("#lg","yi");await p.waitForTimeout(300);await p.screenshot({path:"/tmp/l-yi.png"});await p.selectOption("#lg","hy");await p.waitForTimeout(300);await p.evaluate(()=>go("nh"));await p.waitForTimeout(300);await p.screenshot({path:"/tmp/l-hy.png"});}
 await p.selectOption("#lg","el");await p.waitForTimeout(300);await p.reload();await p.waitForFunction(()=>typeof TRL!=="undefined"&&!!TRL.el,null,{timeout:5000}).catch(()=>errs.push("limba salvată nu s-a reîncărcat la pornire"));
 R.reload=await p.evaluate(()=>S.lang+" "+(document.querySelector("#nav").textContent!==""));
 // fără pachet: aplicația rămâne folosibilă, în engleză
 const q=await b.newPage();watch(q);await q.route("**/lang/uk.js",r=>r.abort());await q.goto("file://"+path.join(root,"COMANDOR.html"));await q.waitForTimeout(400);await q.evaluate(()=>{S.lang="en";render();});await q.selectOption("#lg","uk");await q.waitForTimeout(500);
 R.noPack=await q.evaluate(()=>S.lang+" disabled:"+document.querySelector('#lg option[value="uk"]').disabled);if(!R.noPack.startsWith("en disabled:true"))errs.push("fără pachet: "+R.noPack);await q.close();
 // pagina de prezentare
 const g=await b.newPage({viewport:{width:1280,height:800}});watch(g);await g.goto("file://"+path.join(root,"index.html"));await g.waitForTimeout(300);await g.evaluate(()=>setLang("en"));const ensub=await g.evaluate(()=>document.querySelector("[data-t=sub]").textContent);R.page={};
 for(const l of XL){await g.selectOption("#lang",l);await g.waitForFunction(l=>document.documentElement.lang===l,l,{timeout:5000}).catch(()=>{});
  const r=await g.evaluate(()=>({lang:document.documentElement.lang,sub:document.querySelector("[data-t=sub]").textContent,miss:Object.keys(T.en).filter(k=>!T[lang]||!T[lang][k]).length,dir:document.documentElement.dir,wide:document.documentElement.scrollWidth>innerWidth+2}));
  R.page[l]=r.miss+(r.wide?" LAT":"");if(r.lang!==l||r.sub===ensub||r.miss||r.wide)errs.push("pagină "+l+": "+JSON.stringify([r.lang,r.miss,r.wide]));}
 if(process.env.SHOTS){await g.selectOption("#lang","yi");await g.waitForTimeout(300);await g.evaluate(()=>{for(let k=0;k<4;k++)think();});await g.waitForTimeout(700);await g.screenshot({path:"/tmp/p-yi.png"});}
 const m=await b.newPage({viewport:{width:390,height:800}});watch(m);await m.goto("file://"+path.join(root,"index.html"));for(const l of ["hy","el","rue","yi"]){await m.selectOption("#lang",l);await m.waitForFunction(l=>document.documentElement.lang===l,l,{timeout:5000}).catch(()=>{});if(await m.evaluate(()=>document.documentElement.scrollWidth>innerWidth+2))errs.push("pagină îngustă "+l+": depășește lățimea");}
 R.files=[];for(const l of ALL){const x=l==="en"?"":"."+l;for(const f of ["README"+x+".md","docs/GUIDE"+x+".md","docs/demo."+l+".vtt"])if(!fs.existsSync(path.join(root,f)))R.files.push(f);}
 for(const l of XL)for(const f of ["lang/"+l+".js","lang/pagina."+l+".js"])if(!fs.existsSync(path.join(root,f)))R.files.push(f);
 console.log(JSON.stringify(R,null,1));console.log("errors:",JSON.stringify(errs.concat(R.files)));await b.close();})();
