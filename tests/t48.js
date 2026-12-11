// Accesibilitate: inel de focus vizibil, mișcare redusă respectată, culori forțate.
const {chromium}=require("playwright");
(async()=>{const b=await chromium.launch();const errs=[];
const c1=await b.newContext({viewport:{width:390,height:800},reducedMotion:"reduce"}),p=await c1.newPage();p.on("pageerror",e=>errs.push(e.message));
await p.goto("file://"+require("path").resolve(__dirname,"../COMANDOR.html"));await p.waitForTimeout(300);
await p.keyboard.press("Tab");await p.keyboard.press("Tab");
const R=await p.evaluate(()=>{const e=document.activeElement,s=getComputedStyle(e),bar=document.querySelector(".bar i");return{tag:e.tagName,ow:s.outlineWidth,os:s.outlineStyle,trans:bar?getComputedStyle(bar).transitionDuration:"0.00001s"};});
if(!R.tag||R.tag==="BODY")errs.push("niciun element focalizat");if(R.os!=="solid"||parseFloat(R.ow)<3)errs.push("inel de focus: "+R.os+" "+R.ow);if(parseFloat(R.trans)>0.001)errs.push("tranziție la mișcare redusă: "+R.trans);
const c2=await b.newContext({viewport:{width:390,height:800},forcedColors:"active"}),q=await c2.newPage();q.on("pageerror",e=>errs.push(e.message));
await q.goto("file://"+require("path").resolve(__dirname,"../COMANDOR.html"));await q.waitForTimeout(300);
if(!(await q.evaluate(()=>matchMedia("(forced-colors:active)").matches)))errs.push("forced-colors neactivat");
console.log(JSON.stringify(R));console.log("errors:",JSON.stringify(errs));await b.close();})();
