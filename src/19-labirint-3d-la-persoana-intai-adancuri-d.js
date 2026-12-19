/* ---------- labirint 3D la persoana întâi + adâncuri de tip roguelike (clean-room: generator, randare, reguli, nume și cifre proprii) ---------- */
const LW=17,LH=13,LD=6,LMAX=9,DMAX=120,WW=21,WH=15,DX=[0,1,0,-1],DY=[-1,0,1,0];
let labCache={},labLog=[],labF={j:-1,ward:0,stun:0,touched:false};
const ROLES={ // șapte roluri proprii: [nume, PV/nivel, atac, școli de vrăji, har]
straj:[["Străjer","Warden"],10,2,[],["+1 CA.","+1 AC."]],
iscoada:[["Iscoadă","Pathfinder"],7,1,[],["Nu calcă în capcane și fuge mereu cu succes.","Never springs traps and always flees successfully."]],
vraci:[["Vraci","Mender"],7,0,[1,2],["Recuperează 1 PV la fiecare 5 pași.","Regains 1 HP every 5 steps."]],
runar:[["Runar","Runewright"],5,0,[0,3],["+2 la puterea vrăjilor.","+2 to spell power."]],
cantaret:[["Cântăreț de roi","Swarm-singer"],6,0,[2,3],["+3 la tratative.","+3 to parley."]],
faurar:[["Făurar","Tinker"],8,1,[0],["Lăzile dau de două ori mai mult.","Chests give twice as much."]],
pribeag:[["Pribeag","Wayfarer"],8,1,[1],["+1 la atac la fiecare 3 niveluri.","+1 to attack every 3 levels."]]};
const SCH=[["Semn","Sign"],["Trup","Body"],["Roi","Swarm"],["Adânc","Deep"]],WEAK=[["arme","weapons"],["vrăji de Semn","Sign spells"],["vrăji de Trup","Body spells"],["vrăji de Roi","Swarm spells"],["vrăji de Adânc","Deep spells"]];
const SPL=[ // [nume, școală, cost, doar în luptă, descriere]
[["Rună rece","Cold rune"],0,2,1,["2k6 + Minte daune.","2d6 + Mind damage."]],[["Semn de trecere","Sign of passage"],0,3,0,["Dezvăluie harta nivelului.","Reveals the level map."]],[["Pecete","Seal"],0,3,1,["Ținta pierde două atacuri.","The target loses two attacks."]],
[["Coase rana","Stitch wound"],1,2,0,["Vindecă 2k8 + Minte.","Heals 2d8 + Mind."]],[["Piele de scoarță","Bark skin"],1,2,1,["+3 CA în această luptă.","+3 AC in this fight."]],[["Al doilea suflu","Second wind"],1,6,0,["Vindecare completă.","Full heal."]],
[["Chemarea roiului","Call of the swarm"],2,3,1,["3k4 + Minte daune, nu ratează.","3d4 + Mind damage, never misses."]],[["Feromon de pace","Peace pheromone"],2,4,1,["Împacă orice post-X care nu e căpetenie.","Pacifies any post-X that is not a chief."]],[["Pas de stol","Flock step"],2,3,0,["Te duce la scara de urcare.","Takes you to the up ladder."]],
[["Privirea Oglinzii","Gaze of the Mirror"],3,4,1,["Ia jumătate din viața țintei (un sfert la căpetenii).","Takes half the target's life (a quarter from chiefs)."]],[["Foamea","The Hunger"],3,3,1,["1k8 + Minte daune și te vindecă la fel.","1d8 + Mind damage and heals you the same."]],[["Tăcerea","The Silence"],3,2,1,["Ținta te uită: lupta se încheie.","The target forgets you: the fight ends."]]];
const dd=n=>1+Math.floor(Math.random()*n),mod=v=>Math.floor((v-10)/2),need=l=>30*l*l;
const coins=a=>`${Math.floor(a/100)} 💎 · ${Math.floor(a%100/10)} 🔖 · ${a%10} 🫘`;
function labGen(i,a,v,dep){const key=[S.mseed||1,i,a,v,dep].join("-");if(labCache[key])return labCache[key];
  const r=rng(hash("lab"+key)),g=new Uint8Array(LW*LH).fill(1),id=(x,y)=>y*LW+x,st=[[1,1]];g[id(1,1)]=0;
  while(st.length){const[x,y]=st[st.length-1],ds=[[2,0],[-2,0],[0,2],[0,-2]].filter(([dx,dy])=>{const nx=x+dx,ny=y+dy;return nx>0&&ny>0&&nx<LW-1&&ny<LH-1&&g[id(nx,ny)];});
    if(!ds.length){st.pop();continue;}const[dx,dy]=ds[Math.floor(r()*ds.length)];g[id(x+dx/2,y+dy/2)]=0;g[id(x+dx,y+dy)]=0;st.push([x+dx,y+dy]);}
  for(let k=0;k<14;k++){const x=1+Math.floor(r()*(LW-2)),y=1+Math.floor(r()*(LH-2));if(g[id(x,y)]&&x%2!==y%2)g[id(x,y)]=0;}
  const dist=new Int16Array(LW*LH).fill(-1),q=[[1,1]];dist[id(1,1)]=0;
  for(let h=0;h<q.length;h++){const[x,y]=q[h];for(let d=0;d<4;d++){const nx=x+DX[d],ny=y+DY[d];if(!g[id(nx,ny)]&&dist[id(nx,ny)]<0){dist[id(nx,ny)]=dist[id(x,y)]+1;q.push([nx,ny]);}}}
  const far=q.reduce((b,c)=>dist[id(c[0],c[1])]>dist[id(b[0],b[1])]?c:b,[1,1]);
  const cand=q.filter(([x,y])=>x%2&&y%2&&dist[id(x,y)]>=4&&!(x===far[0]&&y===far[1])),take=()=>cand.length?cand.splice(Math.floor(r()*cand.length),1)[0]:null;
  const L={g,goal:null,down:null,sol:[],chests:[],traps:[],all:[]};
  if(dep===1){L.goal=far;cand.sort((p,q2)=>dist[id(q2[0],q2[1])]-dist[id(p[0],p[1])]);const k=cand.findIndex(c=>Math.abs(c[0]-far[0])+Math.abs(c[1]-far[1])>=4);L.down=cand.splice(Math.max(0,k),1)[0]||null;
    for(let n=0;n<2;n++){const c=take();if(c)L.sol.push(c);}}
  else{if(dep<LMAX)L.down=far;for(let n=0;n<3;n++){const c=take();if(c)L.chests.push(c);}for(let n=0;n<3;n++){const c=take();if(c)L.traps.push(c);}
    const nm2=2+Math.ceil(dep/2);for(let n=0;n<nm2;n++){const c=take();if(c)L.all.push({x:c[0],y:c[1],id:NH[Math.floor(r()*NH.length)][0],touch:r()<.3});}
    L.all.push({x:far[0],y:far[1],id:dep===LMAX?"om":NH[Math.floor(r()*NH.length)][0],touch:true,boss:true,king:dep===LMAX});}
  const tex=document.createElement("canvas");tex.width=tex.height=64;julia(tex,hash("tex"+key),[20,35,200,270,120,0,300,160,60][(i+a*2+dep*3)%9]);
  const tg=tex.getContext("2d");tg.fillStyle="rgba(20,14,8,.35)";tg.fillRect(0,0,64,64);tg.strokeStyle="rgba(0,0,0,.6)";tg.lineWidth=2;tg.strokeRect(1,1,62,62);L.tex=tex;
  return labCache[key]=L;}
