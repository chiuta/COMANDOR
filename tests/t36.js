const {chromium}=require("playwright");
(async()=>{const b=await chromium.launch();const p=await b.newPage({locale:"ro-RO",viewport:{width:390,height:800}});const errs=[];p.on("pageerror",e=>errs.push(e.message));p.on("dialog",d=>d.accept("O ființă care ascultă cu pielea."));
await p.goto("file://"+require("path").resolve(__dirname,"../COMANDOR.html"));await p.evaluate(()=>{if(typeof prSkip==="function")prSkip();});await p.fill("#spn","Alexio");await p.click("#s-ev >> text=Pornește >> nth=0");await p.waitForTimeout(200);
console.log(await p.evaluate(async()=>{const R={};const vis=()=>[...document.getElementById("nav").children].filter(x=>x.style.display!=="none").length;
 R.btn=!!document.getElementById("leanb");R.tabs=[0,1,2,3].map(()=>{const v=vis()+":"+S.tab;leanNext();return v;}).join(" ");R.back=S.lean===0&&vis()===TABS.length;
 // public
 S.lean=3;S.tab="ev";S.pv=2;render();R.pub=/cohort/i.test(document.getElementById("s-ev").innerText);const nib=pubNib();const d0=sndSynth(nib,44100),d=new Float32Array(d0.length+30000);d.set(d0,9000);const dn=sndDecode(d,44100);R.pubRT=!!dn&&dn[0]===15;const c0=council().k;R.pubApply=sndApply(dn);R.pubVote=council().k-c0;S.lean=0;render();
 // charter tree
 const c1=lawCode();R.code=c1;const g0=S.lin.g;go("ca");document.getElementById("lawc").value=c1;lawIn();R.lin=S.lin.g===g0+1&&S.lin.p.length===1;document.getElementById("lawc").value="CRT1-0-3";lawIn();R.old=lawMsg;document.getElementById("lawc").value=c1.slice(0,-1)+(c1.slice(-1)==="a"?"b":"a");lawIn();R.bad=lawMsg;
 // leash
 R.leash0=leashNotes();S.tables.forEach(tb=>tb.obj=[true,true,false]);R.leash1=leashNotes();S.tables.forEach(tb=>tb.obj=[true,true,true]);R.leash2=leashNotes();S.tables.forEach(tb=>tb.obj=[false,false,false]);
 // sim
 clean();const snap=JSON.stringify(S.tables),al=S.alert;const T0=Date.now();const r=simRun(100);R.simMs=Date.now()-T0;R.simLog=r.log[0];R.sim=JSON.stringify(r.res);R.simIntact=JSON.stringify(S.tables)===snap&&S.alert===al;simShow(1);await new Promise(q=>setTimeout(q,300));R.demo=!!document.getElementById("demobox");document.getElementById("demobox").remove();go("ev");R.simCard=/joacă singură/.test(document.getElementById("s-ev").innerText);
 // room
 go("me");R.room=/Așezarea meselor/.test(document.getElementById("s-me").innerText);const a=S.room[0].slice();roomTap(a[0],a[1]);roomTap(5,3);R.moved=S.room[0].join()+"";S.tables[1].obj=[true,true,false];S.room[1]=[4,3];R.neigh=roomN(0);S.tables[1].obj=[false,false,false];
 // kit
 go("fi");R.kit=document.querySelectorAll("#s-fi .mazec").length===S.tables.length&&!!document.getElementById("diec");
 // lab: notes, vault, progressive, voice, live
 go("lb");const i=labT();exMake(i,S.sp.me,"runar");let E=S.ex[i];S.snd=true;voice(NH[5][0]);S.snd=false;
 LASTP=NH[40][0];noteAdd("Ascultă cu pielea.");R.note=S.notes.length+":"+S.notes[0].s;const o=JSON.parse(JSON.stringify({nt:S.notes.filter(n=>n.t===i)}));notesIn(i,o.nt);R.noteIn=S.notes.length;go("ca");R.best=/Bestiarul serii/.test(document.getElementById("s-ca").innerText);go("lb");
 let found=null;const top=labSt(i).top;for(let dep=4;dep<60&&!found;dep++){const M=labGen(i,S.act,(top.v||0)+(top.site||0)*1000,dep);if(M.vault)found=[dep,M.vault];}R.vaultAt=JSON.stringify(found);
 if(found){top.dep=found[0];const st=labSt(i);st.s.x=found[1][0];st.s.y=found[1][1];st.s.m.forEach(m=>m[2]=0);S.players[0].nh=NH[3][0];S.players[1].nh=NH[200][0];E=S.ex[i];rLb();R.vBtn=/Încuietoare în doi/.test(document.getElementById("s-lb").innerText);vaultOpen();R.vBox=!!document.getElementById("vltbox");
   const da=E.da||0;let n=0;while(VLT&&n++<400){const c=vaultC(),dx=c.tg[0]-c.cur[0],dy=c.tg[1]-c.cur[1],w=n%2?"oa":"ob";if(Math.abs(dx)>Math.abs(dy))vaultMove(w,Math.sign(dx)*.02,0);else vaultMove(w,0,Math.sign(dy)*.02);}R.vOpen=!VLT+" steps:"+n+" da+"+((S.ex[i].da||0)-da)+" vz:"+S.ex[i].vz.length;clean();R.vzKept=S.ex[i].vz.length;}
 const st2=labSt(i),pos=JSON.stringify(st2.s.m);st2.s.m.forEach(m=>{if(m[2]<=0)m[2]=5;});S.last=Date.now()-5*36e5;const st0=S.ex[i].st||0;R.live=liveOn()+" st+"+((S.ex[i].st||0)-st0);
 labSt(i).top.dep=0;S.prog=true;S.ex[i].lvl=1;rLb();const gr=document.querySelector("#s-lb .grid");R.prog=gr?[...gr.children].filter(c=>c.style.display==="none").length+"/"+gr.children.length:"nogrid";R.prog+=" "+/încă închise/.test(document.getElementById("s-lb").innerText);labSt(i).top.dep=1;rLb();const dd=document.querySelector("#s-lb details");R.progOpt=[...dd.children].filter(c=>c.style.display==="none").length+"/"+dd.children.length;S.prog=false;
 S.lang="hu";R.hu=[trl("A lock for two"),trl("The paper kit"),nm(NH[1000]),nm(NH[700])].join(" | ");S.lang="ro";render();return JSON.stringify(R,null,1);}));
console.log("errors:",JSON.stringify(errs.slice(0,4)));await b.close();})();
