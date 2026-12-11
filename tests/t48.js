const {chromium}=require("playwright");
(async()=>{const b=await chromium.launch();const p=await (await b.newContext({locale:"ro-RO"})).newPage();const errs=[];p.on("pageerror",e=>errs.push(String(e).slice(0,200)));
await p.goto("file://"+require("path").resolve(__dirname,"../COMANDOR.html"));await p.evaluate(()=>{try{prSkip();}catch(e){}go("ca");});
const before=await p.evaluate(()=>ACTS[0].n[0]);p.on("dialog",d=>d.accept());
await p.click("#c2-on");const mid=await p.evaluate(()=>[ACTS[0].n[0],MIS[5].n[0],MIS[5].o[2][0],S.cust.a.length]);
const html=await p.evaluate(()=>document.getElementById("s-ca").innerText.includes("Orele furate"));
await p.click("#c2-off");const after=await p.evaluate(()=>ACTS[0].n[0]);
console.log(JSON.stringify({before,mid,html,after}));
console.log("errors:",JSON.stringify(errs));await b.close();})();
