const {chromium}=require("playwright");
(async()=>{const b=await chromium.launch();const p=await b.newPage({locale:"ro-RO",viewport:{width:390,height:800}});const errs=[];p.on("pageerror",e=>errs.push(e.message));p.on("dialog",d=>d.accept());
await p.goto("file://"+require("path").resolve(__dirname,"../COMANDOR.html"));await p.waitForTimeout(300);
// un jucător „omenesc”: timp virtual, o apăsare pe secundă, respectă timpii de așteptare
console.log(await p.evaluate(()=>{const R={},P=()=>S.pr;let vt=Date.now();Date.now=()=>vt;let sec=0,falls=0,trips=0,evs=0,left=0;const mark={};
 const press=()=>{const q=P();if(q.ev!=null){evs++;prEv(pCan(PEV[q.ev][0]));return;}
  if(q.x){const x=q.x;if(x.fo){if(x.hp<=4&&x.fo.lm<0)prFlee();else prHit();return;}const lm=prMap();let tg=lm.map((m,i)=>[i,Math.max(Math.abs(m.x-8),Math.abs(m.y-8))]).filter(a=>!q.ld[a[0]]&&(lm[a[0]].k!==4||q.it.la||Object.keys(q.ld).length>=6)).sort((a,b)=>a[1]-b[1])[0];
    if(!tg||x.hp<=5||x.pv<=Math.max(Math.abs(x.x-8),Math.abs(x.y-8))+2){prThread();return;}const m=lm[tg[0]];prStep(Math.sign(m.x-x.x)||0,x.x===m.x?Math.sign(m.y-x.y):0);return;}
  if(q.st===0){if(q.f&4)prOut();else prThink();return;}
  if(q.cl<5&&!cdOn("th")){prThink();return;}
  for(let g=0;g<20&&pFree()>0;g++){const k=q.w.pl<q.b.pl*2&&q.w.pl<=q.w.cu?"pl":q.b.fo&&q.w.to<3?"to":q.b.at&&q.w.ci<2?"ci":"cu";prWork(k,1);}
  if(q.st>=3){const h0=q.hull+q.eng;prBell("h");if(q.hull>=4)prBell("e");if(q.hull+q.eng>h0)return;}
  for(const k of ["fir","su","pt","bu","la"]){const d=PC[k];if(q.b.at&&q.it[k]<d[2]&&(k!=="la"||q.b.fo)&&pCan(d[1])){prCraft(k);return;}}
  for(const k of ["pl","cu","us","at","fo","sc"]){const d=PB[k];if(pbOk(k)&&q.b[k]<d[2]&&pCan(d[1](q.b[k]))&&(k!=="pl"||q.b.pl<=q.b.cu*2)){prBuild(k);return;}}
  if(q.st>=2&&q.it.su&&q.it.pt&&q.r.h>=pCap()+20&&q.st<3){trips++;prGo();return;}
  if(q.st>=3&&q.hull<5&&q.r.h>=pCap()+20&&Math.random()<.2&&Object.keys(q.ld).length<8){trips++;prGo();return;}
  if(q.b.pl&&!cdOn("ne")){prNets();return;}if(!cdOn("ga")){prGather();return;}};
 while(sec<3600&&!(P().st>=3&&P().hull>=5)){sec++;vt+=1000;const pop0=P().pop;prTick();if(P().pop<pop0)left++;press();const e0=P().log[0];if(e0[0]==="fall"&&e0!==mark.e){falls++;}mark.e=e0;
  if(!mark[P().st]){mark[P().st]=sec;}}
 R.minutes=Object.fromEntries(Object.entries(mark).filter(a=>a[0]!=="e").map(([k,v])=>["etapa"+(+k+1),(v/60).toFixed(1)]));R.readyMin=(sec/60).toFixed(1);R.trips=trips;R.falls=falls;R.events=evs;R.left=left;R.state="st"+P().st+" hull"+P().hull+" pop"+P().pop+" b"+JSON.stringify(P().b)+" r"+JSON.stringify(P().r)+" ld"+Object.keys(P().ld).length;
 // schimb și întâmplări, direct
 P().b.sc=1;P().r.h=100;const t0=P().r.t;prTrade(0);R.trade=P().r.t-t0;P().ev=3;P().r.h=50;const a0=P().r.a;prBody();R.evCard=/negustor/.test(document.getElementById("prb").innerText);prEv(true);R.evA=P().r.a-a0;
 P().r.h=0;P().hg=4;const pp=P().pop;prProd();R.hunger=pp-P().pop;S.lang="de";R.de=plTxt(["e2",""])+" | "+L(PEV[2][1]);S.lang="ro";return JSON.stringify(R,null,1);}));
await p.evaluate(()=>{const P=S.pr;P.x=null;P.r.h=60;prGo();prStep(1,0);if(P.x.fo)P.x.fo=null;prStep(1,0);if(P.x.fo)P.x.fo=null;prBody();});await p.waitForTimeout(400);await p.locator("#prcv").screenshot({path:"/tmp/m1.png"});
await p.evaluate(()=>{prThread();S.pr.ev=0;prBody();});await p.waitForTimeout(400);await p.screenshot({path:"/tmp/m2.png"});
console.log("errors:",JSON.stringify(errs.slice(0,4)));await b.close();})();
