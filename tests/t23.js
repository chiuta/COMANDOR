const {chromium}=require("playwright");
(async()=>{const b=await chromium.launch();const p=await b.newPage({locale:"ro-RO",viewport:{width:390,height:800}});const errs=[];p.on("pageerror",e=>errs.push(e.message));p.on("dialog",d=>d.accept());
await p.goto("file://"+require("path").resolve(__dirname,"../COMANDOR.html"));await p.evaluate(()=>{if(typeof prSkip==="function")prSkip();});
await p.fill("#spn","Alexio");await p.click("#s-ev >> text=Pornește >> nth=0");
console.log(await p.evaluate(()=>{go("lb");exMake(labT(),S.sp.me,"runar");const E=S.ex[labT()];E.army=[[recList(labT(),E)[0],9,0]];const out={};
 for(const l of Object.keys(LANGS)){S.lang=l;for(const k of TABS)go(k);labSt(labT()).top.dep=0;go("lb");labSt(labT()).top.dep=3;rLb();out[l]=document.getElementById("s-lb").innerText.length;}
 S.lang="hu";labSt(labT()).top.dep=0;rLb();const hu=document.getElementById("s-lb").innerText.slice(0,0)+[...document.querySelectorAll("#s-lb h3,#s-lb b")].slice(0,9).map(e=>e.textContent.trim()).join(" | ");S.lang="ro";go("ev");return JSON.stringify(out)+" || HU: "+hu}));
console.log("errors:",JSON.stringify(errs.slice(0,4)));await b.close();})();
