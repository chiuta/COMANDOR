const {chromium}=require("playwright");const fs=require("fs");const tp=JSON.parse(fs.readFileSync(require("path").resolve(__dirname,"tpl_en.json"),"utf8")).slice(17);
(async()=>{const b=await chromium.launch();const p=await b.newPage({locale:"ro-RO",viewport:{width:390,height:800}});const errs=[];p.on("pageerror",e=>errs.push(e.message));p.on("dialog",d=>d.accept());
await p.goto("file://"+require("path").resolve(__dirname,"../COMANDOR.html"));await p.evaluate(()=>{if(typeof prSkip==="function")prSkip();});await p.fill("#spn","Alexio");await p.click("#s-ev >> text=Pornește >> nth=0");
console.log(await p.evaluate(async(tp)=>{const R={};const miss={};for(const l of ["fr","it","es","pt","de","hu"]){S.lang=l;miss[l]=tp.filter(t=>{const s=t.replace(/\{\}/g,"7");return trl(s)===s;}).map(t=>t.slice(0,40));}R.miss=JSON.stringify(miss).slice(0,600);
 S.lang="de";R.ex=[trl("You heal 12 HP."),trl("The amber door opens."),trl("You hit Ecoul lui X: 9."),trl("Level 4: beings 1/5 · secrets 0/2 · chests 2/3."),trl("The barrel blows up: 2 beings fall."),trl("Alexio")].join(" | ");S.lang="ro";
 go("lb");const i=labT();exMake(i,S.sp.me,"runar");const E=S.ex[i];E.hp=E.mhp=50;const top=labSt(i).top;top.dep=3;rLb();R.flyOpt=/Zbor prin puț/.test(document.getElementById("s-lb").innerText);
 labDrop(i,1,["a","b"]);R.fly=!!FLY+" box:"+!!document.getElementById("flybox");if(FLY){FLY.bars.forEach(b=>{b.z=.5;b.a=0;});FLY.px=0;FLY.py=0;FLY.end=.4;}await new Promise(r=>setTimeout(r,1500));R.flyDone=!FLY+" hp:"+E.hp+" log:"+labLog[0];
 labDrop(i,1,["a","b"]);flyEnd(true);R.skip=!FLY&&!document.getElementById("flybox");S.fly=false;labDrop(i,1,["a","b"]);R.off=!FLY;S.fly=true;return JSON.stringify(R);},tp));
console.log("errors:",JSON.stringify(errs.slice(0,4)));await b.close();})();
