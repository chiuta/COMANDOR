const {chromium}=require("playwright");
(async()=>{const b=await chromium.launch();const p=await b.newPage({locale:"ro-RO"});const errs=[];p.on("pageerror",e=>errs.push(e.message));p.on("dialog",d=>d.accept());
await p.goto("file://"+require("path").resolve(__dirname,"../COMANDOR.html"));await p.evaluate(()=>{if(typeof prSkip==="function")prSkip();});await p.fill("#spn","Alexio");await p.click("#s-ev >> text=Pornește >> nth=0");
console.log(await p.evaluate(()=>{const o={};for(const l of Object.keys(LANGS)){S.lang=l;o[l]=[nm(nhBy("lupi")),nm(nhBy("caracatite")),nm(NH[1000]),nm(OM)].join(" / ");for(const k of TABS)go(k);}S.lang="ro";return JSON.stringify(o,null,1)+" translated:"+Object.keys(NHT.fr).length;}));
console.log("errors:",JSON.stringify(errs.slice(0,4)));await b.close();})();
