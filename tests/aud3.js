const {chromium}=require("playwright");
(async()=>{const b=await chromium.launch();const url="file://"+require("path").resolve(__dirname,"../COMANDOR.html");
const c=await b.newContext({locale:"ro-RO"});const p=await c.newPage();const errs=[];p.on("pageerror",e=>errs.push(String(e).slice(0,160)));
await p.goto(url);await p.evaluate(()=>localStorage.setItem("comandor",'{"__proto__":{"evil":"yes"},"lang":"ro"}'));await p.reload();await p.waitForTimeout(400);
console.log("proto after load:",await p.evaluate(()=>[S.evil,Object.getPrototypeOf(S)===Object.prototype]));
console.log("errors:",JSON.stringify(errs));await b.close();})();
