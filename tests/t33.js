const {chromium}=require("playwright");
(async()=>{const b=await chromium.launch({args:["--use-gl=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"]});const p=await b.newPage({locale:"ro-RO",viewport:{width:390,height:800}});const errs=[];p.on("pageerror",e=>errs.push(e.message));p.on("dialog",d=>d.accept());
await p.goto("file://"+require("path").resolve(__dirname,"../COMANDOR.html"));await p.evaluate(()=>{if(typeof prSkip==="function")prSkip();});await p.fill("#spn","Alexio");await p.click("#s-ev >> text=Pornește >> nth=0");
console.log(await p.evaluate(async()=>{const R={};const i=(go("lb"),labT());R.sub=t("sub");
 const ids=["corvide-ciori","caracatite","reptile","caini"];S.players.forEach((q,k)=>{q.nh=ids[k%4];});exMake(i,S.sp.me,"runar");const E=S.ex[i],me=pOf(E.h),top=labSt(i).top;
 // genome stage
 S.act=0;me.path="t";R.st0=stage(me);me.gc=[.05,0];R.st1=stage(me)+"/"+gState(me);me.gc=[1.5,1.5];R.st2=stage(me);E.da=3;R.st3=stage(me);delete me.gc;
 for(const l of Object.keys(LANGS)){S.lang=l;for(const k of TABS)go(k);}S.lang="ro";go("lb");
 // umwelt families
 R.umw=ids.map(id=>{me.nh=id;return umw(E);}).join(",");
 top.dep=3;me.nh="corvide-ciori";rLb();R.mag=/🧲/.test(document.getElementById("lhud").innerHTML);R.opts=!!document.querySelector("#s-lb details")+" rows:"+document.querySelectorAll("#s-lb details .row").length;
 me.nh="caracatite";rLb();me.nh="reptile";rLb();
 S.say=true;rLb();R.say=document.getElementById("lsay").textContent.slice(0,90);
 // veil in labyrinth panel
 S.act=2;top.dep=1;const st=labSt(i);st.s.x=st.L.goal[0];st.s.y=st.L.goal[1];rLb();const pan=document.getElementById("lpan")||document.getElementById("s-lb");R.panelHp=/\d+ \/ \d+/.test(labPanel(i));S.veil=true;S.my=1;R.veiled=/<b>\?<\/b>/.test(labPanel(i));S.veil=false;S.act=0;
 // journal → score
 S.jr=[];JS0=null;save();S.tables[0].obj=[true,false,false];save();S.tables[1].al=2;save();S.tables[0].dg=hpMax()/4;save();coh(0)[0].st="f";save();S.tables[1].obj=[true,true,false];save();R.jr=JSON.stringify(S.jr);const w=scoreWav();R.wav=w.size;S.jr=[];R.wavFallback=scoreWav().size;
 clean();R.jrClean=Array.isArray(S.jr);
 return JSON.stringify(R);}));
console.log("errors:",JSON.stringify(errs.slice(0,4)));await b.close();})();