function mStat(def,dep){const x=nhBy(def.id)||OM,r=x[5],d=x[6],c=x[7],m=x[8]==null?31:x[8];let weak=[0,1,2,3,4].find(k=>!(m>>k&1));if(weak==null)weak=hash(def.id)%5;
  const hp=Math.round((6+r*18+d*6)*(.6+dep*.45)*(def.boss?2.5:1)*(def.king?1.6:1)*spK());
  return{x,hp,ac:10+Math.round(d*3)+Math.floor(dep/2),atk:2+dep,die:4+2*Math.floor(r*3.99),db:Math.floor(dep/2)+(def.boss?2:0),weak,dc:8+dep+Math.round((1-c)*6)+(def.boss?3:0),xp:Math.round(8*dep+hp/2)*(def.boss?3:1),gift:c>=.5,
   name:def.king?L(["Postomul din Adânc","The Posthuman of the Deep"]):(def.boss?L(["Căpetenia","Chief"])+" ":"")+"post-"+nm(x)};}
const labT=()=>S.tables.length?Math.min(S.tables.length-1,Math.max(0,S.labT==null?(S.my>0?S.my-1:0):S.labT)):-1;
function labSt(i){S.lab=S.lab||{};const kt=i+"-"+S.act;let top=S.lab[kt];if(!top)top=S.lab[kt]={v:0,dep:1};const dep=top.dep;if(dep<1)return{top,dep,s:null,L:null};
  const k=kt+"-"+(dep+(top.site||0)*1000),M=labGen(i,S.act,top.v+(top.site||0)*1000,dep);let s=S.lab[k];if(!s)s=S.lab[k]={x:1,y:1,d:1,seen:"",m:[],o:""};
  if(M.g[s.y*LW+s.x]){s.x=1;s.y=1;s.d=1;}if(s.seen.length!==LW*LH)s.seen="0".repeat(LW*LH);
  if(s.m.length!==M.all.length)s.m=M.all.map(d=>[d.x,d.y,mStat(d,dep).hp]);if(s.o.length!==M.chests.length)s.o="0".repeat(M.chests.length);return{top,dep,s,L:M};}
function labEnts(i,M,s,dep){const e=[{x:1,y:1,icon:"🪜"}];
  if(dep===1){coh(i).forEach((c,k)=>{if(!c.st&&M.sol[k])e.push({x:M.sol[k][0],y:M.sol[k][1],k,icon:nhBy(c.id)[1],block:true,pid:c.id,pst:1});});
    e.push({x:M.goal[0],y:M.goal[1],goal:true,icon:S.act===2?"👑":S.tables[i].obj[S.act]?"✅":"🎯"});}
  if(M.down)e.push({x:M.down[0],y:M.down[1],icon:"🕳️"});
  M.chests.forEach((c,k)=>{if(s.o[k]==="0")e.push({x:c[0],y:c[1],icon:"📦"});});
  s.m.forEach((m,j)=>{if(m[2]>0)e.push({x:m[0],y:m[1],j,icon:(M.all[j].boss?"👑":"")+(nhBy(M.all[j].id)||OM)[1],block:true,mon:true,pid:M.all[j].id,pst:2});});return e;}
