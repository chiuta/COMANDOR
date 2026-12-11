const {chromium}=require("playwright");
(async()=>{const b=await chromium.launch();const errs=[];
const url="file://"+process.cwd().replace(/\/tests$/,"")+"/COMANDOR.html";
for(const loc of ["uk-UA","fr-FR","xx-XX"]){const c=await b.newContext({locale:loc,acceptDownloads:true});const p=await c.newPage();p.on("pageerror",e=>errs.push(String(e).slice(0,200)));await p.goto(url);await p.waitForTimeout(700);console.log(loc,"->",await p.evaluate(()=>S.lang));await c.close();}
const c=await b.newContext({locale:"ro-RO",acceptDownloads:true});const p=await c.newPage();p.on("pageerror",e=>errs.push(String(e).slice(0,200)));await p.goto(url);
await p.evaluate(()=>{try{prSkip();}catch(e){}go("ab");});await p.waitForSelector("#tm-s");
await p.fill("#tm-m","1");await p.click("#tm-s");await p.waitForTimeout(1200);console.log("timer:",await p.textContent("#tm-o"));
await p.evaluate(()=>{tmEnd=Date.now()+700;});await p.waitForTimeout(1600);console.log("timer end:",await p.textContent("#tm-o"));
await p.click("#dc-b");console.log("discret:",await p.evaluate(()=>!!document.getElementById("dc-o")));await p.dblclick("#dc-o");console.log("după dublu-tap:",await p.evaluate(()=>!!document.getElementById("dc-o")));
const [d]=await Promise.all([p.waitForEvent("download"),p.click("#cr-b")]);await d.saveAs("/tmp/cr.txt");console.log(require("fs").readFileSync("/tmp/cr.txt","utf8").split("\n").slice(0,4).join(" | "));
console.log("errors:",JSON.stringify(errs));await b.close();})();
