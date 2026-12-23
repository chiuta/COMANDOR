const {chromium}=require("playwright");
(async()=>{const b=await chromium.launch();const p=await b.newPage({locale:"ro-RO",viewport:{width:1100,height:950}});const errs=[];p.on("pageerror",e=>errs.push(e.message));p.on("dialog",d=>d.accept());
await p.goto("file://"+require("path").resolve(__dirname,"../COMANDOR.html"));await p.evaluate(()=>{if(typeof prSkip==="function")prSkip();});
await p.evaluate(()=>{for(let i=1;i<=9;i++)S.players.push({n:"J"+i,c:"",nh:"",path:"t"});S.dms=[{n:"A",y:5},{n:"B",y:1}];rEv();assign();rndAll();go("lb")});
await p.selectOption("#xc","vraci");await p.click("text=Pornește >> nth=-1");
console.log(await p.evaluate(()=>{const T=[0,0,0,0,0,0,0,0];let rngN=0,fly=0;for(const x of NH){const c=cStat(x);T[c.T]++;rngN+=c.rng;fly+=c.fly;}return "tiers "+T.slice(1).join("/")+" ranged "+rngN+" fly "+fly}));
// duel: kill, death
console.log(await p.evaluate(()=>{const E=S.ex[0],o={};labSt(0).top.dep=2;rLb();let st=labSt(0);const put=j=>{st=labSt(0);st.s.m[j][0]=st.s.x+DX[st.s.d];st.s.m[j][1]=st.s.y+DY[st.s.d];};
 put(0);E.w=5;E.lvl=20;E.mhp=E.hp=500;const x0=E.xp;for(let n=0;n<80&&labSt(0).s.m[0][2]>0;n++)labAct("a");o.killed=labSt(0).s.m[0][2]===0&&E.xp>x0;
 // parley success path
 put(1);E.M=20;E.cls="cantaret";for(let n=0;n<60&&labSt(0).s.m[1][2]>0;n++)labAct("t");o.parley=labSt(0).s.m[1][2]===0;o.fr=E.fr.length;
 // death
 E.w=0;E.lvl=1;E.ar=0;E.au=77;E.bank=5;E.pot=0;const jb=labSt(0).s.m.length-1;put(jb);for(let n=0;n<300&&labSt(0).dep>0;n++){E.hp=Math.min(E.hp,2);labAct("a");}
 o.died=labSt(0).dep===0&&E.au===0&&E.bank===5&&E.hp===1;return JSON.stringify(o)}));
// camp: recruit, guild; then battles
console.log(await p.evaluate(()=>{const E=S.ex[0],o={};E.au=100000;E.cls="vraci";const rl=recList(0,E);o.rec=rl.length;rl.forEach(id=>recBuy(0,id,1));o.army=JSON.stringify(E.army);const k0=E.kn.length;guildBuy(0);o.guild=E.kn.length===k0+1;
 const res={win:0,lose:0,rounds:0};
 for(let dep=2;dep<=LMAX;dep++)for(let rep=0;rep<12;rep++){E.army=rl.slice(0,5).map(id=>[id,Math.max(1,Math.round((rep%4)*3*dep*dep/cStat(nhBy(id)).hp))]);E.hp=E.mhp;E.lvl=dep*2;E.sp=E.msp=50;
   labSt(0).top.dep=dep;delete S.lab["0-"+S.act+"-"+dep];labSt(0).top.v=rep;rLb();const st=labSt(0),jb=st.s.m.length-1;st.s.m[jb][0]=st.s.x+DX[st.s.d];st.s.m[jb][1]=st.s.y+DY[st.s.d];
   batStart();if(!labB){res.nostart=(res.nostart||0)+1;continue;}if(rep%3===0)batBtn("s");batBtn("a");if(labB){res.stuck=(res.stuck||0)+1;labB=null;}
   else if(labSt(0).dep===0)res.lose++;else res.win++;}
 o.battles=res;o.chiefs=chiefs();o.guard=guard();return JSON.stringify(o)}));
// manual battle with clicks
await p.evaluate(()=>{const E=S.ex[0];E.army=recList(0,E).slice(0,4).map(id=>[id,30]);labSt(0).top.dep=3;delete S.lab["0-"+S.act+"-3"];labSt(0).top.v=77;rLb();const st=labSt(0),jb=st.s.m.length-1;st.s.m[jb][0]=st.s.x+DX[st.s.d];st.s.m[jb][1]=st.s.y+DY[st.s.d];labDraw()});
await p.screenshot({path:"/tmp/b0.png",fullPage:true});
await p.click("text=Bătălie de armate >> nth=-1");
for(let n=0;n<6;n++){const t=await p.evaluate(()=>{if(!labB)return null;const u=labB.u[labB.cur],e=bAlive(1)[0];return e?[e.x,e.y]:null});if(!t)break;const bb=await p.locator("#bcv").boundingBox();if(!bb)break;await p.mouse.click(bb.x+(t[0]+.5)*bb.width/9,bb.y+(t[1]+.5)*bb.height/7);}
console.log(await p.evaluate(()=>labB?"manual: round "+labB.round+", alive "+bAlive(0).length+" vs "+bAlive(1).length+", log: "+labB.log[0]:"manual: battle over"));
await p.screenshot({path:"/tmp/b1.png",fullPage:true});
await p.evaluate(()=>{if(labB)batBtn("r");labSt(0).top.dep=0;rLb()});await p.screenshot({path:"/tmp/b2.png",fullPage:true});
await p.reload();console.log(await p.evaluate(()=>{for(const l of Object.keys(LANGS)){S.lang=l;for(const k of TABS)go(k);}S.lang="ro";go("lb");return "reload ok army "+JSON.stringify(S.ex[0].army).length}));
console.log("errors:",JSON.stringify(errs));await b.close();})();
