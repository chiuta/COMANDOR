const {chromium}=require("playwright");
(async()=>{const b=await chromium.launch();const errs=[];
const mk=async()=>{const c=await b.newContext({locale:"ro-RO"});const p=await c.newPage({locale:"ro-RO"});p.on("pageerror",e=>errs.push(e.message));p.on("dialog",d=>d.accept());await p.goto("file://"+require("path").resolve(__dirname,"../COMANDOR.html"));await p.evaluate(()=>{if(typeof prSkip==="function")prSkip();});return p;};
const A=await mk(),B=await mk(),C=await mk();
await A.evaluate(()=>{for(let i=1;i<=13;i++)S.players.push({n:"J"+i,c:"",nh:"",path:"t"});S.dms=[{n:"Ana",y:9},{n:"Ion",y:2},{n:"Dan",y:4}];rEv();assign();rndAll();go("me")});
const code=async(p,k)=>{await p.evaluate(k=>syncOut(k),k);return p.evaluate(()=>document.getElementById("sx").value)};
const imp=async(p,s)=>{await p.evaluate(()=>go("me"));await p.evaluate(s=>{document.getElementById("sx").value=s;syncIn()},s);return p.evaluate(()=>smsg)};
const full=await code(A,"full");console.log("full len",full.length);
console.log("B:",await imp(B,full),"| C:",await imp(C,full));
await B.evaluate(()=>{S.my=2;save();go("me")});await C.evaluate(()=>{S.my=3;save();go("me")});
// table 2 and 3 play
await B.evaluate(()=>{S.tables[1].obj[0]=true;alT(1);alT(1);document.getElementById("dg1").value=30;hit(1);coh(1)[0].st="f";S.tables[1].epi="d";save()});
await C.evaluate(()=>{S.tables[2].obj=[true,true,true];alT(2);document.getElementById("dg2").value=12;hit(2);S.tables[2].epi="d";save()});
// command plays its own table too
await A.evaluate(()=>{S.my=0;alT(0);document.getElementById("dg0").value=5;hit(0);S.act=1;save()});
const rb=await code(B,"tab"),rc=await code(C,"tab");
console.log("A<-B:",await imp(A,rb));console.log("A<-B again:",await imp(A,rb));console.log("A<-C:",await imp(A,rc));
const st=p=>p.evaluate(()=>JSON.stringify({alert:S.alert,dmg:S.dmg,act:S.act,obj:objDone(),freed:freed(),guard:guard(),leash:leashCut(),epi:epiMaj(),my:S.my}));
console.log("A",await st(A));
await B.evaluate(()=>{alT(1);save()}); // new local change not yet reported
const g=await code(A,"glob");console.log("B<-A:",await imp(B,g));console.log("C<-A:",await imp(C,g));
console.log("B",await st(B));console.log("C",await st(C));
// hostile / malformed input
console.log("bad1:",await imp(A,"hello"),"| bad2:",await imp(A,"CMD1:"+Buffer.from(JSON.stringify({k:"tab",i:99})).toString("base64")));
const evil="CMD1:"+Buffer.from(JSON.stringify({k:"tab",i:0,obj:"x",epi:"<img src=x onerror=window.__x=1>",al:"9e9",dg:-5,coh:{0:[{id:"');window.__x=1;('",st:"f"},{id:"pisici",st:"zz"}]}})).toString("base64");
console.log("evil:",await imp(A,evil),await A.evaluate(()=>JSON.stringify([window.__x||0,S.tables[0].epi,S.tables[0].al,S.tables[0].dg,S.tables[0].coh,S.alert])));
const evil2="CMD1:"+Buffer.from(JSON.stringify({k:"full",S:{players:[{n:"<b>x</b>",nh:"nope",b:{tr:["zzz"]}}],tables:"no",tier:77,tab:"<x>",tokens:[{n:"a",k:"<i>",x:1e9}]}})).toString("base64");
console.log("evil2:",await imp(C,evil2),await C.evaluate(()=>JSON.stringify([S.players,S.tables,S.tier,S.tab,S.tokens])));
await C.evaluate(()=>{for(const k of TABS)go(k)});
await A.evaluate(()=>go("me"));await A.setViewportSize({width:390,height:800});await A.evaluate(()=>{syncOut("glob")});await A.screenshot({path:"/tmp/sync.png"});
console.log("errors:",JSON.stringify(errs));await b.close();})();