function labView(cv,i,dir){const{s,L:M,dep}=labSt(i),g=cv.getContext("2d"),W=cv.width,H=cv.height,cx=W/2,cy=H/2,fx=DX[dir],fy=DY[dir],lx=DX[(dir+3)%4],ly=DY[(dir+3)%4];
  const wall=(x,y)=>x<0||y<0||x>=LW||y>=LH||M.g[y*LW+x]>0,DK=labDark(),sx=z=>W/4/z,sy=z=>H/4/z,seen=s.seen.split(""),mark=(x,y)=>{if(x>=0&&y>=0&&x<LW&&y<LH)seen[y*LW+x]="1";},ents=labEnts(i,M,s,dep);
  let gr=g.createLinearGradient(0,0,0,cy);gr.addColorStop(0,"#1c1612");gr.addColorStop(1,"#050403");g.fillStyle=gr;g.fillRect(0,0,W,cy);
  gr=g.createLinearGradient(0,cy,0,H);gr.addColorStop(0,"#070605");gr.addColorStop(1,"#3a3026");g.fillStyle=gr;g.fillRect(0,cy,W,cy);
  const shade=(z,x,y,w,h,ex)=>{g.fillStyle="rgba(0,0,0,"+Math.min(DK?.96:.85,z*(DK?.3:.13)+(ex||0))+")";g.fillRect(x,y,w,h);};
  const face=(z,x0,x1)=>{const y=cy-sy(z),h=2*sy(z);g.drawImage(M.tex,x0,y,x1-x0,h);shade(z,x0,y,x1-x0,h);g.strokeStyle="rgba(0,0,0,.7)";g.lineWidth=1;g.strokeRect(x0,y,x1-x0,h);};
  const side=(zn,zf,sg)=>{const xa=cx+sg*sx(zn),xb=cx+sg*sx(zf),n=Math.max(3,Math.ceil(Math.abs(xa-xb)/3));
    for(let q=0;q<n;q++){const x0=xa+(xb-xa)*q/n,x1=xa+(xb-xa)*(q+1)/n,xm=(x0+x1)/2,z=W/4/Math.abs(xm-cx),u=Math.max(0,Math.min(.999,(z-zn)/(zf-zn))),l=Math.min(x0,x1),w=Math.abs(x1-x0)+.8;
      g.drawImage(M.tex,Math.floor(u*63),0,1,64,l,cy-sy(z),w,2*sy(z));shade(z,l,cy-sy(z),w,2*sy(z),.18);}
    g.strokeStyle="rgba(0,0,0,.7)";g.beginPath();g.moveTo(xa,cy-sy(zn));g.lineTo(xb,cy-sy(zf));g.lineTo(xb,cy+sy(zf));g.lineTo(xa,cy+sy(zn));g.closePath();g.stroke();};
  let km=LD+1;for(let k=1;k<=LD;k++)if(wall(s.x+fx*k,s.y+fy*k)){km=k;break;}
  for(let k=Math.min(km,LD);k>=0;k--){const x=s.x+fx*k,y=s.y+fy*k,zn=k+.5,zf=k+1.5;mark(x,y);
    if(k===km){face(zn,cx-sx(zn),cx+sx(zn));const gv=x>=0&&y>=0&&x<LW&&y<LH?M.g[y*LW+x]:1;if(gv===2){const dc=KEYC[M.doors.find(q=>q.x===x&&q.y===y).c][2],x0=cx-sx(zn),w0=2*sx(zn),y0=cy-sy(zn),h0=2*sy(zn);g.globalAlpha=.45;g.fillStyle=dc;g.fillRect(x0+w0*.12,y0+h0*.1,w0*.76,h0*.9);g.globalAlpha=1;g.strokeStyle=dc;g.lineWidth=Math.max(1,w0*.03);g.strokeRect(x0+w0*.12,y0+h0*.1,w0*.76,h0*.9);for(let b=1;b<5;b++){g.beginPath();g.moveTo(x0+w0*(.12+.152*b),y0+h0*.1);g.lineTo(x0+w0*(.12+.152*b),y0+h0);g.stroke();}}else if(gv===3){g.fillStyle="rgba(255,230,160,.06)";g.fillRect(cx-sx(zn),cy-sy(zn),2*sx(zn),2*sy(zn));}continue;}
    for(const sg of[-1,1]){const px=x+(sg<0?lx:-lx),py=y+(sg<0?ly:-ly);mark(px,py);
      if(wall(px,py))side(zn,zf,sg);else if(wall(px+fx,py+fy)){const a=cx+sg*sx(zf),b=cx+sg*3*sx(zf);face(zf,Math.min(a,b),Math.max(a,b));}}
    if(k>0){const es=ents.filter(q=>q.x===x&&q.y===y),e=es.find(q=>q.block)||es[es.length-1];if(e){const z=k+.6,sz=Math.max(10,sy(z)*(e.mon?1.5:1.1));g.font=Math.round(sz)+"px serif";g.textAlign="center";g.textBaseline="middle";g.fillStyle="#fff";if(e.pid){const s2=sy(z)*1.5;g.drawImage(portrait(e.pid,e.pst,128),cx-s2/2,cy+sy(z)*.95-s2,s2,s2);}else g.fillText(e.icon,cx,cy+sy(z)*.3);g.textAlign="start";g.textBaseline="alphabetic";}}}
  s.seen=seen.join("");}
function labMap(cv,i){const{s,L:M,dep}=labSt(i),g=cv.getContext("2d"),c=cv.width/LW;g.fillStyle="#0d0b09";g.fillRect(0,0,cv.width,cv.height);
  for(let y=0;y<LH;y++)for(let x=0;x<LW;x++)if(s.seen[y*LW+x]==="1"){const gv=M.g[y*LW+x];g.fillStyle=gv===2?KEYC[M.doors.find(q=>q.x===x&&q.y===y).c][2]:gv?"#8a6a2c":"#3a3026";g.fillRect(x*c,y*c,c,c);}
  g.font=Math.round(c*.85)+"px serif";g.textAlign="center";g.textBaseline="middle";
  labEnts(i,M,s,dep).forEach(e=>{if(s.seen[e.y*LW+e.x]==="1")g.fillText(e.icon.replace("👑",""),e.x*c+c/2,e.y*c+c/2+1);});
  g.save();g.translate(s.x*c+c/2,s.y*c+c/2);g.rotate(s.d*Math.PI/2);g.fillStyle="#ffd84a";g.beginPath();g.moveTo(0,-c*.45);g.lineTo(c*.35,c*.4);g.lineTo(-c*.35,c*.4);g.closePath();g.fill();g.restore();g.textAlign="start";g.textBaseline="alphabetic";}
/* --- exploratorul mesei --- */
const exB=E=>{const p=pOf(E.h);return p&&nhBy(p.nh)?getB(p):null;},exHas=(E,k)=>{const b=exB(E);return!!(b&&b.tr.includes(k));};
const exAC=E=>10+E.ar+(E.cls==="straj"?1:0)+(exHas(E,"piele")?1:0)-(exHas(E,"firav")?1:0)+(labF.ward||0)+(E.ae||0)+(E.ba||0)-(E.di?1:0)+(E.cls==="sihastru"?Math.floor(E.lvl/2):0);
const exAtk=E=>ROLES[E.cls][2]+E.w+Math.floor(E.lvl/2)+mod(E.F)+(exHas(E,"aprig")?1:0)+(E.cls==="pribeag"?Math.floor(E.lvl/3):0)+(E.we||0)+(E.ga||0)-(E.di?2:0)+(E.cls==="sihastru"?Math.floor(E.lvl/2):0);
const exPow=E=>mod(E.M)+(E.cls==="runar"?2:0);
function exNew(i){exMake(i,$("xh").value,ROLES[$("xc").value]?$("xc").value:"straj");labLog=[];save();rLb();}
function lg(a){labLog.unshift(L(a));labLog=labLog.slice(0,5);}
function labFoe(i){const{s,dep}=labSt(i);if(!s||dep<2)return-1;const adj=d=>s.m.findIndex(m=>m[2]>0&&m[0]===s.x+DX[d]&&m[1]===s.y+DY[d]);
  let j=adj(s.d);if(j<0)for(let d=0;d<4&&j<0;d++){j=adj(d);if(j>=0)s.d=d;}if(j!==labF.j)labF={j,ward:0,stun:0,touched:false};return j;}
function labWin(i,j,peace){sfx("win");const{s,L:M,dep}=labSt(i),E=S.ex[i],def=M.all[j],st=mStat(def,dep);s.m[j][2]=0;const au=dd(8)*dep*(def.boss?5:1),xp=peace?Math.ceil(st.xp/2):st.xp;E.xp+=xp;if(!peace)E.au+=au;
  if(peace){lg([st.name+" te lasă să treci. +"+xp+" XP.",st.name+" lets you pass. +"+xp+" XP."]);if(!def.boss&&def.id!=="om"){E.fr=E.fr||[];if(!E.fr.includes(def.id)&&E.fr.length<12)E.fr.push(def.id);if(Math.random()<.4&&armyAdd(E,def.id,Math.max(1,cStat(st.x).grow>>1)))lg(["Câțiva post-"+nm(st.x)+" ți se alătură.","A few post-"+nm(st.x)+" join you."]);}if(def.touch&&st.gift){const k=["F","M","N"][dd(3)-1];E[k]=Math.min(20,E[k]+1);lg(["Darul post-X: +1 "+k+".","The post-X gift: +1 "+k+"."]);}}
  else lg([st.name+" cade. +"+xp+" XP, +"+au+" 🫘.",st.name+" falls. +"+xp+" XP, +"+au+" 🫘."]);
  if(def.boss){S.tables[i].chf=Math.min(9,(S.tables[i].chf||0)+1);lg(def.king?["Postomul a fost întâlnit. Adâncul tace.","The Posthuman has been met. The Deep falls silent."]:["O căpetenie mai puțin: garda Comandantului scade cu 2%.","One chief fewer: the Commander's guard drops 2%."]);}
  labF={j:-1,ward:0,stun:0,touched:false};}
