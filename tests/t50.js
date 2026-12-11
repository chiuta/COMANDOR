// Adversarial: stare coruptă în localStorage nu blochează aplicația; chei auxiliare cu forme greșite; marcaj ostil nu se execută; cod de sincronizare ostil.
const {chromium}=require("playwright");const path=require("path");
const X='<img src=x onerror=window.__x=1>';
(async()=>{const b=await chromium.launch();const errs=[];
const run=async(init,fn)=>{const c=await b.newContext({viewport:{width:390,height:800}}),p=await c.newPage();p.on("pageerror",e=>errs.push(e.message.slice(0,90)));p.on("dialog",d=>d.accept());
 await p.addInitScript(init[0],init[1]);await p.goto("file://"+path.resolve(__dirname,"../COMANDOR.html"));await p.waitForTimeout(200);const r=await p.evaluate(fn);await c.close();return r;};
const tabs=async()=>{const e=[];for(const t of TABS){try{go(t);}catch(x){e.push(t+":"+x.message.slice(0,50));}}return{e,x:window.__x||0};};
const bad={players:"x",dms:5,tables:null,tour:7,tokens:"a",lang:"zz",tab:"nope",fs:"big",tier:"9",alert:"x",pr:3};
let r=await run([s=>localStorage.setItem("comandor",s),JSON.stringify(bad)],tabs);if(r.e.length)errs.push("stare coruptă: "+r.e);
for(const k of ["martor","snap","teren","jurnal","corecturi","cronica","plan"])for(const v of ['"x"','[1,"a"]','{"a":1}','123',JSON.stringify([{t:X,x:X,n:X}])]){
 r=await run([a=>localStorage.setItem("comandor-"+a[0],a[1]),[k,v]],tabs);if(r.e.length||r.x)errs.push(k+" "+v.slice(0,20)+": "+JSON.stringify(r));}
const st={players:[{n:X,c:X}],dms:[{n:X,y:1}],tables:[{dm:{n:X,y:1},pl:[{n:X,c:X}],ini:[{n:X,v:3}],obj:[0,0,0],coh:{}}],tour:{p:[X],rounds:[]},tokens:[{n:X,k:"foe",x:1,y:1}]};
r=await run([s=>localStorage.setItem("comandor",s),JSON.stringify(st)],tabs);if(r.x||r.e.length)errs.push("XSS/crash: "+JSON.stringify(r));
r=await run([()=>{},0],()=>{const out=[];const T=()=>({dm:null,pl:[],obj:[0,0,0],ini:[],epi:"",al:0,dg:0,chf:0,vb:0,ll:0,ai:[0,0,0],coh:{}});S.tables=[T(),T()];S.my=1;go("me");
 for(const o of [{k:"full",S:{players:"x",tables:5,tour:[],tokens:{}}},{k:"full",S:null},{k:"tab",i:"__proto__",al:5},{k:"tab",i:0,al:"x",dg:1e308,coh:7,mk:"s",nt:5},{k:"glob",tables:[null,5]},{k:"glob",tables:[{__proto__:{al:9}},{}]},[1],{k:{}}]){
  try{$("sx").value=enc(o);syncIn();}catch(e){out.push("sync: "+e.message.slice(0,60));}}
 for(const t of TABS){try{go(t);}catch(e){out.push(t+":"+e.message.slice(0,50));}}if(({}).al)out.push("poluare");return out;});
if(r.length)errs.push(r.join("; "));
console.log("errors:",JSON.stringify(errs));await b.close();})();
