const {chromium}=require("playwright");
(async()=>{const b=await chromium.launch({args:["--use-gl=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"]});const p=await b.newPage({locale:"ro-RO",viewport:{width:390,height:800}});const errs=[];p.on("pageerror",e=>errs.push(e.message));p.on("dialog",d=>d.accept());
await p.goto("file://"+require("path").resolve(__dirname,"../COMANDOR.html"));await p.evaluate(()=>{if(typeof prSkip==="function")prSkip();});await p.fill("#spn","Alexio");await p.click("#s-ev >> text=Pornește >> nth=0");
const out=await p.evaluate(async()=>{const R={};const i=(go("lb"),labT());const ids=["albine","caini","balene-cocoasa"];S.players.forEach((q,k)=>{q.nh=ids[k%3];});
 const pm=()=>pOf(S.ex[i].h);
 // laws
 const g0=guard();S.law=63;R.law=[g0-guard(),leashCut(),lawOn(1)].join("/");S.alert=7;al(1);al(1);al(1);R.alcap=S.alert;exMake(i,S.sp.me,"runar");let E=S.ex[i];R.lawStart=E.da+"/"+E.ct;S.law=0;S.alert=0;
 S.tables[0].obj=[true,true,false];const code=lawCode();go("ca");document.getElementById("lawc").value=code;lawIn();R.lawIn=code+"→"+S.law;S.law=0;
 // all tabs, all languages
 for(const l of Object.keys(LANGS)){S.lang=l;for(const k of TABS)go(k);}S.lang="ro";
 // council + endKey
 S.tables.forEach((tb,k)=>{coh(k).forEach(c=>{c.st="f";});tb.epi="";});const v=council();R.council=JSON.stringify(v);S.dmg=hpMax();R.endNoVote=endKey();S.tables[0].epi="d";R.end1=endKey();go("me");R.voteBtns=document.querySelectorAll('#s-me button[data-hc^="cohVote"]').length;const c0=coh(0)[0],v0=cohV(c0);cohVote(0,0);R.voteCycle=v0+"→"+cohV(coh(0)[0]);S.dmg=0;
 // veil
 S.veil=true;S.my=2;go("ca");R.veil=[...document.querySelectorAll("#s-ca h3")].filter(h=>h.textContent.endsWith(": ?")).length+" hidden; goals hidden:"+/singură cifră/.test(document.getElementById("s-ca").innerText);S.veil=false;S.my=1;
 // score wav + nets
 const w=scoreWav();R.wav=w.size;go("fi");R.nets=document.querySelectorAll("#s-fi .netc").length;const nc=document.querySelector("#s-fi .netc");R.netPix=nc?nc.getContext("2d").getImageData(160,150,1,1).data.join(","):"";
 // pitch
 const rate=48000,bf=new Float32Array(2048);for(let k=0;k<2048;k++)bf[k]=.3*Math.sin(2*Math.PI*220*k/rate);R.pitch=Math.round(pitchOf(bf,rate));R.pitch0=pitchOf(new Float32Array(2048),rate);
 // serve
 go("lb");E=S.ex[i];E.au=5000;labSt(i).top.dep=0;rLb();R.serveBtn=!!document.querySelector(`#s-lb button[data-hc="townX(@0,'serve')"][data-hc-a="[${i}]"]`);const d0=E.da;townX(i,"serve");R.serve=E.da-d0;
 // generation stats: level-beings
 let org=0;for(let d=2;d<=120;d++){const M=labGen(i,S.act,3,d);if(M.org){org++;if(!M.all[M.all.length-1].org)org=-999;}}R.org=org;
 return R;});
console.log(JSON.stringify(out));
const out2=await p.evaluate(async()=>{const R={};const i=labT();exMake(i,S.sp.me,"runar");let E=S.ex[i];Object.assign(E,{lvl:20,hp:500,mhp:500,sp:99,msp:99,au:9000,w:5,ar:5,M:14});E.kn=SPL.map((q,k)=>k);let top=labSt(i).top;top.site=0;top.out=0;let me=pOf(E.h);
 const front=(st,k)=>{const f=st.L.all[k];const d=[0,1,2,3].find(d=>!st.L.g[(f.y+DY[d])*LW+f.x+DX[d]]);st.s.x=f.x+DX[d];st.s.y=f.y+DY[d];st.s.d=(d+2)%4;st.s.m[k][0]=f.x;st.s.m[k][1]=f.y;st.s.m.forEach((m,q)=>{m[2]=q===k?60:0;});labFoe(i);};
 // tempo: bee = quick, whale = slow
 me.nh="albine";R.tempoBee=tempo(E);me.nh="balene-cocoasa";R.tempoWhale=tempo(E);
 top.dep=4;let st=labSt(i);front(st,0);rLb();const hpb=E.hp;labAct("f");R.slowNoFlee=labFoe(i)>=0;
 me.nh="albine";const m0=E.mhp;top.dep=4;labLadder(1);R.aging=m0-E.mhp;top.dep=4;st=labSt(i);front(st,0);
 // leash play
 E.lsh=1;R.lsh=lshLv(E);labAct("s",0);R.lshSpell=labLog[0].slice(0,30);labAct("f");R.lshFlee=labLog[0].slice(0,24);E.lsh=0;
 // play style → mirror
 E.ps=[20,1,3];const Mk=labGen(i,S.act,top.v,LMAX),king=Mk.all[Mk.all.length-1];const ks=mStat(king,LMAX);R.mirror=king.king+" "+ks.name.slice(0,22)+" "+JSON.stringify(ks.mir);
 // glyph learning via channel parleys, then language game
 st=labSt(i);R.gl=[];for(let n=0;n<40&&(E.gl||[]).length<12;n++){E.hp=500;front(st,0);st.L.all[0].id=NH[n*53%NH.length][0];labFoe(i);labTalk();if(!MG)break;if(MG.want){const w=MG.want.slice();w.forEach(q=>mgGl(q));R.gl.push("L");}else if(MG.ch===3){MG.t0=performance.now();MG.taps=[];mgTap();mgTap();mgTap();mgTap();R.gl.push("r");}else{mgEnd(true);R.gl.push("c");}}
 E.gl=[8,9,10,11];front(st,0);let tq=0;do{st.L.all[0].id=NH[(tq++*29)%NH.length][0];const d=document.getElementById("mgbox");if(d)mgEnd(null);front(st,0);E.hp=500;labTalk();}while(MG&&!MG.want&&tq<80);if(MG&&MG.want){MG.want.slice().forEach(q=>mgGl(q));R.lang="ok da"+E.da;}else R.lang="notfound";R.gl=R.gl.join("");R.glCount=E.gl.length;const cd="GLF1-"+E.gl.map(n=>String.fromCharCode(48+n)).join("");E.gl=[];glTake(cd);R.glTake=E.gl.length;R.da=E.da;
 // body: tilt via synthetic events
 st=labSt(i);front(st,0);let tries=0;do{st.L.all[0].id=NH[(tries++*17)%NH.length][0];E.gl=[];labFoe(i);const d=document.getElementById("mgbox");if(d)mgEnd(null);front(st,0);labTalk();}while(MG&&MG.ch!==2&&tries<60);
 R.bodyCh=MG?MG.ch:"none";R.bodyBtn=!!document.querySelector('#mgbox button[data-hc="mgBody()"]');
 if(MG&&MG.ch===2){await mgBody();for(let k=0;k<6;k++){const ev=new Event("devicemotion");ev.accelerationIncludingGravity={x:0.01,y:9.8,z:0.02};window.dispatchEvent(ev);}await new Promise(r=>setTimeout(r,3200));R.still=!MG&&!BODY;}
 // marks
 top.dep=4;st=labSt(i);st.s.m.forEach(m=>{m[2]=0;});labFoe(i);rLb();labMark(0);labMark(2);R.marks=S.marks.length+" ents:"+labEnts(i,st.L,st.s,4).filter(e=>e.icon==="👣").length;marksIn(3,[{t:9,d:4,x:1,y:1,k:1,n:50}]);R.marksIn=S.marks.length;clean();R.marksClean=S.marks.length;top=labSt(i).top;E=S.ex[i];me=pOf(E.h);
 // level-being: cannot be struck, breathing
 let od=3;for(;od<120;od++)if(labGen(i,S.act,top.v,od).org)break;top.dep=od;st=labSt(i);const bi=st.L.all.length-1;front(st,bi);rLb();R.orgName=mStat(st.L.all[bi],od).name.slice(0,30);labAct("a");R.orgNoHit=st.s.m[bi][2]===60;E.army=[[recList(i,E)[0],5,0]];batStart();R.orgNoBattle=!labB;
 st.s.m[bi][2]=0;labFoe(i);const walls0=Object.getPrototypeOf(st.L).g.reduce((a,v)=>a+(v===1?1:0),0);for(let k=0;k<13;k++){E.st=6*k+5;labStep(i);}R.stAfter=E.st;R.breath=walls0-Object.getPrototypeOf(labSt(i).L).g.reduce((a,v)=>a+(v===1?1:0),0);
 // möbius/klein mirror
 let md=2,tw=null;for(;md<120;md++){const M=labGen(i,S.act,top.v,md);if(M.tw&&M.tw.t>=2&&!M.org){tw=M.tw;break;}}top.dep=md;st=labSt(i);st.s.m.forEach(m=>{m[2]=0;});const a=tw.a,nb=[0,1,2,3].find(d=>!st.L.g[(a[1]+DY[d])*LW+a[0]+DX[d]]);st.s.x=a[0]+DX[nb];st.s.y=a[1]+DY[nb];st.s.d=(nb+2)%4;st.s.dr="1".repeat(st.s.dr.length);E.st=0;rLb();labMove("f");st=labSt(i);if(!document.getElementById("lv0")){R.dbg="nolv0 dep"+st.dep+" labB"+!!labB+" out"+top.out+" hp"+E.hp+" log:"+labLog.slice(0,3).join(" / ");return R;}R.mirror2="t"+tw.t+" at b:"+(st.s.x===tw.b[0]&&st.s.y===tw.b[1])+" on:"+MIR.on+" css:"+document.getElementById("lv0").style.transform;
 // genome terrain + fold keeps order
 me.gc=[.3,.3];let bd=5;top.dep=bd;st=labSt(i);const b2=st.L.all.length-1;front(st,b2);E.army=[[recList(i,E)[0],30,0],[recList(i,E)[1]||recList(i,E)[0],30,0]];S.board="sq";batStart();R.bat=!!labB;if(labB){R.genLog=labB.log.some(l=>/genom/.test(l));const side=()=>labB.u.filter(u=>u.n>0).map(u=>u.side+":"+labB.bd.ord.indexOf(u.x)).join(" ");const before=side();batBtn("f");const after=side();const n=labB.bd.cells.length;R.fold=labB.bt+" | "+before+" | "+after;const s0=labB.u.filter(u=>u.n>0&&u.side===0).map(u=>labB.bd.ord.indexOf(u.x)),s1=labB.u.filter(u=>u.n>0&&u.side===1).map(u=>labB.bd.ord.indexOf(u.x));R.foldSides=Math.max(...s0)<Math.min(...s1);batBtn("r");}
 // sanitiser keeps new fields
 E=S.ex[i];E.ps=[3,2,1];E.lsh=1;E.gl=[1,9];S.law=5;coh(0)[0].v="k";clean();R.keep=[S.ex[i].ps.join(""),S.ex[i].lsh,S.ex[i].gl.join(""),S.law,coh(0)[0].v].join("|");
 return R;});
console.log(JSON.stringify(out2));console.log("errors:",JSON.stringify(errs.slice(0,6)));await b.close();})();
