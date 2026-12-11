const {chromium}=require("playwright");
(async()=>{const b=await chromium.launch();const p=await b.newPage({locale:"ro-RO",viewport:{width:390,height:800}});const errs=[];p.on("pageerror",e=>errs.push(e.message));p.on("dialog",d=>d.accept());
await p.goto("file://"+require("path").resolve(__dirname,"../COMANDOR.html"));await p.waitForTimeout(300);
const vis=()=>p.evaluate(()=>[...document.getElementById("nav").children].filter(x=>x.style.display!=="none").map(x=>x.textContent).join("|"));
const shot=async n=>{await p.waitForTimeout(250);await p.screenshot({path:"/tmp/pr"+n+".png"});};
const R={};R.start=await p.evaluate(()=>S.tab+" st"+S.pr.st)+" nav:"+await vis();await shot(0);
// etapa 1
await p.evaluate(()=>{S.snd=true;for(let k=0;k<10;k++){S.pr.cd={};prThink();}S.snd=false;});await shot(1);R.cell=await p.evaluate(()=>S.pr.cl+" f"+S.pr.f);await p.click("text=Ieși în galerie");R.nav1=await vis();
// etapa 2: bot
R.camp=await p.evaluate(()=>{const P=S.pr;let n=0;const T=()=>{P.cd={};prTick();n++;};
 while(P.st<2&&n<4000){if(P.cl<6){P.cd={};prThink();}P.cd={};prGather();prNets();for(const k of ["cu","pl","us","at","fo"])prBuild(k);for(let g=0;g<40&&pFree()>0;g++){const k=P.w.pl<P.b.pl*2?"pl":P.b.at&&P.w.ci<3?"ci":P.b.fo&&P.w.to<3?"to":"cu";prWork(k,1);}prCraft("fir");T();}
 return"ticks "+n+" st"+P.st+" pop"+P.pop+" b"+JSON.stringify(P.b)+" r"+JSON.stringify(P.r)+" bind:"+!!(P.f&16);});R.nav2=await vis();await shot(2);
// etapa 3: echipare, apoi drum către fiecare reper
R.path=await p.evaluate(()=>{const P=S.pr;let n=0,trips=0,falls=0;const T=()=>{P.cd={};prTick();n++;};const want=()=>{for(const k of ["bu","su","pt","la"])prCraft(k);for(const k of ["cu","pl","fo"])prBuild(k);for(let g=0;g<40&&pFree()>0;g++)prWork(P.b.fo&&P.w.to<4?"to":P.w.pl<P.b.pl*2?"pl":"cu",1);};
 while(P.st<3&&n<20000&&trips<80){want();if(P.cl<6){P.cd={};prThink();}if(P.r.h<pCap()||!P.it.su||!P.it.pt){P.cd={};prGather();prNets();T();continue;}
  prGo();trips++;const lm=prMap();let tg=lm.findIndex((m,i)=>!P.ld[i]&&m.k!==4);if(tg<0)tg=lm.findIndex(m=>m.k===4);const m=lm[tg];let g=0;
  while(P.x&&g++<200){const x=P.x;if(x.fo){prHit();continue;}if(P.st>=3)break;if(x.pv<=Math.max(Math.abs(x.x-8),Math.abs(x.y-8))+1||(x.x===m.x&&x.y===m.y)){prThread();break;}prStep(Math.sign(m.x-x.x)||0,x.x===m.x?Math.sign(m.y-x.y):0);}
  if(P.x)prThread();if(P.log[0][0]==="fall")falls++;}
 return"ticks "+n+" trips "+trips+" falls "+falls+" st"+P.st+" ld"+Object.keys(P.ld).length+" it"+JSON.stringify(P.it)+" r"+JSON.stringify(P.r);});R.nav3=await vis();
await p.evaluate(()=>{prGo&&0;const P=S.pr;P.r.h=40;prGo();prStep(1,0);prStep(0,1);if(P.x.fo)P.x.fo=null;prBody();});await shot(3);await p.evaluate(()=>{prThread();});
// etapa 4: Clopotul
R.bell=await p.evaluate(()=>{const P=S.pr;let n=0;while((P.hull<5||P.eng<2)&&n<6000){P.cd={};prTick();n++;if(P.cl<5){P.cd={};prThink();}prBell("h");prBell("e");prBuild("fo");{let g=0;while(pFree()>0&&g++<40)prWork(P.b.fo?"to":"cu",1);}prGather();prNets();}return"ticks "+n+" hull"+P.hull+" eng"+P.eng;});await shot(4);
await p.click("text=Urcă în Clopot");await p.waitForTimeout(1500);R.asc=await p.evaluate(()=>!!PASC+" st"+S.pr.st+" hull"+(PASC&&PASC.hull)+" t"+(PASC&&PASC.t.toFixed(1)));await shot(5);R.nav4=await vis();
R.crash=await p.evaluate(async()=>{PASC.hull=0;PASC.db.push({x:PASC.px,y:PASC.py,z:.71,s:.2});await new Promise(r=>setTimeout(r,400));return"asc:"+!!PASC+" hull"+S.pr.hull+" "+S.pr.log[0][0];});
R.win=await p.evaluate(async()=>{prLaunch(false);PASC.t=34.9;PASC.db=[];await new Promise(r=>setTimeout(r,500));return"st"+S.pr.st+" "+S.pr.log[0][0];});await shot(6);R.nav5=await vis();
R.epi=await p.evaluate(()=>/Varkas Fier-Negru/.test(document.getElementById("s-pr").innerText));await p.click("text=Începe seara");R.tab=await p.evaluate(()=>S.tab);
R.reload=await p.evaluate(()=>{save();const raw=localStorage.getItem("comandor");S.pr.st=99;S.pr.log=[["zz",1]];clean();return S.pr.st+" log"+S.pr.log.length+" saved:"+/"pr":/.test(raw);});
R.again=await p.evaluate(()=>{prAgain();const a=S.tab+" st"+S.pr.st;prSkip();return a+" → "+S.tab+" skip"+S.pr.skip;});
R.lang=await p.evaluate(()=>{const o=[];for(const l of ["fr","de","hu"]){S.lang=l;o.push(t("pr")+": "+plTxt(["new",NH[3][0]])+" / "+plTxt(["foe",2]));}S.lang="ro";return o.join(" || ");});
console.log(JSON.stringify(R,null,1));console.log("errors:",JSON.stringify(errs.slice(0,4)));await b.close();})();
