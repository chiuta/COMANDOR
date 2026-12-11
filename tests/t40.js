const {chromium}=require("playwright");
(async()=>{const b=await chromium.launch();const p=await b.newPage({locale:"ro-RO",viewport:{width:390,height:800}});const errs=[];p.on("pageerror",e=>errs.push(e.message));p.on("dialog",d=>d.accept());
await p.goto("file://"+require("path").resolve(__dirname,"../COMANDOR.html"));await p.waitForTimeout(300);
console.log(await p.evaluate(async()=>{const R={},W=ms=>new Promise(r=>setTimeout(r,ms)),P=S.pr;
 // manetă: ton sintetic → pitchOf → poziție
 const tone=f=>{const b=new Float32Array(2048);for(let k=0;k<b.length;k++)b[k]=.3*Math.sin(2*Math.PI*f*k/48000);return pitchOf(b,48000);};
 R.pitch=[200,350,500].map(f=>Math.round(tone(f))).join(",");R.map=[200,350,500,700,100].map(f=>{const v=leverMap(f);return v==null?"–":v.toFixed(2);}).join(" ");
 P.st=3;P.hull=6;P.cl=8;P.b.cu=4;P.pop=6;P.sp=[NH[1][0],NH[50][0],NH[300][0],NH[700][0],NH[900][0],NH[12][0]];render();
 PAM="lever";PMIC={ms:{getTracks:()=>[]},an:null,buf:null,q:0,lt:0};prLaunch(false);R.lever=leverStep(tone(450)).toFixed(2)+" ty"+PASC.ty.toFixed(2);const cv=document.getElementById("prcv"),r=cv.getBoundingClientRect();cv.onpointermove({buttons:1,pointerType:"touch",clientX:r.left+r.width*.25,clientY:r.top+5});R.leverX=PASC.tx.toFixed(2)+" ty"+PASC.ty.toFixed(2);
 PASC.hull=0;PASC.db.push({x:PASC.px,y:PASC.py,z:.71,s:.3});await W(400);R.afterCrash="asc"+!!PASC+" mic"+!!PMIC+" mode"+PAM;
 leverStart();R.levBox=!!document.getElementById("levbox")&&!!LEV;leverSet(1);leverStop();R.levOff=!LEV&&!document.getElementById("levbox");
 // privire de aproape
 prBody();await W(200);cv.onclick();R.zoom=PZ;await W(300);
 return JSON.stringify(R,null,1);}));
await p.locator("#prcv").screenshot({path:"/tmp/z1.png"});
console.log(await p.evaluate(async()=>{const R={};prSkip();document.getElementById("spn").value="Alexio";[...document.querySelectorAll("#s-ev button")].find(b=>/Pornește/.test(b.textContent)).click();await new Promise(r=>setTimeout(r,200));
 S.players[0].mem=NH[5][0];go("fi");const tx=document.getElementById("s-fi").innerText;R.sheets=/Fișe de erou/.test(tx)&&/Regulile pe o pagină/.test(tx)&&/Amintirea din celulă/.test(tx)&&tx.includes(S.players[1].n);
 // firea lui Varkas, măsurată pe câte 100 de seri simulate
 const out={};for(const t of [null,0,1,2]){S.vk=t==null?null:{h:0,t,fray:false,d:{lf:0,b:0,rf:0}};const r=simRun(100).res;out[t==null?"fără":VKT[t][0]]=Object.keys(r).sort().map(k=>k+":"+r[k]).join(" ");}R.temper=out;
 S.lang="hu";R.hu=L(KRU[1]);S.lang="ro";render();return JSON.stringify(R,null,1);}));
console.log("errors:",JSON.stringify(errs.slice(0,5)));await b.close();})();
