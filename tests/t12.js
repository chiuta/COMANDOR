const {chromium}=require("playwright");
(async()=>{const b=await chromium.launch();const p=await b.newPage({locale:"ro-RO",viewport:{width:1100,height:950}});const errs=[];p.on("pageerror",e=>errs.push(e.message));p.on("dialog",d=>d.accept());
await p.goto("file://"+require("path").resolve(__dirname,"../COMANDOR.html"));await p.evaluate(()=>{if(typeof prSkip==="function")prSkip();});
await p.evaluate(()=>{for(let i=1;i<=9;i++)S.players.push({n:"J"+i,c:"",nh:"",path:"t"});S.dms=[{n:"A",y:5},{n:"B",y:1}];rEv();assign();rndAll();go("lb")});
await p.screenshot({path:"/tmp/x0.png"});
await p.selectOption("#xc","runar");await p.click("text=Pornește >> nth=-1");
// generator sanity over many levels
console.log(await p.evaluate(()=>{let bad=0,mons=0;for(let v=0;v<40;v++)for(let dep=1;dep<=LMAX;dep++){const M=labGen(0,0,v,dep);
  const ok=(c)=>c&&!M.g[c[1]*LW+c[0]];if(dep===1&&(!ok(M.goal)||!ok(M.down)||M.sol.length!==2))bad++;if(dep>1&&(M.all.length<3||!M.all[M.all.length-1].boss||M.chests.length!==3||!M.down))bad++;
  if(M.all.some(d=>M.g[d.y*LW+d.x]||!(mStat(d,dep).hp>0)))bad++;mons+=M.all.length;}labCache={};return "gen bad="+bad+" monsters="+mons}));
// random play at each depth with a boosted explorer to exercise every action
console.log(await p.evaluate(()=>{const E=S.ex[0];const out=[];Math.seedless=1;
 for(let dep=2;dep<=LMAX;dep++){labSt(0).top.dep=dep;E.mhp=400+dep*100;E.hp=E.mhp;E.msp=200;E.sp=200;E.w=5;E.ar=5;E.lvl=10+dep;E.kn=SPL.map((q,k)=>k);E.sul=[0,6,7];E.pot=20;rLb();
  let steps=0,fights=0;for(let n=0;n<900;n++){const j=labFoe(0);if(labSt(0).dep!==dep)break;
   if(j>=0){fights++;const r=Math.random();if(r<.5)labAct("a");else if(r<.6)labAct("t");else if(r<.8)labAct("s",Math.floor(Math.random()*SPL.length));else if(r<.87)labAct("u",E.sul[0]);else if(r<.93)labAct("p");else labAct("f");}
   else{labMove(["f","f","f","l","r","b"][Math.floor(Math.random()*6)]);steps++;}}
  const st=labSt(0);out.push(dep+":"+(st.dep===dep?st.s.m.filter(m=>m[2]>0).length+" alive, chests "+st.s.o:"left to "+st.dep)+", hp "+E.hp+", xp "+E.xp);}
 return out.join(" | ")+" || chiefs "+chiefs()+" guard "+guard()+" F/M/N "+[E.F,E.M,E.N]+" au "+E.au+" kn "+E.kn.length+" sul "+E.sul.length}));
// death, town services, level-up, ladders
console.log(await p.evaluate(()=>{const E=S.ex[0];labSt(0).top.dep=2;rLb();E.hp=1;E.au=77;E.bank=5;labStep(0);if(!labSt(0).s){labSt(0).top.dep=2;rLb();}E.hp=0;
 const st=labSt(0);st.s.m[0][0]=st.s.x+DX[st.s.d];st.s.m[0][1]=st.s.y+DY[st.s.d];st.s.m[0][2]=50;labF.stun=0;E.ar=0;for(let n=0;n<60&&labSt(0).dep>0;n++){E.hp=Math.min(E.hp,1);labAct("p");}
 const died=labSt(0).dep===0&&E.au===0&&E.bank===5;E.au=5000;E.xp=1e5;const l0=E.lvl;labTown(0,"lvl");labTown(0,"han");labTown(0,"tmp");E.w=0;labTown(0,"w");labTown(0,"pot");labTown(0,"dep");labTown(0,"wd");labTown(0,"go");
 const d1=labSt(0).dep;const M=labSt(0).L;labSt(0).s.x=M.down[0];labSt(0).s.y=M.down[1];labLadder(1);const d2=labSt(0).dep;labLadder(-1);const back=labSt(0);
 return JSON.stringify({died,lvlUp:E.lvl===l0+1,w:E.w,d1,d2,backAtDown:back.s.x===back.L.down[0]&&back.s.y===back.L.down[1]})}));
await p.evaluate(()=>{labSt(0).top.dep=3;rLb();const st=labSt(0);st.s.m[0][0]=st.s.x+DX[st.s.d];st.s.m[0][1]=st.s.y+DY[st.s.d];st.s.m[0][2]=mStat(st.L.all[0],3).hp;labDraw()});
await p.screenshot({path:"/tmp/x1.png",fullPage:true});
await p.evaluate(()=>{labSt(0).top.dep=0;rLb()});await p.screenshot({path:"/tmp/x2.png"});
await p.reload();console.log(await p.evaluate(()=>{for(const l of Object.keys(LANGS)){S.lang=l;go("lb");labSt(0).top.dep=2;rLb();labSt(0).top.dep=0;rLb();}S.lang="ro";go("ca");return "reload ok, ex kept: "+!!S.ex[0]+", lab keys "+Object.keys(S.lab).length}));
console.log("errors:",JSON.stringify(errs));await b.close();})();
