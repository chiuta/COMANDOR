const {chromium}=require("playwright");
(async()=>{const b=await chromium.launch({args:["--use-gl=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"]});const p=await b.newPage({locale:"ro-RO",viewport:{width:390,height:800}});const errs=[];p.on("pageerror",e=>errs.push(e.message));p.on("dialog",d=>d.accept());
await p.goto("file://"+require("path").resolve(__dirname,"../COMANDOR.html"));await p.evaluate(()=>{if(typeof prSkip==="function")prSkip();});
await p.fill("#spn","Alexio");await p.click("#s-ev >> text=Pornește >> nth=0");
const out=await p.evaluate(()=>{const R={};const i=(go("lb"),labT());
 // every role, camp screen, workshop
 for(const c of Object.keys(ROLES)){exMake(i,S.sp.me,c);labSt(i).top.dep=0;labSt(i).top.out=0;rLb();const E=S.ex[i];E.au=99999;townX(i,"ct");townX(i,"we");townX(i,"ae");if(ROLES[c][3].length&&c!=="sihastru"){townX(i,"sul",E.kn[0]);townX(i,"wand",E.kn[0]);}townX(i,"raft");R[c]=[E.ct,E.we,E.ae,E.sul.length,E.wand?E.wand[1]:0,E.msp,E.raft,exAC(E),exAtk(E)].join("/");}
 // world
 exMake(i,S.sp.me,"cartograf");const E=S.ex[i];E.au=5000;townX(i,"raft");worldDo("out");const W=world();R.world={camp:W.camp,sites:W.sites.length,land:[...W.t].filter(v=>v).length,cv:!!document.getElementById("wcv")};
 let moved=0;for(let n=0;n<60;n++){const d=[[1,0],[0,1],[-1,0],[0,-1]][n%4===0?0:Math.floor(Math.random()*4)];const t=labSt(i).top,x=t.wx,y=t.wy;worldGo(d[0],d[1]);if(t.wx!==x||t.wy!==y)moved++;}R.moved=moved;
 // each site: enter, walk levels with BFS, ladders
 R.sites=[];for(let s=0;s<5;s++){const top=labSt(i).top;top.dep=0;top.out=1;top.wx=W.sites[s][0];top.wy=W.sites[s][1];worldDo("site");const st=labSt(i);R.sites.push([top.site,st.dep,st.L.all.length,st.L.chests.length,st.L.dark?1:0,st.L.core?1:0,st.L.chute?1:0,st.L.hatch?1:0].join(","));
   labLadder(-1);if(!(top.dep===0&&top.out===1))R.sites.push("EXIT FAIL");}
 // deep generation sanity: every depth 2..120 at site 0 and 5: chute/hatch on dead ends, boss reachable, down exists
 let gen=0,ch=0,ha=0,echo=0,maxAll=0,bad=0;for(const v of [0,5000])for(let d=2;d<=120;d++){const M=labGen(i,S.act,v,d);gen++;if(M.chute)ch++;if(M.hatch)ha++;const boss=M.all[M.all.length-1];if(boss.echo)echo++;maxAll=Math.max(maxAll,M.all.length);if(d<120&&!M.down)bad++;if(!boss.boss)bad++;
   const cells=new Set();[M.chute,M.hatch,M.down].filter(Boolean).forEach(c=>{if(M.g[c[1]*LW+c[0]])bad++;});if(M.chute&&M.hatch&&M.chute+""===M.hatch+"")bad++;
   // path to boss must not need the chute cell
   const blk=M.chute?M.chute+"":"",seen=new Set(["1,1"]),q=[[1,1]];for(let h=0;h<q.length;h++){const[x,y]=q[h];for(let k=0;k<4;k++){const nx=x+DX[k],ny=y+DY[k],key=nx+","+ny;if(M.g[ny*LW+nx]||seen.has(key)||key===blk)continue;seen.add(key);q.push([nx,ny]);}}if(!seen.has(boss.x+","+boss.y))bad++;}
 R.gen={gen,ch,ha,echo,maxAll,bad};
 R.stats=[2,9,10,30,60,120].map(d=>{const M=labGen(i,S.act,0,d),st=mStat(M.all[0],d),bs=mStat(M.all[M.all.length-1],d);return d+":"+st.hp+"/"+st.ac+"/+"+st.atk+" boss "+bs.hp+" xp"+bs.xp;});
 return R;});
console.log(JSON.stringify(out,null,1));
// play: deep run with a strong hero, exercising chute, hatch, spell 12, wand, echo, ailments, poison tick, fall with writ
const out2=await p.evaluate(()=>{const R={};const i=labT();exMake(i,S.sp.me,"runar");const E=S.ex[i];Object.assign(E,{lvl:30,hp:900,mhp:900,sp:200,msp:200,au:10000,w:5,ar:5,F:20,M:20,N:20,dk:5});E.kn=SPL.map((q,k)=>k);const top=labSt(i).top;top.site=0;top.out=0;top.dep=1;rLb();
 const path=(M,s,tx,ty,avoid)=>{const prev=new Map([[s.x+","+s.y,null]]),q=[[s.x,s.y]];for(let h=0;h<q.length;h++){const[x,y]=q[h];if(x===tx&&y===ty)break;for(let k=0;k<4;k++){const nx=x+DX[k],ny=y+DY[k],key=nx+","+ny;if(M.g[ny*LW+nx]===1||prev.has(key)||(avoid&&avoid(nx,ny)&&!(nx===tx&&ny===ty)))continue;prev.set(key,x+","+y);q.push([nx,ny]);}}if(!prev.has(tx+","+ty))return null;const out=[];for(let k=tx+","+ty;k;k=prev.get(k))out.unshift(k.split(",").map(Number));return out.slice(1);};
 const face=(s,nx,ny)=>{const d=[0,1,2,3].find(k=>s.x+DX[k]===nx&&s.y+DY[k]===ny);while(s.d!==d)labMove("r");};
 let fights=0,drops=0,ech=0,guard=0;R.log=[];
 // spell 12 from depth 1
 labAct("s",12);R.afterCave=labSt(i).dep;
 while(labSt(i).dep>=1&&labSt(i).dep<40&&guard++<6000){let st=labSt(i);st.s.dr="1".repeat(st.s.dr.length);st.s.ky=st.s.dr;st=labSt(i);const{s,L:M,dep}=st;E.hp=Math.max(E.hp,600);E.sp=200;
   if(labFoe(i)>=0){fights++;if(st.L.all[labFoe(i)].org){labAct("t");continue;}if(E.wand&&fights%3===0)labAct("w");else labAct(fights%2?"a":"s",9);continue;}
   if(M.hatch&&s.x===M.hatch[0]&&s.y===M.hatch[1]&&E.dk>0){labHatch();drops++;continue;}
   const tgt=(M.hatch&&E.dk>0&&dep%2===0)?M.hatch:M.down;if(!tgt){R.log.push("no down at "+dep);break;}
   if(s.x===tgt[0]&&s.y===tgt[1]){labLadder(1);continue;}
   let pth=path(M,s,tgt[0],tgt[1],(x,y)=>M.tele.some(c=>c[0]===x&&c[1]===y)||(M.chute&&M.chute[0]===x&&M.chute[1]===y))||path(M,s,tgt[0],tgt[1]);if(!pth){R.log.push("no path at "+dep);break;}const[nx,ny]=pth[0];face(s,nx,ny);const k0=s.x+","+s.y+","+dep;labMove("f");const s2=labSt(i);if(s2.dep===dep&&s2.s.x+","+s2.s.y+","+dep===k0&&labFoe(i)<0){// blocked by barrel/core/door: shoot or wait
     E.am=20;labShoot();if(labSt(i).dep===dep&&labSt(i).s.x+","+labSt(i).s.y+","+dep===k0&&labFoe(i)<0){labMove("f");}}
   if(!E.wand&&dep>4){labSt(i);E.wand=[0,8];}}
 R.depth=labSt(i).dep;R.guard=guard;if(labSt(i).L){const st=labSt(i),s=st.s,M=st.L;const pth=path(M,s,M.down[0],M.down[1]);const nx=pth&&pth[0];R.stuck={pos:[s.x,s.y,s.d],down:M.down,next:nx,g:nx?M.g[nx[1]*LW+nx[0]]:null,ents:labEnts(i,M,s,st.dep).filter(e=>nx&&e.x===nx[0]&&e.y===nx[1]).map(e=>e.icon+(e.block?"B":"")),foe:labFoe(i),hatch:M.hatch,dk:E.dk,log:labLog.slice(0,3)};}R.fights=fights;R.drops=drops;R.eg=E.eg.length;R.ba=E.ba;R.ga=E.ga;R.raw=E.raw.join(",");R.dk=E.dk;R.po=E.po;R.di=E.di;R.lvlxp=E.xp;R.chf=S.tables[i].chf;
 // fall with writ then without
 E.ct=1;E.au=777;E.hp=0;labFell(E);R.writ=[E.ct,E.au,E.hp].join("/");labFell(E);R.nowrit=[E.ct,E.au,E.hp].join("/");
 // exchange
 E.raw=[3,2,1,1,1];labSt(i).top.dep=0;townX(i,"xch");R.xch=E.au;
 // sanitiser round trip
 labSt(i).top.dep=57;labSt(i).top.site=3;labSt(i);const before=JSON.stringify(S.ex[i]);clean();R.clean=JSON.stringify(S.ex[i])===before;if(!R.clean){const a=JSON.parse(before),b2=S.ex[i];R.diff=Object.keys(a).concat(Object.keys(b2)).filter(k=>JSON.stringify(a[k])!==JSON.stringify(b2[k]));}R.topAfter=JSON.stringify(S.lab[i+"-"+S.act]).slice(0,60);R.keys=Object.keys(S.lab).length;
 // code size
 R.sync=enc({k:"full",S}).length;
 labSt(i).top.site=0;labSt(i).top.dep=3;S.bigmap=true;S.card=true;rLb();labCard(1);R.big=!!document.getElementById("lmapB");S.solo=true;rLb();S.solo=false;S.bigmap=false;S.card=false;
 return R;});
console.log(JSON.stringify(out2,null,1));console.log("errors:",JSON.stringify(errs.slice(0,6)));await b.close();})();