function labSpell(i,k,free){const{s,L:M,dep}=labSt(i),E=S.ex[i],j=labFoe(i),sp=SPL[k];if(!sp)return false;if(sp[3]&&j<0)return false;if(!free){if(E.sp<sp[2]){lg(["Nu ai destule puncte de vrajă.","Not enough spell points."]);return false;}E.sp-=sp[2];}
  const def=j>=0?M.all[j]:null,st=def?mStat(def,dep):null,mo=j>=0?s.m[j]:null,hit=n=>{if(st.weak===sp[1]+1)n*=2;n=Math.max(1,n);mo[2]-=n;if(mo[2]===0)mo[2]=-1;lg([L(sp[0])+": "+n+" daune.",L(sp[0])+": "+n+" damage."]);return n;};
  if(k===0)hit(dd(6)+dd(6)+exPow(E));else if(k===1){s.seen="1".repeat(LW*LH);lg(["Harta nivelului se dezvăluie.","The level map is revealed."]);}
  else if(k===2){labF.stun=2;lg(["Ținta e pecetluită două runde.","The target is sealed for two rounds."]);}
  else if(k===3){const n=dd(8)+dd(8)+Math.max(0,exPow(E));E.hp=Math.min(E.mhp,E.hp+n);lg(["Te vindeci cu "+n+" PV.","You heal "+n+" HP."]);}
  else if(k===4){labF.ward=3;lg(["Pielea ți se face scoarță: +3 CA.","Your skin turns to bark: +3 AC."]);}
  else if(k===5){E.hp=E.mhp;lg(["Al doilea suflu: viață plină.","Second wind: full life."]);}
  else if(k===6)hit(dd(4)+dd(4)+dd(4)+exPow(E));
  else if(k===7){if(def.boss)lg(["Căpetenia nu se lasă împăcată așa.","The chief is not pacified that way."]);else{labWin(i,j,true);return true;}}
  else if(k===8){s.x=1;s.y=1;lg(["Un pas de stol te duce la scară.","A flock step takes you to the ladder."]);}
  else if(k===9)hit(Math.ceil(mo[2]/(def.boss?4:2)));
  else if(k===10){const n=hit(dd(8)+exPow(E));E.hp=Math.min(E.mhp,E.hp+n);}
  else if(k===11){labF.stun=9;const bx=s.x-DX[s.d],by=s.y-DY[s.d];if(!M.g[by*LW+bx]&&!s.m.some(m=>m[2]>0&&m[0]===bx&&m[1]===by)){s.x=bx;s.y=by;}lg(["Tăcerea: ținta te uită.","The Silence: the target forgets you."]);return"end";}
  return true;}
function labAct(k,arg){const i=labT(),E=S.ex&&S.ex[i];if(i<0||!E)return;const{s,L:M,dep}=labSt(i),j=labFoe(i);
  if(j<0){if(k==="p")labPot(E);else if(k==="s")labSpell(i,arg);else if(k==="u"){const q=E.sul.indexOf(arg);if(q>=0&&labSpell(i,arg,true))E.sul.splice(q,1);}save();return labDraw();}
  const def=M.all[j],st=mStat(def,dep),mo=s.m[j];let free=false,end=false;sfx(k==="a"?"hit":k==="s"||k==="u"?"spell":"step");
  if(k==="a"){const r=dd(20);if(r===20||r+exAtk(E)>=st.ac){let n=dd(6+E.w*2+(E.cls==="sihastru"?2*Math.floor(E.lvl/2):0))+mod(E.F)+(exHas(E,"aprig")?1:0);if(st.weak===0)n*=2;n=Math.max(1,n);mo[2]-=n;if(mo[2]===0)mo[2]=-1;lg(["Lovești: "+n+" daune.","You hit: "+n+" damage."]);}else lg(["Ratezi.","You miss."]);}
  else if(k==="t"){const r=dd(20)+mod(E.M)+(exHas(E,"glas")?2:0)+(E.cls==="cantaret"?3:0);if(r>=st.dc){labWin(i,j,true);end=true;}else{lg(["Tratativele eșuează (CD "+st.dc+").","The parley fails (DC "+st.dc+")."]);}}
  else if(k==="s"||k==="u"){let ok;if(k==="u"){const q=E.sul.indexOf(arg);ok=q>=0&&labSpell(i,arg,true);if(ok)E.sul.splice(q,1);}else ok=labSpell(i,arg);if(!ok){save();return labDraw();}if(ok==="end"||s.m[j][2]===0)end=true;}
  else if(k==="p"){if(!labPot(E)){save();return labDraw();}}
  else if(k==="f"){if(E.cls==="iscoada"||dd(20)+mod(E.N)>=10+Math.floor(dep/2)){const bx=s.x-DX[s.d],by=s.y-DY[s.d];if(!M.g[by*LW+bx]&&!s.m.some(m=>m[2]>0&&m[0]===bx&&m[1]===by)){s.x=bx;s.y=by;lg(["Fugi.","You flee."]);end=true;labF.stun=1;}else lg(["Nu ai unde fugi.","Nowhere to flee."]);}else lg(["Nu reușești să fugi.","You fail to flee."]);}
  if(!end&&mo[2]<0){labWin(i,j,false);end=true;}
  if(!end){if(labF.stun>0){labF.stun--;lg([st.name+" nu poate ataca.",st.name+" cannot attack."]);}
    else{const r=dd(20);if(r===20||r+st.atk>=exAC(E)){const n=dd(st.die)+st.db;E.hp-=n;lg([st.name+" te lovește: "+n+".",st.name+" hits you: "+n+"."]);
        if(def.touch&&!labF.touched){labF.touched=true;const q=["F","M","N"][dd(3)-1],dl=st.gift?1:-1;E[q]=Math.max(3,Math.min(20,E[q]+dl));lg(["Atingerea post-X te schimbă: "+(dl>0?"+":"−")+"1 "+q+".","The post-X touch changes you: "+(dl>0?"+":"−")+"1 "+q+"."]);}}
      else lg([st.name+" ratează.",st.name+" misses."]);}}
  if(E.hp<=0){lg(["Cazi. Te trezești în târg, fără banii din pungă.","You fall. You wake in the market camp, your purse gone."]);labFell(E);labSt(i).top.dep=0;labF={j:-1,ward:0,stun:0,touched:false};save();return rLb();}
  save();labDraw();}
