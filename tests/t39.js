const {chromium}=require("playwright");
(async()=>{const b=await chromium.launch();const p=await b.newPage({locale:"ro-RO",viewport:{width:390,height:800}});const errs=[];p.on("pageerror",e=>errs.push(e.message));p.on("dialog",d=>d.accept());
await p.goto("file://"+require("path").resolve(__dirname,"../COMANDOR.html"));await p.waitForTimeout(300);
console.log(await p.evaluate(async()=>{const R={},P=()=>S.pr,W=ms=>new Promise(r=>setTimeout(r,ms));
 R.skipHint=/masă de joc/.test(document.getElementById("prb").innerText);
 // limpezimea sălii
 RLB=null;roomLum(60);roomLum(72);R.lum1=P().cl;roomLum(110);R.lum2=P().cl+" f"+P().f+" "+P().log[0][0];
 // moștenire: cod de la o galerie „părinte”
 const mine=P().seed;P().b.cu=5;P().b.pl=7;const code=galCode();P().b.cu=0;P().b.pl=0;document.getElementById("galc").value=code;galIn();R.inh=JSON.stringify(P().inh)+" same:"+(P().inh.s===mine);document.getElementById("galc")&&(document.getElementById("galc").value="GAL1-zz-11-0-q");galIn();R.inhBad=PINM;
 R.costs=PB.cu[1](0).l+"/"+PB.cu[1](6).l+" "+PB.pl[1](0).l;prOut();R.out=P().st+" "+P().log.map(e=>e[0]).slice(0,2).join(",");
 // galeria: registru, specii, înregistrare
 P().r.l=5000;P().r.t=500;P().r.c=500;P().r.h=5000;for(let k=0;k<8;k++)prBuild("cu");for(let k=0;k<6;k++)prBuild("pl");prBuild("us");prBuild("at");prBuild("fo");P().cl=9;for(let k=0;k<200&&P().pop<12;k++)prProd();P().ev=null;
 for(let g=0;g<30&&pFree()>0;g++)prWork(g%2?"pl":"cu",1);P().ev=0;prEv(true);P().ev=3;prEv(false);P().ev=4;P().r.h=5000;prEv(true);
 R.reg=JSON.stringify(P().lg)+" sp"+P().sp.length+" pop"+P().pop+" rec"+P().rec.length+":"+P().rec.slice(-3).join(",");R.mem=memCode()+" "+nm(NH[pMemI()]);prBody();R.memLine=/visat o făptură/.test(document.getElementById("prb").innerText);await W(200);
 // poteca + ruine
 prCraft("fir");prCraft("su");prCraft("pt");P().ld={0:1,3:1,5:1,7:1};P().st=3;P().hull=6;P().eng=3;
 // orb: comutare fără erori
 blindTog();prThink();P().r.h=100;prGo();prStep(1,0);if(P().x&&P().x.fo)P().x.fo=null;if(P().x)prThread();blindTog();R.blind=P().blind;
 // urcare în doi + sală
 PAM="duo";prLaunch(false);const cv=document.getElementById("prcv"),r=cv.getBoundingClientRect();cv.onpointermove({buttons:1,pointerType:"touch",clientX:r.left+r.width*.4,clientY:r.top+10});cv.onpointermove({buttons:1,pointerType:"touch",clientX:r.left+r.width*.9,clientY:r.top+r.height*.75});R.duo=PASC.tx.toFixed(2)+","+PASC.ty.toFixed(2);await W(300);
 PMIC={ms:{getTracks:()=>[]},an:null,buf:null,q:0,lt:0};PAM="hall";const h0=PASC.hull;PASC.t=10;hallStep(0,1);hallStep(0,1.1);for(let k=0;k<40;k++)hallStep(0,1.1+k*.1);R.hall="t"+PASC.t.toFixed(1)+" hull"+(PASC.hull-h0);hallStep(.2,9);R.hallLoud=PMIC.q;PMIC=null;PAM="solo";
 PASC.t=34.95;PASC.db=[];await W(400);R.end="st"+P().st+" vk"+JSON.stringify(S.vk);
 // epilog: cronică, cod, cealaltă parte a firului
 CHRON=true;prBody();const tx=document.getElementById("prb").innerText;R.chron=(tx.match(/Anul \d+:/g)||[]).length+" | "+chron()[0].slice(0,40)+" | "+chron()[29].slice(0,30);R.gal=galCode();
 p2Start();R.order=p2Order();for(let k=0;k<20;k++)p2Do(k<7?3:k<12?2:0);R.p2=JSON.stringify(P().p2)+" end"+p2End(P().p2)+" fray"+S.vk.fray;prBody();R.p2txt=/firul tău e deja ros/.test(document.getElementById("prb").innerText);
 // seara: gardă, lesă, datorii, amintire, ruine
 spStart&&0;go("ev");document.getElementById("spn").value="Alexio";[...document.querySelectorAll("#s-ev button")].find(b=>/Pornește/.test(b.textContent)).click();await W(200);
 const g0=guard();const t0=S.vk.t;S.vk.t=2;const g2=guard();S.vk.t=0;const gm=guard();S.vk.t=t0;R.guard="t"+t0+" base"+g0+" harsh"+g2+" mild"+gm+" leash≤"+vkL();
 go("ca");R.caCard=/Datoriile Comandantului/.test(document.getElementById("s-ca").innerText);S.vk.d={lf:1,b:2,rf:1};S.alert=3;render();document.getElementById("dbt").value="0";debtCall("lf");document.getElementById("dbt").value="0";debtCall("b");document.getElementById("dbt").value="1";const n0=council().n;debtCall("b");document.getElementById("dbt").value="2";debtCall("rf");R.debts=JSON.stringify(S.debt)+" guardΔ"+(guard()-g0)+" voteΔ"+(council().n-n0)+" alert"+S.alert;
 const mc=memCode();document.getElementById("memh").value="0";document.getElementById("memc").value=mc;memIn();R.memIn=S.players[0].mem===NH[pMemI()][0];document.getElementById("memc").value="CEL1-zz-0";memIn();R.memBad=PINM;
 go("lb");const i=labT();exMake(i,S.players[0].n,"runar");let E=S.ex[i];labSt(i).top.dep=2;const st=labSt(i);for(let j=0;j<st.L.all.length&&!R.memFx;j++){if(st.s.m[j][2]>0&&!st.L.all[j].boss){const fx=st.s.m[j][0],fy=st.s.m[j][1];for(const d of [0,1,2,3]){const x=fx-DX[d]*2,y=fy-DY[d]*2;if(st.L.g[y*LW+x]===0&&st.L.g[(fy-DY[d])*LW+fx-DX[d]]===0){st.L.all[j].id=S.players[0].mem;E.hp=1;st.s.x=x;st.s.y=y;st.s.d=d;const da=E.da||0;labMove(1);E=S.ex[i];if(labFoe(i)!==j){labF.j=-1;continue;}R.memFx="hp"+E.hp+"/"+E.mhp+" da+"+((E.da||0)-da)+" used"+S.memu.length;break;}}}}labSt(i).top.dep=1;
 const ru=prRuins();R.ruins=ru.length+" "+JSON.stringify(ru[0]);const top=wSt(i);top.dep=0;top.out=1;top.wx=ru[0].x-1>=0?ru[0].x-1:ru[0].x+1;top.wy=ru[0].y;E=S.ex[i];E.raft=1;const au=E.au;worldGo(ru[0].x-top.wx,0);R.ruinFx="at:"+(top.wx===ru[0].x)+" ruv"+S.ruv.length+" au+"+(S.ex[i].au-au);rLb();
 clean();R.kept="vk"+!!S.vk+" debt"+S.debt.length+" mem"+!!S.players[0].mem+" ruv"+S.ruv.length+" sp"+S.pr.sp.length+" lg.b"+S.pr.lg.b;
 const fc=document.getElementById("fir");R.fir=fc.style.display;firPull(60);
 S.lang="fr";R.fr=L(VKT[2])+" | "+chron()[4]+" | "+L(DBT.b[1]);S.lang="ro";render();return JSON.stringify(R,null,1);}));
await p.evaluate(()=>{go("pr");CHRON=false;S.pr.p2=null;prBody();});await p.waitForTimeout(500);await p.screenshot({path:"/tmp/v1.png"});await p.locator("#prcv").screenshot({path:"/tmp/v2.png"});
await p.evaluate(()=>{go("ca");document.querySelector("#s-ca").lastElementChild.scrollIntoView();});await p.waitForTimeout(200);await p.screenshot({path:"/tmp/v3.png"});
console.log("errors:",JSON.stringify(errs.slice(0,5)));await b.close();})();
