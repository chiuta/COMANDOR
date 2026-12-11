// Pachetele de limbă: toate cele 19 se încarcă, au mărimile așteptate, păstrează substituenții; idișul trece pe RTL; pagina de prezentare le are pe toate.
const {chromium}=require("playwright");const fs=require("fs"),path=require("path"),root=path.resolve(__dirname,"..");
const CODES=["uk","rmy","tr","crh","ru","sr","sk","bg","hr","el","yi","cs","pl","hy","rue","sq","mk","eo","la"];
(async()=>{const b=await chromium.launch();const p=await b.newPage({locale:"ro-RO",viewport:{width:390,height:800}});const errs=[];p.on("pageerror",e=>errs.push(e.message));p.on("dialog",d=>d.accept());
await p.goto("file://"+path.join(root,"COMANDOR.html"));await p.waitForTimeout(300);
const R=await p.evaluate(async(CODES)=>{const W=ms=>new Promise(r=>setTimeout(r,ms)),out={},bad=[];prSkip();
 for(const c of CODES){setLang(c);for(let k=0;k<40&&!TRL[c];k++)await W(50);if(!TRL[c]){bad.push(c+":neîncărcat");continue;}
  const ui=TRL[c].filter(Boolean).length,nm2=NHT[c]?Object.keys(NHT[c]).length:0,tp=(TPX[c]||[]).filter(Boolean).length;if(ui<ENL.length-5||nm2<1000||tp<TPL.length)bad.push(c+":"+ui+"/"+nm2+"/"+tp);
  let ph=0;ENL.forEach((s,i)=>{const a=(s.match(/\{\d?\}/g)||[]).sort().join(),q=((TRL[c][i]||s).match(/\{\d?\}/g)||[]).sort().join();if(a!==q)ph++;});if(ph)bad.push(c+":substituenți "+ph);
  for(const tb of ["ev","ca","nh","me","lb","tu","fi","ab","pr"]){go(tb);}out[c]=t("ev")+" | "+nm(NH[9])+" | "+trl("You heal 12 HP.")+" | dir="+document.documentElement.dir;}
 setLang("ro");return{out,bad,n:Object.keys(LANGS).length};},CODES);
const s=await b.newPage({locale:"ro-RO",viewport:{width:1100,height:700}});s.on("pageerror",e=>errs.push("site: "+e.message));await s.goto("file://"+path.join(root,"index.html"));await s.waitForTimeout(300);
R.site=await s.evaluate(async(CODES)=>{const W=ms=>new Promise(r=>setTimeout(r,ms)),o=[];for(const c of CODES){setLang(c);for(let k=0;k<40&&lang!==c;k++)await W(50);if(lang!==c||document.querySelector("section h2").textContent===T.en.h_ce)o.push(c);}setLang("yi");await W(100);const d=document.body.classList.contains("rtl")?"rtl":"ltr";setLang("ro");return{bad:o,yiDir:d,opts:document.getElementById("lang").options.length};},CODES);
const miss=[];for(const c of CODES)for(const f of ["lang/"+c+".js","README."+c+".md","docs/GUIDE."+c+".md","docs/demo."+c+".vtt"])if(!fs.existsSync(path.join(root,f)))miss.push(f);
console.log(JSON.stringify(R,null,1));console.log("errors:",JSON.stringify(errs.concat(R.bad,R.site.bad,miss,R.n===27&&R.site.opts===27&&R.site.yiDir==="rtl"?[]:["număr de limbi / rtl"])));await b.close();})();