function labPot(E){if(E.pot<1){lg(["Nu ai poțiuni.","You have no potions."]);return false;}E.pot--;const n=dd(8)+dd(8)+2;E.hp=Math.min(E.mhp,E.hp+n);lg(["Bei o poțiune: +"+n+" PV.","You drink a potion: +"+n+" HP."]);return true;}
function labStep(i){const{s,L:M,dep}=labSt(i),E=S.ex[i];if(dep<2)return;E.st=(E.st||0)+1;if(E.cls==="vraci"&&E.st%5===0)E.hp=Math.min(E.mhp,E.hp+1);if(exHas(E,"reface")&&E.st%8===0)E.hp=Math.min(E.mhp,E.hp+1);
  const c=M.chests.findIndex((q,k)=>s.o[k]==="0"&&q[0]===s.x&&q[1]===s.y);
  if(c>=0){s.o=s.o.slice(0,c)+"1"+s.o.slice(c+1);const au=(10+dd(20))*dep*(E.cls==="faurar"?2:1);sfx("coin");E.au+=au;lg(["Ladă: +"+au+" 🫘.","Chest: +"+au+" 🫘."]);
    if(Math.random()<.4){E.pot++;lg(["…și o poțiune.","…and a potion."]);}
    if(Math.random()<.45){const k=Math.floor(Math.random()*SPL.length);if(ROLES[E.cls][3].includes(SPL[k][1])&&!E.kn.includes(k)){E.kn.push(k);lg(["Carte: înveți „"+SPL[k][0][0]+"”.","Book: you learn “"+SPL[k][0][1]+"”."]);}else if(E.sul.length<12){E.sul.push(k);lg(["Sul: „"+SPL[k][0][0]+"” (o singură folosire).","Scroll: “"+SPL[k][0][1]+"” (single use)."]);}}}
  if(M.traps.some(q=>q[0]===s.x&&q[1]===s.y)){if(E.cls==="iscoada"||dd(20)+mod(E.N)>=12)lg(["Ocolești o capcană.","You sidestep a trap."]);else{const n=dd(6)+dep;E.hp-=n;lg(["Capcană: −"+n+" PV.","Trap: −"+n+" HP."]);}}
  s.m.forEach((m,j)=>{if(m[2]<=0||M.all[j].boss||Math.random()>.35)return;const d=Math.floor(Math.random()*4),nx=m[0]+DX[d],ny=m[1]+DY[d];
    if(!M.g[ny*LW+nx]&&!(nx===s.x&&ny===s.y)&&!(nx===1&&ny===1)&&!s.m.some(o=>o!==m&&o[2]>0&&o[0]===nx&&o[1]===ny)){m[0]=nx;m[1]=ny;}});
  if(E.hp<=0){lg(["Cazi. Te trezești în târg, fără banii din pungă.","You fall. You wake in the market camp, your purse gone."]);labFell(E);labSt(i).top.dep=0;}}
function labMove(m){const i=labT();if(i<0)return;const st=labSt(i);if(!st.s||!(S.ex&&S.ex[i]))return;const{s,L:M,dep}=st;
  if(m==="l")s.d=(s.d+3)%4;else if(m==="r")s.d=(s.d+1)%4;else{if(labFoe(i)>=0){lg(["Ești în luptă: atacă, vorbește sau fugi.","You are in a fight: attack, parley or flee."]);return labDraw();}
    const d=m==="b"?(s.d+2)%4:s.d,nx=s.x+DX[d],ny=s.y+DY[d];if(!M.g[ny*LW+nx]&&!labEnts(i,M,s,dep).some(e=>e.block&&e.x===nx&&e.y===ny)){s.x=nx;s.y=ny;sfx("step");labStep(i);}}
  if(labSt(i).dep<1){save();return rLb();}labDraw();}
function labLadder(dir){sfx("ladder");const i=labT(),st=labSt(i),top=st.top;if(dir>0){const up=st.L.down;top.dep=st.dep+1;const n=labSt(i);n.s.x=1;n.s.y=1;lg(["Cobori la adâncimea "+top.dep+".","You descend to depth "+top.dep+"."]);}
  else{top.dep=st.dep-1;if(top.dep>=1){const n=labSt(i);if(n.L.down){n.s.x=n.L.down[0];n.s.y=n.L.down[1];}}lg(top.dep?["Urci la adâncimea "+top.dep+".","You climb to depth "+top.dep+"."]:["Ieși în târgul taberei.","You come out into the market camp."]);}
  labF={j:-1,ward:0,stun:0,touched:false};save();rLb();}
function labTown(i,k){const E=S.ex[i],pay=n=>{if(E.au<n){lg(["Nu ai destui bani.","Not enough money."]);return false;}E.au-=n;return true;};
  if(k==="han"){if(pay(5*E.lvl)){E.hp=E.mhp;E.sp=E.msp;lg(["Te odihnești la han: viață și vrajă pline.","You rest at the inn: life and spell points full."]);}}
  else if(k==="tmp"){if(pay(50)){["F","M","N"].forEach(q=>{if(E[q]<10)E[q]=10;});lg(["Templul îți reface ce ți s-a luat.","The temple restores what was taken from you."]);}}
  else if(k==="w"||k==="ar"){if(E[k]>=5)lg(["Mai bun de atât nu se găsește.","Nothing better is for sale."]);else if(pay(40*(E[k]+1)*(E[k]+1))){E[k]++;lg(k==="w"?["Armă mai bună: +"+E.w+".","Better weapon: +"+E.w+"."]:["Armură mai bună: +"+E.ar+".","Better armour: +"+E.ar+"."]);}}
  else if(k==="pot"){if(pay(15)){E.pot++;lg(["Ai cumpărat o poțiune.","You bought a potion."]);}}
  else if(k==="dep"){E.bank+=E.au;E.au=0;lg(["Ai depus totul la bancă.","You banked everything."]);}
  else if(k==="wd"){E.au+=E.bank;E.bank=0;lg(["Ai scos totul din bancă.","You withdrew everything."]);}
  else if(k==="lvl"){if(E.xp<need(E.lvl))lg(["Îți mai trebuie "+(need(E.lvl)-E.xp)+" XP.","You need "+(need(E.lvl)-E.xp)+" more XP."]);else{E.lvl++;E.mhp+=ROLES[E.cls][1];if(ROLES[E.cls][3].length)E.msp+=3+Math.max(0,mod(E.M));E.hp=E.mhp;E.sp=E.msp;lg(["Nivelul "+E.lvl+"!","Level "+E.lvl+"!"]);}}
  else if(k==="go"){labSt(i).top.dep=1;lg(["Intri în labirint.","You enter the labyrinth."]);}
  save();rLb();}
