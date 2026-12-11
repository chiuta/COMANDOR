// Ajutor la "?", semantică pentru cititoare de ecran.
const {chromium}=require("playwright");
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:390,height:800}});const errs=[];p.on("pageerror",e=>errs.push(e.message));
await p.goto("file://"+require("path").resolve(__dirname,"../COMANDOR.html"));await p.waitForTimeout(300);
await p.keyboard.press("?");
if(!(await p.$("#hlp-o[role=dialog]")))errs.push("dialogul nu s-a deschis");
if(!(await p.evaluate(()=>document.activeElement.id==="hlp-x")))errs.push("focus nu e în dialog");
await p.keyboard.press("Tab");if(!(await p.evaluate(()=>document.activeElement.id==="hlp-x")))errs.push("focus a ieșit din dialog");
await p.keyboard.press("Escape");if(await p.$("#hlp-o"))errs.push("Esc nu închide");
const R=await p.evaluate(()=>({cur:document.querySelectorAll("#nav [aria-current=page]").length,lab:document.getElementById("nav").getAttribute("aria-label"),hero:document.getElementById("hero").getAttribute("aria-hidden"),pr:document.querySelector("#aa button[onclick='hc()']").getAttribute("aria-pressed")}));
if(R.cur!==1||!R.lab||R.hero!=="true"||R.pr!=="false")errs.push("semantică: "+JSON.stringify(R));
await p.click("#aa button[onclick='hc()']");if((await p.getAttribute("#aa button[onclick='hc()']","aria-pressed"))!=="true")errs.push("aria-pressed nu se schimbă");
await p.click("#aa button[onclick='hc()']");
console.log(JSON.stringify(R));console.log("errors:",JSON.stringify(errs));await b.close();})();
