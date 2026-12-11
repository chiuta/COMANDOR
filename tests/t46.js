const {chromium}=require("playwright");
(async()=>{const b=await chromium.launch({args:["--use-fake-ui-for-media-stream","--use-fake-device-for-media-stream"]});const c=await b.newContext({locale:"ro-RO",permissions:["camera"]});const p=await c.newPage({locale:"ro-RO"});const errs=[];p.on("pageerror",e=>errs.push(String(e).slice(0,200)));
await p.goto("file://"+process.cwd().replace(/\/tests$/,"")+"/COMANDOR.html");
await p.evaluate(()=>{try{prSkip();}catch(e){}S.tables=[{dm:null,pl:[{n:"Ana"}],obj:[true,true,false],ini:[],al:1,dg:0},{dm:null,pl:[{n:"Bo"}],obj:[false,false,false],ini:[],al:0,dg:0}];S.players=[{n:"Ana"},{n:"Bo"}];save();go("ab");});
await p.waitForSelector("#pl-o");console.log("plan:",(await p.textContent("#pl-o")).replace(/\s+/g," "));
console.log("ritm:",await p.textContent("#ri-t"));
await p.fill("#ma-x","Podul a căzut");await p.click("#ma-b");console.log("martor:",await p.textContent("#ma-l"));
console.log("rezumat conține martor:",(await p.inputValue("#sum-t")).includes("Martor")||await p.evaluate(()=>sumTxt().includes("Martor")));
await p.click("#fs-b");await p.waitForTimeout(500);console.log("iframe fișă:",await p.evaluate(()=>{const f=document.querySelector("iframe");return f?f.contentDocument.body.innerText.slice(0,80).replace(/\n/g," "):"niciunul";}));
await p.click("#ct-e");await p.waitForTimeout(300);console.log("emit canvas:",await p.evaluate(()=>{const c=document.getElementById("ct-c");return c&&c.width>50;}),await p.textContent("#ct-m"));
await p.click("#ct-x");console.log("overlay după stop:",await p.evaluate(()=>!!document.getElementById("ct-o")));
p.on("dialog",d=>d.dismiss());await p.click("#ct-r");await p.waitForTimeout(800);console.log("BarcodeDetector:",await p.evaluate(()=>"BarcodeDetector" in window),"video:",await p.evaluate(()=>!!document.getElementById("ct-v")));if(await p.evaluate(()=>!!document.getElementById("ct-x")))await p.click("#ct-x");
// sync prin cod: aplică un cod "tab" ca pe un cod primit
const r=await p.evaluate(()=>{S.my=1;const s=ctCode();$("sx")||0;const keep=document.createElement("textarea");keep.id="sx";document.body.appendChild(keep);keep.value=s;const a=S.alert;syncIn();keep.remove();return [a,S.alert];});console.log("sync tab alert:",JSON.stringify(r));
console.log("errors:",JSON.stringify(errs));await b.close();})();