function labHud(i){const E=S.ex[i],R=ROLES[E.cls],p=pOf(E.h),x=p&&nhBy(p.nh),dep=labSt(i).dep;
  return`<div class="row"><b>${x?x[1]+" ":""}${esc(E.h)}</b><span class="tag">${L(R[0])} · ${L(["nivel","level"])} ${E.lvl}</span><span class="tag">${L(["PV","HP"])} ${E.hp}/${E.mhp}</span>${E.msp?`<span class="tag">${L(["PM","SP"])} ${E.sp}/${E.msp}</span>`:""}<span class="tag">${L(["CA","AC"])} ${exAC(E)}</span><span class="tag">${L(["atac","attack"])} ${exAtk(E)<0?"−":"+"}${Math.abs(exAtk(E))}</span>
  <span class="tag">F ${E.F} · M ${E.M} · N ${E.N}</span><span class="tag">XP ${E.xp}/${need(E.lvl)}</span><span class="tag">${coins(E.au)}</span><span class="tag">🧪 ${E.pot}</span><span class="tag">🏹 ${E.am||0}</span><span class="tag">🚩 ${(E.army||[]).reduce((a,q)=>a+q[1],0)}</span><span class="tag">${dep?L(["adâncime","depth"])+" "+dep+"/"+(dep>LMAX?DMAX:LMAX):L(["târg","market camp"])}</span></div>`;}
function labSpellBtns(E,fight){const b=[];E.kn.forEach(k=>{if(SPL[k]&&(fight||!SPL[k][3]))b.push(`<button class="sm" title="${esc(L(SPL[k][4]))}" ${HND.c("labAct('s',@0)",k)}>✨ ${L(SPL[k][0])} (${SPL[k][2]})</button>`);});
  [...new Set(E.sul)].forEach(k=>{if(SPL[k]&&(fight||!SPL[k][3]))b.push(`<button class="sm" title="${esc(L(SPL[k][4]))}" ${HND.c("labAct('u',@0)",k)}>📜 ${L(SPL[k][0])}</button>`);});return b.join("");}
function labPanel(i){const{s,L:M,dep}=labSt(i),E=S.ex[i],j=labFoe(i);let h="";
  if(dep===1){const fx=s.x+DX[s.d],fy=s.y+DY[s.d],ah=labEnts(i,M,s,dep).find(e=>e.block&&e.x===fx&&e.y===fy);
    if(ah){const c=coh(i)[ah.k],x=nhBy(c.id),u=up(x);h+=`<p class="warn">${L(["Un soldat urcat îți taie calea.","An uplifted soldier bars your way."])}</p><div>${x[1]} <b>${esc(nm(x))}</b> <span class="tag">${L(u.role)}</span><div class="mut">${statLine(u)}</div><div class="mut">${u.has.map(q=>L(q[1])).join(" ")}</div>
      <div class="row"><button class="sm" ${HND.c("labCoh(@0,@1,'f')",i,ah.k)}>${L(["Lesă ruptă","Leash broken"])}</button><button class="sm" ${HND.c("labCoh(@0,@1,'k')",i,ah.k)}>${L(["Învins","Defeated"])}</button><button class="sm" ${HND.c("nsel='@0';go('nh')",String(c.id))}>${L(["Fișă","Sheet"])}</button></div></div>`;}
    if(s.x===M.goal[0]&&s.y===M.goal[1]){if(S.act===2)h+=`<p class="warn">${L(["Comandantul Varkas te așteaptă.","Commander Varkas awaits you."])}</p><div class="row"><input type="number" id="ldg" min="0" style="width:6rem" placeholder="0"><button class="sm" ${HND.c("labHit(@0)",i)}>${t("dmg")}</button><b>${Math.max(0,hpMax()-S.dmg)} / ${hpMax()}</b>${(E.army||[]).length&&!S.tables[i].vb?`<button class="pri" ${HND.c("batVarkas()")}>🚩 ${L(["Bătălia finală: cetele tuturor meselor","The final battle: every table's bands"])}</button>`:""}</div>`;
      h+=`<p>${L(["Ai găsit obiectivul actului.","You have found the act's objective."])} <b>${L(MIS[i%MIS.length].o[S.act])}</b></p><label class="ck"><input type="checkbox" ${S.tables[i].obj[S.act]?"checked":""} ${HND.ch("S.tables[@0].obj[S.act]=this.checked;save();labDraw()",i)}>${L(["Obiectiv îndeplinit","Objective done"])}</label>`;}}
  if(j>=0){const def=M.all[j],st=mStat(def,dep);h+=`<div class="card" style="background:var(--pan2)"><h3>${st.x[1]} ${esc(st.name)}</h3>
    <div class="mut">${L(["PV","HP"])} ${s.m[j][2]}/${st.hp} · ${L(["CA","AC"])} ${st.ac} · ${L(["atac","attack"])} +${st.atk}, 1${L(["k","d"])}${st.die}+${st.db} · ${L(["punct slab","weak point"])}: <b>${L(WEAK[st.weak])}</b> · ${L(["tratative CD","parley DC"])} ${st.dc}${def.touch?" · "+L(["atingerea lui te schimbă","its touch changes you"]):""}</div>
    <div class="row"><button class="pri" ${HND.c("labAct('a')")}>⚔ ${L(["Atacă","Attack"])}</button><button ${HND.c("labAct('t')")}>🕊 ${L(["Vorbește","Parley"])}</button><button ${HND.c("labAct('p')")}>🧪 ${L(["Poțiune","Potion"])}</button><button ${HND.c("labAct('f')")}>🏃 ${L(["Fugi","Flee"])}</button>${def.boss&&(E.army||[]).length?`<button class="pri" ${HND.c("batStart()")}>🚩 ${L(["Bătălie de armate","Army battle"])}</button>`:""}</div><div class="row">${labSpellBtns(E,true)}</div></div>`;}
  else{const b=labSpellBtns(E,false);h+=`<div class="row"><button class="sm" ${HND.c("labAct('p')")}>🧪 ${L(["Poțiune","Potion"])}</button>${b}`;
    if(s.x===1&&s.y===1)h+=`<button class="pri sm" ${HND.c("labLadder(-1)")}>🪜 ${dep>1?L(["Urcă","Climb up"]):L(["Ieși în târg","Out to the market camp"])}</button>`;
    if(M.down&&s.x===M.down[0]&&s.y===M.down[1])h+=`<button class="pri sm" ${HND.c("labLadder(1)")}>🕳️ ${L(["Coboară","Climb down"])}</button>`;h+="</div>";}
  return h+labLog.map((q,k)=>`<div class="${k?"mut":""}">${esc(q)}</div>`).join("");}
