const {chromium}=require("playwright");
(async()=>{const b=await chromium.launch({args:["--use-gl=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist","--autoplay-policy=no-user-gesture-required"]});const p=await b.newPage({locale:"ro-RO",viewport:{width:390,height:800}});const errs=[];p.on("pageerror",e=>errs.push(e.message));p.on("dialog",d=>d.accept());
await p.goto("file://"+require("path").resolve(__dirname,"../COMANDOR.html"));await p.evaluate(()=>{if(typeof prSkip==="function")prSkip();});await p.fill("#spn","Alexio");await p.click("#s-ev >> text=Pornește >> nth=0");
const out=await p.evaluate(async()=>{const R={};S.snd=true;const i=(go("lb"),labT());
 // species for heroes: bat, dog, bee
 const ids=["lilieci","caini","albine"];S.players.forEach((q,k)=>{q.nh=ids[k%3];});
 exMake(i,S.sp.me,"runar");let E=S.ex[i];R.me=S.sp.me;const pm=pOf(E.h);R.umw0=umw(E);
 // consent: level gate
 E.xp=99999;labSt(i).top.dep=0;labTown(i,"lvl");labTown(i,"lvl");const l1=E.lvl;labTown(i,"lvl");R.gate=l1+"->"+E.lvl+" da"+E.da;E.da=2;labTown(i,"lvl");R.gate2=E.lvl+" da"+E.da;
 // every tab renders in all languages
 for(const l of Object.keys(LANGS)){S.lang=l;for(const k of TABS)go(k);}S.lang="ro";
 // act 3: lent leash + agenda + hit
 S.act=2;S.players.forEach(q=>{q.free=true;});go("me");R.act3=/Lesa împrumutată/.test(document.getElementById("s-me").innerText);R.agenda=document.querySelectorAll("#s-me details").length;
 S.tables[0].ll=true;rMe();const d0=S.dmg;document.getElementById("dg0").value=8;hit(0);R.hit=S.dmg-d0;
 // ritual
 S.tour={p:["a","b","c","d"],rounds:[[{a:"a",b:"b",r:"a"},{a:"c",b:"d",r:"d"}],[{a:"a",b:"c",r:"b"},{a:"b",b:"d",r:"a"}]]};const g0=guard();R.rit=ritG();S.tour.rounds=[];R.guardDelta=g0-guard();S.tour.rounds=[[{a:"a",b:"b",r:"a"}]];go("tu");R.tu=/ritual/.test(document.getElementById("s-tu").innerText);
 // charter + seal
 S.tables[0].obj=[true,true,false];go("ca");R.charter=[...document.querySelectorAll("#s-ca ol li")].filter(e=>e.textContent.includes("✅")).length;const s1=sealSeed();S.alert=3;R.sealChanges=s1!==sealSeed();const sc=sealCv(64).getContext("2d").getImageData(32,32,1,1).data;R.sealPix=sc[3];
 const blob=stlBlob("seal-x");R.stl=blob.size;
 roomChord();
 // sound round trip with noise at 44.1k and 48k
 R.snd=[];for(const rate of [44100,48000]){S.tables[1].obj=[true,false,true];S.tables[1].al=3;S.tables[1].dg=1234;const nib=sndNib(1),syn=sndSynth(nib,rate),buf=new Float32Array(rate*3);const off=Math.floor(rate*.7);for(let k=0;k<buf.length;k++)buf[k]=(Math.random()-.5)*.25;for(let k=0;k<syn.length;k++)buf[off+k]+=syn[k]*.5;const d=sndDecode(buf,rate);R.snd.push(d?d.join("")===nib.join(""):false);}
 const noise=new Float32Array(48000*3);for(let k=0;k<noise.length;k++)noise[k]=(Math.random()-.5)*.5;R.sndNoise=sndDecode(noise,48000);
 const t1=S.tables[1];const nb=sndNib(1);t1.obj=[false,false,false];t1.al=0;t1.dg=0;S.dmg=0;S.alert=0;R.apply=sndApply(nb)+":"+t1.obj.join("")+":"+S.alert+":"+S.dmg;
 // genome
 go("nh");R.gen=!!document.getElementById("gmb");const pp=S.players.filter(q=>q.nh)[0];R.g0=gState(pp);genMove(.02,0);genMove(.02,0);R.g1=gState(pp);pp.gc=[1.5,1.5];R.g2=gState(pp);genReset();genHyb("caini");R.hyb=JSON.stringify(pp.gc.map(v=>+v.toFixed(2)));const jd=document.getElementById("gju").getContext("2d").getImageData(75,75,1,1).data;R.jul=jd[3];
 let inside=0;for(const x of NH.slice(0,300))if(inM(...gBase(x[0])))inside++;R.baseInside=inside+"/300";
 // twisted levels + echoes generation stats
 let tw=[0,0,0,0],bad=0;for(let d=2;d<=120;d++){const M=labGen(i,S.act,7,d);if(M.tw){tw[M.tw.t]++;[M.tw.a,M.tw.b].forEach(c=>{if(M.g[c[1]*LW+c[0]])bad++;});if(M.tw.a+""===M.tw.b+"")bad++;}else tw[0]++;}R.tw=tw.join("/")+" bad"+bad;
 return R;});
console.log(JSON.stringify(out));
const out2=await p.evaluate(async()=>{const R={};const i=labT();S.act=0;exMake(i,S.sp.me,"runar");const E=S.ex[i];Object.assign(E,{lvl:20,hp:500,mhp:500,sp:99,msp:99,au:9000,w:5,ar:5,M:14});E.kn=SPL.map((q,k)=>k);const top=labSt(i).top;top.site=0;top.out=0;
 // find a level with a twist
 let dep=2;for(;dep<60;dep++){if(labGen(i,S.act,top.v,dep).tw)break;}top.dep=dep;let st=labSt(i);const tw=st.L.tw;R.twDep=dep+" t"+tw.t;st.s.m.forEach(m=>{m[2]=0;});
 // stand next to gate a and step in
 const a=tw.a,nb=[0,1,2,3].find(d=>!st.L.g[(a[1]+DY[d])*LW+a[0]+DX[d]]);st.s.x=a[0]+DX[nb];st.s.y=a[1]+DY[nb];st.s.d=(nb+2)%4;st.s.dr="1".repeat(st.s.dr.length);rLb();labMove("f");st=labSt(i);R.twMoved=(st.s.x===tw.b[0]&&st.s.y===tw.b[1])+" mir"+MIR.on+" flip:"+document.getElementById("lv0").style.transform;
 // umwelt sonar (hero is bat)
 R.umw=umw(E);R.dark=document.getElementById("lv0").style.filter;labPing();R.lit=document.getElementById("lv0").style.filter===""; R.pingBtn=!!document.querySelector('#s-lb button[onclick="labPing()"]');
 // scent & uv draw without errors
 const pme=pOf(E.h);pme.nh="caini";rLb();R.umw2=umw(E);pme.nh="albine";rLb();R.umw3=umw(E);pme.nh="lilieci";
 // echo boss named after another table's hero
 exMake((i+1)%S.tables.length,"Zamfira","vraci");let ed=5;const Me=labGen(i,S.act,top.v,ed),boss=Me.all[Me.all.length-1];R.echo=boss.echo+" | "+mStat(boss,ed).name;
 // parley mini-games on each channel: put a living foe in front
 top.dep=dep;st=labSt(i);st.s.m.forEach((m,k)=>{m[2]=k===0?50:0;});const f=st.L.all[0];st.s.x=f.x;st.s.y=f.y;const d2=[0,1,2,3].find(d=>!st.L.g[(f.y+DY[d])*LW+f.x+DX[d]]);st.s.x=f.x+DX[d2];st.s.y=f.y+DY[d2];st.s.d=(d2+2)%4;st.s.m[0][0]=f.x;st.s.m[0][1]=f.y;rLb();
 R.talkBtn=!!document.querySelector('#s-lb button[onclick="labTalk()"]');R.mg=[];
 for(let n=0;n<14;n++){E.hp=500;st.s.m[0][2]=50;st.L.all[0].id=NH[n*37%NH.length][0];labFoe(i);labTalk();if(!MG){R.mg.push("noMG");break;}const ch=MG.ch;const M0=E.M;if(ch===3){MG.t0=performance.now();MG.taps=[];mgTap();mgTap();mgTap();mgTap();}else mgEnd(n%3!==2);R.mg.push(ch+(E.M===M0?"":"M"+(E.M-M0)));}st.s.m[0][2]=0;labFoe(i);
 R.da=E.da;R.foeGone=labFoe(i)<0;R.box=!!document.getElementById("mgbox");
 // folding in an army battle
 E.army=[[recList(i,E)[0],20,0]];st=labSt(i);const bi=st.L.all.length-1;st.s.m[bi][2]=40;const f2=st.L.all[bi];const d3=[0,1,2,3].find(d=>!st.L.g[(f2.y+DY[d])*LW+f2.x+DX[d]]);st.s.x=f2.x+DX[d3];st.s.y=f2.y+DY[d3];st.s.d=(d3+2)%4;st.s.m[bi][0]=f2.x;st.s.m[bi][1]=f2.y;labFoe(i);S.board="sq";batStart();R.bat=!!labB+" "+(labB&&labB.bt);R.foldBtn=!!document.querySelector(`#s-lb button[onclick="batBtn('f')"]`);if(!labB){R.fold="nobattle foe"+labFoe(i)+" army"+JSON.stringify(E.army);return R;}const pos0=labB.u.map(u=>u.x).join(",");batBtn("f");R.fold=labB?labB.bt+" cells"+labB.bd.cells.length+" moved"+(pos0!==labB.u.map(u=>u.x).join(",")):"ended";if(labB){batBtn("f");batBtn("a");}R.batEnd=!labB;
 for(let k=0;k<400&&labB;k++)await new Promise(r=>setTimeout(r,20));R.batEnd2=!labB;
 // sanitiser round trip keeps new fields
 E.da=3;E.snap={h:"x",lvl:3,mhp:20,w:1,ar:1};S.players[0].gc=[.1,-.2];S.tables[0].ll=true;clean();R.keep=[S.ex[i].da,S.ex[i].snap.lvl,S.players[0].gc.join(","),S.tables[0].ll].join("|");
 return R;});
console.log(JSON.stringify(out2));console.log("errors:",JSON.stringify(errs.slice(0,6)));await b.close();})();
