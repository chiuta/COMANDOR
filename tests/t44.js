const {chromium}=require("playwright");
(async()=>{const b=await chromium.launch();const c=await b.newContext({locale:"ro-RO",permissions:["clipboard-read","clipboard-write"]});const p=await c.newPage({locale:"ro-RO"});const errs=[];p.on("pageerror",e=>errs.push(String(e).slice(0,200)));
await p.goto("file://"+process.cwd().replace(/\/tests$/,"")+"/COMANDOR.html");await p.evaluate(()=>{try{prSkip();}catch(e){}S.players=[{n:"Ana",c:"",nh:"",path:"t"},{n:"🤖 Bo",c:"",nh:"",path:"t"}];S.alert=3;save();go("ab");});
await p.waitForSelector("#sum-t");console.log(await p.inputValue("#sum-t"));
await p.click("#sum-b");await p.waitForTimeout(300);console.log("msg:",await p.textContent("#sum-m"));
console.log("errors:",JSON.stringify(errs));await b.close();})();
