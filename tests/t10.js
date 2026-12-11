const {chromium}=require("playwright");
(async()=>{const b=await chromium.launch();const p=await b.newPage({locale:"ro-RO",viewport:{width:390,height:800}});const errs=[];p.on("pageerror",e=>errs.push(e.message));p.on("dialog",d=>d.accept());
await p.goto("file://"+require("path").resolve(__dirname,"../COMANDOR.html"));await p.evaluate(()=>{if(typeof prSkip==="function")prSkip();});
console.log(await p.evaluate(()=>{const miss=new Set();
 for(let i=1;i<=13;i++)S.players.push({n:"J"+i,c:"",nh:"",path:"t"});S.dms=[{n:"Ana",y:9},{n:"Ion",y:2},{n:"Dan",y:1}];rEv();assign();rndAll();S.players[0].path="u";S.players[0].nh="om";heroes();
 S.tour.p=S.players.map(q=>q.n);pair();S.tables[0].epi="k";S.tables[1].epi="k";
 const out={};
 for(const lang of Object.keys(LANGS)){S.lang=lang;let n=0;
  for(const act of [0,1,2]){S.act=act;S.alert=act*4;for(const k of TABS){edit=0;nsel="pisici";go(k);n+=document.getElementById("s-"+k).innerText.length;}}
  syncOut("glob");syncIn();go("ca");
  out[lang]=n;}
 // every [ro,en] pair and T key must resolve in every non-RO/EN language
 S.lang="hu";for(const k of Object.keys(T.en))if(!ENI.has(T.en[k]))miss.add("T:"+k);
 const all=[];const walk=o=>{if(Array.isArray(o)){if(o.length===2&&typeof o[0]==="string"&&typeof o[1]==="string")all.push(o[1]);else o.forEach(walk);}else if(o&&typeof o==="object")Object.values(o).forEach(walk);};
 [TR,AX,ORI,ASC,CX,CH,ACTS,MIS,TIER,SUITS,EPI,ST].forEach(walk);all.forEach(s=>{if(!ENI.has(s))miss.add(s)});
 out.missing=[...miss];out.sampleHU=document.querySelector("nav").innerText.replace(/\n/g," | ");S.lang="de";go("me");out.sampleDE=document.querySelector("#s-me .grid .card").innerText.slice(0,260).replace(/\n/g," / ");
 S.lang="ro";save();return JSON.stringify(out,null,1)}));
await p.evaluate(()=>{setLang("fr");go("nh")});await p.screenshot({path:"/tmp/fr.png"});
await p.evaluate(()=>{setLang("hu");S.act=2;go("ca")});await p.screenshot({path:"/tmp/hu.png",fullPage:true});
console.log("errors:",JSON.stringify(errs));await b.close();})();
