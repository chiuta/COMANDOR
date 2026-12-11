const {chromium}=require("playwright");
(async()=>{const b=await chromium.launch({args:["--use-gl=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist","--autoplay-policy=no-user-gesture-required"]});const p=await b.newPage({locale:"ro-RO",viewport:{width:1000,height:950}});const errs=[];p.on("pageerror",e=>errs.push(e.message));p.on("console",m=>{if(m.type()==="error")errs.push(m.text())});p.on("dialog",d=>d.accept());
await p.goto("file://"+require("path").resolve(__dirname,"../COMANDOR.html"));await p.evaluate(()=>{if(typeof prSkip==="function")prSkip();});
await p.fill("#spn","Alexio");await p.fill("#spc","14");await p.selectOption("#spd","1");await p.click("#s-ev >> text=Pornește >> nth=0");
const me=await p.evaluate(()=>S.my-1);
// generation: every lock solvable
console.log(await p.evaluate(()=>{let bad=0,doors=0,real=0,sec=0,lv=0;const reach=(M,blk)=>{const seen=new Set(["1,1"]),q=[[1,1]];for(let h=0;h<q.length;h++){const[x,y]=q[h];for(let d=0;d<4;d++){const nx=x+DX[d],ny=y+DY[d],k=nx+","+ny;if(M.g[ny*LW+nx]||seen.has(k)||blk.has(k))continue;seen.add(k);q.push([nx,ny]);}}return seen;};
 for(let v=0;v<60;v++)for(let dep=2;dep<=LMAX;dep++){const M=labGen(0,0,v,dep);lv++;const far=M.all[M.all.length-1],dk=M.doors.map(d=>d.x+","+d.y);doors+=M.doors.length;sec+=M.secrets.length;
   M.doors.forEach((d,n)=>{const kk=M.keys[n],r=reach(M,new Set([dk[n]]));if(!r.has(kk.x+","+kk.y))bad++;if(!r.has(far.x+","+far.y))real++;});
   // sequential solve
   let have=new Set(),open=new Set(),prog=true;while(prog){prog=false;const r=reach(M,new Set(dk.filter((k,n)=>!open.has(n))));M.keys.forEach((k,n)=>{if(!have.has(n)&&r.has(k.x+","+k.y)){have.add(n);prog=true;}});M.doors.forEach((d,n)=>{if(!open.has(n)&&have.has(n)){open.add(n);prog=true;}});}
   if(open.size!==M.doors.length)bad++;const ents=[M.tele,M.embers,M.barrels].flat();if(ents.some(c=>M.g[c[1]*LW+c[0]]))bad++;if((dep===4||dep===8)!==!!M.core)bad++;if(M.secrets.some(q=>!M.g[q.y*LW+q.x]))bad++;}
 labCache={};return "levels "+lv+" bad "+bad+" doors "+doors+" (true locks "+real+") secrets "+sec}));
// interactions on a level
await p.evaluate(()=>{go("lb")});await p.selectOption("#xc","straj");await p.click("#s-lb >> text=Pornește >> nth=-1");
console.log(await p.evaluate(()=>{const i=labT(),E=S.ex[i],o={};E.hp=E.mhp=500;labSt(i).top.dep=4;rLb();let st=labSt(i),s=st.s,M=st.L;s.m.forEach(m=>{m[0]=1;m[1]=1;m[2]=0;});
 const face=(tx,ty)=>{for(let d=0;d<4;d++){const x=tx-DX[d],y=ty-DY[d];if(!labSt(i).L.g[y*LW+x]){s.x=x;s.y=y;s.d=d;return true;}}return false;};
 if(M.doors.length){const d=M.doors[0];face(d.x,d.y);labMove("f");o.locked=labSt(i).L.g[d.y*LW+d.x]===2;const k=M.keys[0];s.x=k.x;s.y=k.y;labStep(i);o.key=s.ky[0]==="1";face(d.x,d.y);labMove("f");o.opened=s.dr[0]==="1"&&s.x===d.x&&s.y===d.y;}
 if(M.secrets.length){const q=M.secrets[0];const a0=E.au;face(q.x,q.y);labMove("f");o.secret=s.sc[0]==="1"&&E.au>a0&&labSt(i).L.g[q.y*LW+q.x]===0;}
 if(M.tele.length){s.x=M.tele[0][0];s.y=M.tele[0][1];labStep(i);o.tele=s.x===M.tele[1][0]&&s.y===M.tele[1][1];}
 if(M.embers.length){const h0=E.hp;s.x=M.embers[0][0];s.y=M.embers[0][1];labStep(i);o.ember=E.hp<h0;E.art=[1,1,1];labArt(0);const h1=E.hp;labStep(i);o.wings=E.hp===h1;}
 if(M.barrels.length){const c=M.barrels[0];let ok=false;for(let d=0;d<4&&!ok;d++){const x=c[0]-DX[d]*2,y=c[1]-DY[d]*2,mx=c[0]-DX[d],my=c[1]-DY[d];if(x>0&&y>0&&x<LW&&y<LH&&!labSt(i).L.g[y*LW+x]&&!labSt(i).L.g[my*LW+mx]){s.x=x;s.y=y;s.d=d;ok=true;}}E.am=5;if(ok){labShoot();o.barrel=s.bl[0]==="1"&&E.am===4;}else o.barrel="no line";}
 if(M.core){E.w=5;face(M.core[0],M.core[1]);for(let n=0;n<60&&s.rx>0;n++)labMove("f");o.core=s.rx===0&&s.cd>0;o.cd=s.cd;const c0=S.tables[i].chf||0;s.x=1;s.y=1;labLadder(-1);o.escaped=(S.tables[i].chf||0)===c0+1&&labSt(i).dep===3;}
 labSt(i).top.dep=3;rLb();o.dark=labDark();labArt(2);o.lit=labDark()===0;return JSON.stringify(o)}));
await p.waitForTimeout(300);await p.evaluate(()=>{const i=labT();labSt(i).top.dep=6;rLb();const st=labSt(i),d=st.L.doors[0];if(d){for(let k=0;k<4;k++){const x=d.x-DX[k]*2,y=d.y-DY[k]*2,mx=d.x-DX[k],my=d.y-DY[k];if(x>0&&y>0&&x<LW&&y<LH&&!st.L.g[y*LW+x]&&!st.L.g[my*LW+mx]){st.s.x=x;st.s.y=y;st.s.d=k;break;}}}labDraw()});
await p.waitForTimeout(500);await p.locator("#lgl").screenshot({path:"/tmp/g_dark_door.png"});
await p.evaluate(()=>{labArt(2)});await p.waitForTimeout(400);await p.locator("#lgl").screenshot({path:"/tmp/g_lit_door.png"});
// AI tables walk
console.log(await p.evaluate(()=>{S.act=0;aiAct();return S.sp.log.slice(0,3).join(" || ")+" || ai explorers "+Object.keys(S.ex).length}));
// Varkas battle + save/restore
console.log(await p.evaluate(()=>{const i=labT(),E=S.ex[i];S.act=2;S.lab[i+"-2"]={v:0,dep:1};rLb();const st=labSt(i);st.s.x=st.L.goal[0];st.s.y=st.L.goal[1];E.army=recList(i,E).slice(0,4).map(id=>[id,Math.ceil(400/cStat(nhBy(id)).hp)]);labDraw();
 const btn=/Bătălia finală/.test(document.getElementById("lpan").innerHTML);batVarkas();const o={btn,started:!!labB,units:labB&&labB.u.length,allies:labB&&labB.u.filter(u=>u.ally).length,obst:labB&&labB.ob.size,saved:!!localStorage.getItem("comandor-bat")};return JSON.stringify(o)}));
await p.waitForTimeout(300);await p.screenshot({path:"/tmp/g_varkas.png",fullPage:true});
await p.reload();await p.waitForTimeout(200);
console.log(await p.evaluate(()=>{go("lb");const o={restored:!!labB&&labB.v};const d0=S.dmg;if(labB){batBtn("a");}o.over=!labB;o.dmg=S.dmg-d0;o.vb=S.tables[labT()].vb;o.army=JSON.stringify(S.ex[labT()].army).length;o.savedCleared=!localStorage.getItem("comandor-bat");return JSON.stringify(o)}));
// campaign editor, fog, sound, print cards
console.log(await p.evaluate(()=>{const o={};go("ca");document.getElementById("ca0n").value="Noaptea <b>lungă</b>";document.getElementById("ca0m").value="30";document.getElementById("cm0_1").value="Treceți podul";custSave();o.act=ACTS[0].n[0];o.min=ACTS[0].m;o.mis=MIS[0].o[0][0];S.act=0;rCa();o.shown=document.getElementById("s-ca").innerHTML.includes("Noaptea &lt;b&gt;lungă");custSave(1);o.reset=ACTS[0].m===45;
 heroes();go("fi");S.fog=true;draw();S.fog=false;go("tu");document.querySelectorAll("#deck canvas").forEach(c=>{if(c.width<360)cardDraw(c,3)});o.cardW=document.querySelector("#deck canvas").width;sndToggle();sfx("win");sfx("hit");go("lb");o.amb=!!amb;sndToggle();o.ambOff=!amb;return JSON.stringify(o)}));
await p.evaluate(()=>{go("fi");S.fog=true;draw()});await p.locator("#map").screenshot({path:"/tmp/g_fog.png"});
console.log("errors:",JSON.stringify(errs.slice(0,6)));await b.close();})();