function labCoh(i,k,v){const c=coh(i)[k];c.st=v;const E=S.ex&&S.ex[i];if(v==="f"&&E&&armyAdd(E,c.id,3))lg(["Cel eliberat ți se alătură cu încă doi de-ai lui.","The freed one joins you with two more of its kind."]);save();labDraw();}
function labHit(i){const v=Math.min(Math.max(0,+$("ldg").value||0),hpMax()-S.dmg);S.dmg+=v;S.tables[i].dg=(S.tables[i].dg||0)+v;save();labDraw();}
function labDraw(){const i=labT();if(i<0||!$("lv0"))return;const{s}=labSt(i);labFoe(i);[0,3,1,2].forEach((o,n)=>labView($("lv"+n),i,(s.d+o)%4));labMap($("lmap"),i);
  const n=s.seen.split("").filter(c=>c==="1").length;$("lhud").innerHTML=labHud(i);$("lpan").innerHTML=labPanel(i)+`<p class="mut">${L(["Explorat","Explored"])}: ${Math.round(100*n/(LW*LH))}%</p>`;save();}
function labNew(){const i=labT();if(i<0)return;const top=labSt(i).top,kt=i+"-"+S.act;Object.keys(S.lab).forEach(k=>{if(k.startsWith(kt+"-"))delete S.lab[k];});top.v=(top.v+1)%1000;top.dep=Math.min(1,top.dep);labLog=[];save();rLb();}
const chiefs=()=>S.tables.reduce((a,tb)=>a+(tb.chf||0),0);
function rLb(){const i=labT();if(i<0){$("s-lb").innerHTML=`<div class="card"><p>${t("need4")} → ${t("ev")} → ${t("assign")}</p></div>`;return;}
  const E=S.ex&&S.ex[i],sel=`<div class="row"><label>${t("table")} <select ${HND.ch("S.labT=+this.value;labLog=[];save();rLb()")}>${S.tables.map((x,k)=>`<option value="${k}" ${k===i?"selected":""}>${k+1} · ${L(MIS[k%MIS.length].n)}</option>`).join("")}</select></label>
  <button class="sm" ${HND.c("labNew()")}>${L(["Labirint nou","New labyrinth"])}</button><label>${L(["Câmp de luptă","Battlefield"])} <select ${HND.ch("S.board=this.value;save()")}><option value="auto">${L(["după adâncime","by depth"])}</option>${Object.keys(BDT).map(k=>`<option value="${k}" ${S.board===k?"selected":""}>${L(BDT[k][0])}</option>`).join("")}</select></label>${E?`<button class="sm" ${HND.c("if(confirm(t('sure'))){delete S.ex[@0];save();rLb()}",i)}>${L(["Explorator nou","New explorer"])}</button>`:""}</div>`;
  const head=`<h2>${L(["Labirintul taberei","The camp labyrinth"])} · ${t("act")} ${S.act+1}: ${L(ACTS[S.act].n)}</h2>
  <p class="mut">${L(["Fiecare masă își explorează, pas cu pas, propriul labirint al actului curent: patru vederi (înainte, stânga, dreapta, înapoi) și o hartă care se desenează singură. Găsiți cohorta urcată și obiectivul actului. Zidurile sunt texturate cu fractali Julia, iar labirintul se generează din sămânța evenimentului.","Each table explores, step by step, its own labyrinth for the current act: four views (ahead, left, right, behind) and a map that draws itself. Find the uplifted cohort and the act's objective. The walls are textured with Julia fractals and the labyrinth is generated from the event's seed."])}
  ${L(["În târg recrutezi o armată pe șapte trepte, iar căpeteniile pot fi înfruntate și în bătălii tactice de armate. Sub primul nivel se deschid adâncurile: nouă niveluri legate prin scări, unde rătăcesc ființe post-X din catalogul NOMIA. Ele nu sunt dușmani din fire: le poți înfrunta sau le poți vorbi. Fiecare are un punct slab, iar atingerea unora te schimbă pentru totdeauna. Adâncurile au uși cu chei de chihlimbar și ametist, ziduri secrete, vârtejuri, jar, butoaie de smoală, săgeți, artefacte, niveluri întunecate și, pe nivelurile 4 și 8, un miez de atelier care pornește o numărătoare inversă când e distrus. Șapte căpetenii păzesc scările, iar pe ultimul nivel așteaptă Postomul. Nivelul se crește doar în târg.","In the market camp you recruit an army on seven tiers, and chiefs can also be faced in tactical army battles. Below the first level the depths open: nine levels linked by ladders, where post-X beings from the NOMIA catalogue roam. They are not enemies by nature: you may fight them or talk to them. Each has a weak point, and the touch of some changes you for good. The depths have doors with amber and amethyst keys, secret walls, vortices, embers, pitch barrels, bolts, artefacts, dark levels and, on levels 4 and 8, a workshop core that starts a countdown when destroyed. Seven chiefs guard the ladders, and on the last level the Posthuman waits. You level up only in the market camp."])} ${L(["Sub Postom adâncul continuă până la nivelul 120, cu surpături care te aruncă mai jos și chepenguri care se deschid doar cu o cheie de adânc. Unele ființe sunt veninoase sau poartă febră. Pe poarta taberei ieși în ținut, unde se deschid alte cinci guri de adânc.","Below the Posthuman the deep goes on to level 120, with cave-ins that throw you lower and hatches that open only with a deep key. Some beings are venomous or carry fever. Through the camp gate you walk out into the land, where five more deep mouths open."])}</p>`;
  if(!E){const pl=S.tables[i].pl;$("s-lb").innerHTML=`<div class="card">${head}${sel}<h3>${L(["Exploratorul mesei","The table's explorer"])}</h3>
    <div class="row"><label>${L(["Erou","Hero"])} <select id="xh">${pl.map(p=>{const q=pOf(p.n),x=q&&nhBy(q.nh);return`<option value="${esc(p.n)}" ${spOn()&&p.n===S.sp.me?"selected":""}>${esc(p.n)}${x?" · "+esc(nm(x)):""}</option>`;}).join("")}</select></label>
    <label>${L(["Rol","Role"])} <select id="xc">${Object.keys(ROLES).map(k=>`<option value="${k}">${L(ROLES[k][0])}</option>`).join("")}</select></label><button class="pri" ${HND.c("exNew(@0)",i)}>${L(["Pornește","Set out"])}</button></div>
    <table>${Object.keys(ROLES).map(k=>{const R=ROLES[k];return`<tr><td><b>${L(R[0])}</b></td><td>${L(["PV","HP"])} ${R[1]}/${L(["nivel","level"])} · ${L(["atac","attack"])} +${R[2]}</td><td>${R[3].length?R[3].map(q=>L(SCH[q])).join(", "):"—"}</td><td class="mut">${L(R[4])}</td></tr>`;}).join("")}</table>
    <p class="mut">${L(["Specia eroului și trăsăturile lui 4X contează și aici: Piele groasă, Trup aprig, Glas limpede, Norocul neamului, Se reface.","The hero's kind and 4X traits count here too: Thick hide, Fierce body, Clear voice, Kin's luck, Mends."])}</p></div>`;return;}
  if(labSt(i).dep<1){$("s-lb").innerHTML=`<div class="card">${head}${sel}<div id="lhud">${labHud(i)}</div><h3>${L(["Târgul taberei","The market camp"])}</h3>
    <div class="grid">
    <div><b>🏠 ${L(["Hanul","The inn"])}</b><div class="mut">${L(["Viață și puncte de vrajă pline.","Full life and spell points."])}</div><button class="sm" ${HND.c("labTown(@0,'han')",i)}>${5*E.lvl} 🫘</button></div>
    <div><b>⛩ ${L(["Templul","The temple"])}</b><div class="mut">${L(["Reface F, M, N scăzute sub 10.","Restores F, M, N lowered below 10."])}</div><button class="sm" ${HND.c("labTown(@0,'tmp')",i)}>50 🫘</button></div>
    <div><b>⚒ ${L(["Prăvălia","The shop"])}</b><div class="mut">${L(["Armă","Weapon"])} +${E.w} · ${L(["Armură","Armour"])} +${E.ar}</div><button class="sm" ${HND.c("labTown(@0,'w')",i)}>${L(["Armă","Weapon"])} ${E.w<5?40*(E.w+1)*(E.w+1)+" 🫘":"max"}</button> <button class="sm" ${HND.c("labTown(@0,'ar')",i)}>${L(["Armură","Armour"])} ${E.ar<5?40*(E.ar+1)*(E.ar+1)+" 🫘":"max"}</button> <button class="sm" ${HND.c("labTown(@0,'pot')",i)}>🧪 15 🫘</button></div>
    <div><b>🏦 ${L(["Banca","The bank"])}</b><div class="mut">${L(["Banii depuși nu se pierd când cazi.","Banked money is not lost when you fall."])} ${coins(E.bank)}</div><button class="sm" ${HND.c("labTown(@0,'dep')",i)}>${L(["Depune","Deposit"])}</button> <button class="sm" ${HND.c("labTown(@0,'wd')",i)}>${L(["Scoate","Withdraw"])}</button></div>
    <div><b>🎓 ${L(["Sala de antrenament","The training hall"])}</b><div class="mut">XP ${E.xp}/${need(E.lvl)}</div><button class="sm" ${HND.c("labTown(@0,'lvl')",i)}>${L(["Crește nivelul","Level up"])}</button></div>
    <div><b>🪜 ${L(["Labirintul","The labyrinth"])}</b><div class="mut">💎 = 10 🔖 = 100 🫘</div><button class="pri" ${HND.c("labTown(@0,'go')",i)}>${L(["Coboară","Climb down"])}</button></div></div>
    ${campHtml(i,E)}
    ${labLog.map((q,k)=>`<div class="${k?"mut":""}">${esc(q)}</div>`).join("")}</div>`;return;}
  if(!labB&&E)batLoad(i);
  if(labB&&labB.i===i){$("s-lb").innerHTML=`<div class="card">${head}<div id="lhud">${labHud(i)}</div>${batHtml(i)}</div>`;$("bcv").onclick=e=>{const r=e.currentTarget.getBoundingClientRect();const fu=(e.clientX-r.left)/r.width,fv=(e.clientY-r.top)/r.height,hx=labB.bd?bdPick(fu,fv):hexPick(fu,fv);batClick(hx[0],hx[1]);};return batDraw();}
  $("s-lb").innerHTML=`<div class="card">${head}${sel}<div id="lhud"></div>
  <div class="lab"><div class="lmain"><canvas id="lgl" width="640" height="480" style="display:none"></canvas><canvas id="lv0" width="480" height="360" aria-label="${L(["Înainte","Ahead"])}"></canvas>
   <div class="row lctl"><button ${HND.c("labMove('l')")} aria-label="${L(["Stânga","Left"])}">↶</button><button class="pri" ${HND.c("labMove('f')")} aria-label="${L(["Înainte","Ahead"])}">▲</button><button ${HND.c("labMove('r')")} aria-label="${L(["Dreapta","Right"])}">↷</button><button ${HND.c("labMove('b')")} aria-label="${L(["Înapoi","Behind"])}">▼</button></div></div>
  <div class="lside">${[["Stânga","Left"],["Dreapta","Right"],["Înapoi","Behind"]].map((n,k)=>`<figure><canvas id="lv${k+1}" width="200" height="150"></canvas><figcaption>${L(n)}</figcaption></figure>`).join("")}
   <figure><canvas id="lmap" width="${LW*12}" height="${LH*12}"></canvas><figcaption>${L(["Hartă","Map"])}</figcaption></figure></div></div>
  <div id="lpan"></div>
  <p class="mut">${L(["Săgeți sau W A S D; pe telefon, atinge marginile vederii ca să te întorci și centrul ca să înaintezi.","Arrow keys or W A S D; on a phone, tap the edges of the view to turn and the centre to step forward."])} ${L(["Trage cu degetul pe vederea 3D ca să privești liber în jur; F sau spațiu trage cu arcul.","Drag on the 3D view to look around freely; F or space shoots."])}</p></div>`;
  $("lv0").onclick=e=>{const r=e.currentTarget.getBoundingClientRect(),u=(e.clientX-r.left)/r.width;labMove(u<.28?"l":u>.72?"r":"f");};$("lgl").onclick=e=>{if(performance.now()-(GLV.noClick||0)<350)return;$("lv0").onclick(e);};lookBind($("lgl"));if(glStart()){$("lgl").style.display="";$("lv0").style.display="none";}labDraw();}
addEventListener("keydown",e=>{if(S.tab!=="lb"||/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName))return;
  const m={ArrowUp:"f",w:"f",W:"f",ArrowDown:"b",s:"b",S:"b",ArrowLeft:"l",a:"l",A:"l",ArrowRight:"r",d:"r",D:"r"}[e.key];if(m){e.preventDefault();labMove(m);}});

