/* ---------- v0.18 (clean-room: nume, texte și cifre proprii): adâncuri până la 120, ținutul de la suprafață cu cinci guri de adânc, surpături și chepenguri, atelier de rune, zapis de întoarcere, valori brute cu schimb săptămânal, venin și febră, ecouri cu pradă unică, hartă mare, mers pe puncte cardinale, două roluri noi ---------- */
const depE=d=>d<=LMAX?d:Math.round(LMAX+(d-LMAX)*.25),bauD=d=>d<=9?d:2+(d-2)%8,cnt1=s=>s.split("1").length-1;
const SITES=[null,
 [["Fântâna Seacă","The Dry Well"],["Adâncuri obișnuite, fără obiectiv de act.","Plain depths, with no act objective."]],
 [["Cuibarul","The Nest"],["Două ființe în plus pe fiecare nivel; XP +20%.","Two more beings on every level; XP +20%."]],
 [["Galeriile Oarbe","The Blind Galleries"],["Toate nivelurile sunt întunecate; lăzi în plus.","Every level is dark; extra chests."]],
 [["Atelierul Vechi","The Old Workshop"],["Un miez de atelier pe fiecare nivel par; ființe mai rezistente.","A workshop core on every even level; tougher beings."]],
 [["Fisura","The Rift"],["Ființele sunt cu opt adâncimi mai puternice; XP +50%.","Beings are eight depths stronger; XP +50%."]]];
const RAW=[["🪲",["solzi de chitină","chitin scales"],4],["🟠",["boabe de chihlimbar","amber beads"],9],["🧵",["fire de mătase","silk threads"],15],["🪞",["cioburi de oglindă","mirror shards"],25],["🫧",["perle de adânc","deep pearls"],60]];
const WTER=[["apă","water"],["mal","shore"],["pajiște","meadow"],["pădure","forest"],["dealuri","hills"],["piscuri","peaks"]],RAFT=400;
const rawRate=(k,E)=>Math.max(1,Math.round(RAW[k][2]*(.7+hash("rate"+k+"-"+exWeek(E)+"-"+(S.mseed||1))%71/100)));
ROLES.sihastru=[["Sihastru","Hermit"],6,1,[0,1,2,3],["Nu poartă arme, armuri, poțiuni sau suluri, dar știe din prima zi toate vrăjile și lovește tot mai tare cu mâna goală.","Carries no weapons, armour, potions or scrolls, but knows every spell from day one and strikes ever harder bare-handed."]];
ROLES.cartograf=[["Cartograf","Mapmaker"],6,0,[0],["Câștigă XP pentru fiecare bucată nouă de hartă.","Gains XP for every new piece of map."]];
SPL.push([["Surpare","Cave-in"],3,5,0,["Deschide un puț sub tine: cazi pe nivelul următor.","Opens a shaft beneath you: you drop to the next level."]]);
function exX(v,num){const o={ct:num(v.ct,0,99),raft:v.raft?1:0,raw:[0,1,2,3,4].map(k=>num((v.raw||[])[k],0,9999)),po:num(v.po,0,60),di:v.di?1:0,dk:num(v.dk,0,9),we:num(v.we,0,9),ae:num(v.ae,0,9),ba:num(v.ba,0,60),ga:num(v.ga,0,60),
  eg:(Array.isArray(v.eg)?v.eg:[]).map(Number).filter(n=>Number.isInteger(n)&&n>=0&&n<6000).slice(0,60)};
  if(Array.isArray(v.wand)&&Number.isInteger(v.wand[0])&&v.wand[0]>=0&&v.wand[0]<SPL.length)o.wand=[v.wand[0],num(v.wand[1],0,20)];return o;}
function labFell(E){E.hp=1;E.po=0;if((E.ct||0)>0){E.ct--;E.hp=Math.max(1,E.mhp>>1);lg(["Zapisul de întoarcere te scoate la lumină cu punga neatinsă.","The return writ brings you out with your purse untouched."]);}else{E.au=0;E.raw=[0,0,0,0,0];}}
const bare=E=>{if(E&&E.cls==="sihastru"){E.pot=0;E.sul=[];E.am=0;E.art=[0,0,0];E.wand=null;}};
let needR=false;
function freeOdd(M){const used=new Set(["1,1"]),add=c=>{if(c)used.add(c[0]+","+c[1]);};[M.goal,M.down,M.core].forEach(add);(M.sol||[]).forEach(add);M.chests.forEach(add);M.traps.forEach(add);(M.tele||[]).concat(M.embers||[],M.barrels||[]).forEach(add);
  M.all.concat(M.doors||[],M.keys||[],M.picks||[]).forEach(d=>used.add(d.x+","+d.y));const out=[];for(let y=1;y<LH-1;y+=2)for(let x=1;x<LW-1;x+=2)if(!M.g[y*LW+x]&&!used.has(x+","+y))out.push([x,y]);return out;}
const labGen1=labGen;labGen=function(i,a,v,dep){const M=labGen1(i,a,v,dep);if(M.x18||dep<2)return M;M.x18=true;const site=Math.floor(v/1000),r=rng(hash("m18"+[S.mseed||1,i,a,v,dep].join("-"))),boss=M.all[M.all.length-1];
  if(M.all.length>11)M.all.splice(10,M.all.length-11);if(M.tele&&M.tele.length){const blk=new Set(M.tele.map(c=>c+"")),seen=new Set(["1,1"]),q=[[1,1]];let tot=0;for(let k=0;k<LW*LH;k++)if(!M.g[k])tot++;for(let hh=0;hh<q.length;hh++){const[x,y]=q[hh];for(let d=0;d<4;d++){const nx=x+DX[d],ny=y+DY[d],kk=nx+","+ny;if(M.g[ny*LW+nx]||seen.has(kk)||blk.has(kk))continue;seen.add(kk);q.push([nx,ny]);}}if(seen.size<tot-blk.size)M.tele=[];} // un vârtej nu are voie să taie singurul drum
  M.all.forEach(d=>{d.sx=site;});if(dep%5===0&&!boss.king)boss.echo=true;if(dep>=LMAX&&dep<DMAX&&!M.down)M.down=[boss.x,boss.y];
  const fr=freeOdd(M),take=()=>fr.length?fr.splice(Math.floor(r()*fr.length),1)[0]:null;
  if(site===2)for(let n=0;n<2&&M.all.length<12;n++){const c=take();if(c)M.all.splice(M.all.length-1,0,{x:c[0],y:c[1],id:NH[Math.floor(r()*NH.length)][0],touch:r()<.3,sx:site});}
  if(site===3){M.dark=true;for(let n=0;n<2;n++){const c=take();if(c)M.chests.push(c);}}
  if(site===4&&dep%2===0&&!M.core)M.core=take();
  const dead=fr.filter(([x,y])=>[0,1,2,3].filter(d=>!M.g[(y+DY[d])*LW+x+DX[d]]).length===1),td=()=>dead.length?dead.splice(Math.floor(r()*dead.length),1)[0]:null;
  M.chute=dep<DMAX&&r()<.55?td():null;M.hatch=dep>=3&&dep<DMAX-3&&r()<.45?td():null;return M;};
const mStat1=mStat;mStat=function(def,dep){const sx=def.sx||0,st=mStat1(def,depE(dep+(sx===5?8:0)));let hk=1,xk=dep>LMAX?dep/depE(dep):1;if(def.echo){hk*=1.5;xk*=2;}if(sx===4)hk*=1.25;if(sx===2)xk*=1.2;if(sx===5)xk*=1.5;
  st.hp=Math.round(st.hp*hk);st.xp=Math.round(st.xp*xk);if(def.echo)st.name=L(["Ecoul","The Echo"])+" · "+st.name;const h=hash("ail"+def.id)%6;st.ail=h===0?1:h===1?2:0;return st;};
const labSt2=labSt;labSt=function(i){const top=S.lab&&S.lab[i+"-"+S.act];if(top&&top.site>0&&top.dep===1)top.dep=2;return labSt2(i);};
const aiWalk1=aiWalk;aiWalk=function(i,b){S.lab=S.lab||{};const top=S.lab[i+"-"+S.act],s0=top?top.site:0;if(top)top.site=0;try{return aiWalk1(i,b);}finally{if(top)top.site=s0;}};
const labEnts2=labEnts;labEnts=function(i,M,s,dep){const e=labEnts2(i,M,s,dep);if(dep>=2){if(M.chute)e.push({x:M.chute[0],y:M.chute[1],icon:"⤵️"});if(M.hatch)e.push({x:M.hatch[0],y:M.hatch[1],icon:"🚪"});}return e;};
function labDrop(i,n,msg){const top=labSt(i).top;top.dep=Math.min(DMAX,top.dep+n);const ns=labSt(i);ns.s.x=1;ns.s.y=1;ns.s.d=1;labF={j:-1,ward:0,stun:0,touched:false};sfx("ladder");lg(msg);needR=true;}
const dropMax=dep=>(dep<LMAX?LMAX:DMAX)-dep;
function labHatch(){const i=labT(),E=S.ex&&S.ex[i];if(i<0||!E)return;const{s,L:M,dep}=labSt(i);if(dep<2||!M.hatch||s.x!==M.hatch[0]||s.y!==M.hatch[1]||labFoe(i)>=0)return;
  if(!(E.dk>0)){lg(["Chepengul e ferecat: îți trebuie o cheie de adânc, luată de la o ființă a cărei atingere te schimbă.","The hatch is bolted: you need a deep key, taken from a being whose touch changes you."]);return labDraw();}
  const n=Math.min(dropMax(dep),3+Math.floor(Math.random()*3));if(n<1)return;E.dk--;labDrop(i,n,["Chepengul se deschide: cazi "+n+" niveluri, până la adâncimea "+(dep+n)+".","The hatch opens: you fall "+n+" levels, to depth "+(dep+n)+"."]);save();labDraw();}
const labStep2=labStep;labStep=function(i){const st=labSt(i),E=S.ex[i],top=st.top,dep=st.dep,o0=st.s?st.s.o:"";labStep2(i);bare(E);if(top.dep!==dep||dep<2)return;const{s,L:M}=st;
  if(s.o!==o0&&E.cls!=="sihastru"){const k=Math.min(4,Math.floor(Math.random()*(1+dep/3))),n=dd(3);E.raw=E.raw||[0,0,0,0,0];E.raw[k]+=n;lg(["În ladă mai sunt "+n+" "+RAW[k][1][0]+".","The chest also holds "+n+" "+RAW[k][1][1]+"."]);}
  if(E.po>0){E.po--;if(E.po%2===0){E.hp--;if(E.hp<=0){lg(["Veninul te doboară. Te trezești în târg.","The venom brings you down. You wake in the market camp."]);labFell(E);top.dep=0;return;}}}
  if(M.chute&&s.x===M.chute[0]&&s.y===M.chute[1]){if(E.wg>0)lg(["Plutești peste surpătură.","You float over the cave-in."]);else{const n=Math.min(dropMax(dep),1+(Math.random()<.4?1:0));if(n>0)labDrop(i,n,["Podeaua se surpă: cazi la adâncimea "+(dep+n)+".","The floor gives way: you fall to depth "+(dep+n)+"."]);}}};
const labMove2=labMove;labMove=function(m){const i=labT(),E=i>=0&&S.ex&&S.ex[i];if(!E)return labMove2(m);const st=labSt(i);if(!st.s)return labMove2(m);const d0=st.dep,c0=cnt1(st.s.seen);labMove2(m);bare(E);
  if(E.cls==="cartograf"&&labSt(i).dep===d0){const n=cnt1(st.s.seen)-c0;if(n>0&&n<60){E.xp+=n*d0;save();}}};
const labWin2=labWin;labWin=function(i,j,peace){const{L:M,dep,top}=labSt(i),E=S.ex[i],def=M.all[j];labWin2(i,j,peace);
  if(def.touch&&!def.boss&&Math.random()<.5){E.dk=Math.min(9,(E.dk||0)+1);lg(["Găsești o cheie de adânc.","You find a deep key."]);}
  if(!peace&&E.cls!=="sihastru"&&Math.random()<.3){const k=Math.min(4,Math.floor(Math.random()*(1+dep/3)));E.raw=E.raw||[0,0,0,0,0];E.raw[k]++;lg(["Rămâne în urmă: "+RAW[k][1][0]+".","Left behind: "+RAW[k][1][1]+"."]);}
  if(def.echo){E.eg=E.eg||[];const tag=(top.site||0)*1000+dep;if(!E.eg.includes(tag)&&E.eg.length<60){E.eg.push(tag);if(E.eg.length%2){E.ba=(E.ba||0)+1;lg(["Ecoul lasă o platoșă de ecou: +1 CA, peste orice armură.","The Echo leaves an echo breastplate: +1 AC, on top of any armour."]);}else{E.ga=(E.ga||0)+1;lg(["Ecoul lasă o mănușă de ecou: +1 la atac.","The Echo leaves an echo gauntlet: +1 to attack."]);}}}};
const labSpell2=labSpell;labSpell=function(i,k,free){if(k!==12)return labSpell2(i,k,free);const st=labSt(i),E=S.ex[i];if(st.dep<1||st.dep>=DMAX||labFoe(i)>=0)return false;
  if(!free){if(E.sp<SPL[12][2]){lg(["Nu ai destule puncte de vrajă.","Not enough spell points."]);return false;}E.sp-=SPL[12][2];}labDrop(i,1,["Pământul se surpă sub tine: adâncimea "+(st.dep+1)+".","The ground caves in beneath you: depth "+(st.dep+1)+"."]);return true;};
const labAct2=labAct;labAct=function(k,arg){const i=labT(),E=S.ex&&S.ex[i];if(i<0||!E)return;const st0=labSt(i);if(!st0.s)return;const j0=labFoe(i),hp0=E.hp,pot0=E.pot;
  if(k==="w"){const w=E.wand;if(!w||w[1]<1||j0<0)return;const c=E.sul.filter(q=>q===w[0]).length;E.sul.push(w[0]);labAct2("u",w[0]);if(E.sul.filter(q=>q===w[0]).length===c){w[1]--;if(w[1]<1){E.wand=null;lg(["Nuiaua s-a stins.","The wand has burnt out."]);}}else E.sul.splice(E.sul.lastIndexOf(w[0]),1);}
  else labAct2(k,arg);
  bare(E);if(k==="p"&&E.pot<pot0&&E.po){E.po=0;lg(["Poțiunea oprește veninul.","The potion stops the venom."]);}
  if(j0>=0&&st0.dep>=2&&labSt(i).dep===st0.dep&&E.hp<hp0&&E.hp>0){const a=mStat(st0.L.all[j0],st0.dep).ail;
    if(a===1&&!E.po&&Math.random()<.35){E.po=30;lg(["Ești înveninat: pierzi câte 1 PV la doi pași, până la leac sau poțiune.","You are envenomed: you lose 1 HP every two steps, until a cure or a potion."]);}
    else if(a===2&&!E.di&&Math.random()<.35){E.di=1;lg(["Ai luat febra de roi: −2 la atac și −1 CA până la leacul din templu.","You have caught swarm fever: −2 to attack and −1 AC until the temple cure."]);}}
  save();if(labSt(i).dep>=1)labDraw();};
const labDraw2=labDraw;labDraw=function(){if(needR){needR=false;return rLb();}labDraw2();const i=labT(),cv=$("lmapB");if(cv&&i>=0&&labSt(i).s)labMap(cv,i);};
const labLadder2=labLadder;labLadder=function(dir){const i=labT(),st=labSt(i),top=st.top;if(dir<0&&st.dep===2&&top.site>0){const W=world(),c=W.sites[top.site-1];if(st.s)st.s.cd=0;top.dep=0;top.out=1;top.wx=c[0];top.wy=c[1];labF={j:-1,ward:0,stun:0,touched:false};sfx("ladder");
    lg(["Ieși la lumină, în ținut.","You come out into daylight, in the land."]);save();return rLb();}return labLadder2(dir);};
const labNew2=labNew;labNew=function(){const i=labT();if(i>=0){const top=labSt(i).top;if(top.site>0){top.site=0;top.dep=0;top.out=0;}}labNew2();};
const labTown2=labTown;labTown=function(i,k){const E=S.ex[i];if(k==="go"){const top=labSt(i).top;top.site=0;top.out=0;}
  if(E.cls==="sihastru"&&(k==="w"||k==="ar"||k==="pot")){lg(["Sihastrul nu poartă nimic cu el.","The Hermit carries nothing."]);save();return rLb();}return labTown2(i,k);};
const exMake2=exMake;exMake=function(i,h,cls){const E=exMake2(i,h,cls);Object.assign(E,{ct:1,raft:0,raw:[0,0,0,0,0],po:0,di:0,dk:0,we:0,ae:0,ba:0,ga:0,eg:[]});if(cls==="sihastru"){E.kn=SPL.map((q,k)=>k);E.sp=E.msp=8;bare(E);}return E;};
function townX(i,k,arg){const E=S.ex[i],pay=n=>{if(E.au<n){lg(["Nu ai destui bani.","Not enough money."]);return false;}E.au-=n;return true;},cast=ROLES[E.cls][3].length>0,
  work=(au,sp)=>{au*=cast?1:3;if(cast&&E.msp-sp<1){lg(["Îți rămân prea puține puncte de vrajă de jertfit.","You have too few spell points left to give up."]);return false;}if(!pay(au))return false;if(cast){E.msp-=sp;E.sp=Math.min(E.sp,E.msp);}E.st=(E.st||0)+84;return true;};
  if(k==="ct"){if(pay(40*E.lvl)){E.ct=Math.min(99,(E.ct||0)+1);lg(["Ai un zapis de întoarcere în plus.","You hold one more return writ."]);}}
  else if(k==="cure"){if(pay(25)){E.po=0;E.di=0;lg(["Leacul templului te curăță de venin și de febră.","The temple cure rids you of venom and fever."]);}}
  else if(k==="raft"){if(!E.raft&&pay(RAFT)){E.raft=1;lg(["Ai o plută: poți trece apele ținutului.","You own a raft: you can cross the waters of the land."]);}}
  else if(k==="xch"){let sum=0;(E.raw||[]).forEach((n,q)=>{sum+=n*rawRate(q,E);});if(sum){E.au+=sum;E.raw=[0,0,0,0,0];sfx("coin");lg(["Ai schimbat valorile pe "+sum+" 🫘.","You changed your valuables for "+sum+" 🫘."]);}else lg(["Nu ai nimic de schimbat.","You have nothing to change."]);}
  else if(E.cls==="sihastru")lg(["Sihastrul nu poartă nimic cu el.","The Hermit carries nothing."]);
  else if(k==="sul"||k==="wand"){arg=+arg;if(!cast||!E.kn.includes(arg)||!SPL[arg])return;if(k==="sul"){if(E.sul.length>9)lg(["Nu mai ai loc pentru suluri.","You have no room for more scrolls."]);else if(work(30*SPL[arg][2],0)){E.sul.push(arg,arg,arg);lg(["După o săptămână de lucru ai trei suluri.","After a week of work you have three scrolls."]);}}
    else if(!SPL[arg][3])lg(["Într-o nuia încape doar o vrajă de luptă.","A wand can only hold a fighting spell."]);else if(work(150,1)){E.wand=[arg,8];lg(["După o săptămână de lucru ai o nuia cu opt încărcături.","After a week of work you have a wand with eight charges."]);}}
  else if(k==="we"||k==="ae"){if((E[k]||0)>=9)lg(["Mai multe rune nu încap.","No more runes will fit."]);else if(work(200*((E[k]||0)+1),2)){E[k]=(E[k]||0)+1;lg(k==="we"?["Rună de armă gravată: +1 la atac.","Weapon rune carved: +1 to attack."]:["Rună de armură gravată: +1 CA.","Armour rune carved: +1 AC."]);}}
  save();rLb();}
function campX(i,E){const cast=ROLES[E.cls][3].length>0,her=E.cls==="sihastru",km=cast?1:3,raw=E.raw||[0,0,0,0,0];
  return`<div><b>📜 ${L(["Zapisul de întoarcere","The return writ"])}</b><div class="mut">${L(["Când cazi, un zapis te aduce în târg cu punga neatinsă și cu jumătate din viață.","When you fall, a writ brings you to the market camp with your purse untouched and half your life."])} ×${E.ct||0}</div><button class="sm" ${HND.c("townX(@0,'ct')",i)}>${40*E.lvl} 🫘</button>${E.po||E.di?` <button class="sm" ${HND.c("townX(@0,'cure')",i)}>🩹 ${L(["Leac","Cure"])} 25 🫘</button>`:""}</div>
  <div><b>💱 ${L(["Schimbul de valori","The exchange"])}</b><div class="mut">${L(["Cursul se schimbă în fiecare săptămână.","Rates change every week."])}<br>${RAW.map((q,k)=>`${q[0]} ${raw[k]} × ${rawRate(k,E)}`).join(" · ")}</div><button class="sm" ${HND.c("townX(@0,'xch')",i)}>${L(["Schimbă tot","Change all"])}</button></div>
  <div><b>🔨 ${L(["Atelierul de rune","The rune workshop"])}</b><div class="mut">${L(["Fiecare lucrare ține o săptămână. Nuiaua cere 1 punct de vrajă din maximul tău, pentru totdeauna; o rună cere 2. Cine nu vrăjește plătește întreit și primește doar rune.","Each work takes a week. A wand costs 1 spell point off your maximum, for good; a rune costs 2. Those who cast no spells pay threefold and get runes only."])} ᚱ +${E.we||0} / +${E.ae||0}${E.wand&&SPL[E.wand[0]]?` · 🪄 ${L(SPL[E.wand[0]][0])} ×${E.wand[1]}`:""}</div>
   ${her?"":`${cast?`<select id="rsp">${E.kn.filter(k=>SPL[k]).map(k=>`<option value="${k}">${L(SPL[k][0])}</option>`).join("")}</select> <button class="sm" ${HND.c("townX(@0,'sul',$('rsp').value)",i)}>📜×3</button> <button class="sm" ${HND.c("townX(@0,'wand',$('rsp').value)",i)}>🪄 150 🫘</button> `:""}<button class="sm" ${HND.c("townX(@0,'we')",i)}>${L(["Rună de armă","Weapon rune"])} ${(E.we||0)<9?200*km*((E.we||0)+1)+" 🫘":"max"}</button> <button class="sm" ${HND.c("townX(@0,'ae')",i)}>${L(["Rună de armură","Armour rune"])} ${(E.ae||0)<9?200*km*((E.ae||0)+1)+" 🫘":"max"}</button>`}</div>
  <div><b>🌄 ${L(["Poarta taberei","The camp gate"])}</b><div class="mut">${L(["Afară e ținutul, cu cinci guri de adânc. Apele se trec cu pluta.","Outside lies the land, with five deep mouths. Waters are crossed by raft."])}</div><button class="pri sm" ${HND.c("worldDo('out')")}>${L(["Ieși în ținut","Walk out into the land"])}</button>${E.raft?" 🛶":` <button class="sm" ${HND.c("townX(@0,'raft')",i)}>🛶 ${RAFT} 🫘</button>`}</div>`;}
/* --- ținutul de la suprafață: hartă fractală (diamond-square), tabăra la mijloc, cinci guri de adânc --- */
let WCACHE=null;
function world(){const seed=hash("world"+(S.mseed||1));if(WCACHE&&WCACHE.seed===seed)return WCACHE;const{m,N}=plasma(7,seed),t=new Uint8Array(WW*WH),r=rng(hash("sites"+seed));
  for(let y=0;y<WH;y++)for(let x=0;x<WW;x++){const v=m[Math.floor((y+.5)/WH*(N-1))*N+Math.floor((x+.5)/WW*(N-1))];t[y*WW+x]=v<.3?0:v<.4?1:v<.58?2:v<.72?3:v<.84?4:5;}
  let camp=null,bd=1e9;for(let y=0;y<WH;y++)for(let x=0;x<WW;x++)if(t[y*WW+x]){const d=Math.abs(x-(WW>>1))+Math.abs(y-(WH>>1));if(d<bd){bd=d;camp=[x,y];}}if(!camp){camp=[WW>>1,WH>>1];t[camp[1]*WW+camp[0]]=2;}
  const sites=[],far=(x,y,g)=>[camp].concat(sites).every(c=>Math.abs(c[0]-x)+Math.abs(c[1]-y)>=g);
  for(let g=6;g>=1&&sites.length<5;g--)for(let n=0;n<300&&sites.length<5;n++){const x=Math.floor(r()*WW),y=Math.floor(r()*WH);if(t[y*WW+x]&&far(x,y,g))sites.push([x,y]);}
  for(let k=0;k<WW*WH&&sites.length<5;k+=7){const x=k%WW,y=Math.floor(k/WW);if(far(x,y,1)){t[k]=2;sites.push([x,y]);}}
  return WCACHE={seed,t,camp,sites,cv:null};}
function wSt(i){const top=labSt(i).top,W=world();if(top.wx==null||top.wx>=WW||top.wy==null||top.wy>=WH){top.wx=W.camp[0];top.wy=W.camp[1];}if(!/^[01]+$/.test(top.ws||"")||top.ws.length!==WW*WH)top.ws="0".repeat(WW*WH);return top;}
function wSee(top){const a=top.ws.split("");for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++){const x=top.wx+dx,y=top.wy+dy;if(x>=0&&y>=0&&x<WW&&y<WH&&Math.abs(dx)+Math.abs(dy)<4)a[y*WW+x]="1";}top.ws=a.join("");}
function worldGo(dx,dy){const i=labT(),E=S.ex&&S.ex[i];if(i<0||!E)return;const top=wSt(i);if(top.dep>=1||!top.out)return;const W=world(),x=top.wx+dx,y=top.wy+dy;if(x<0||y<0||x>=WW||y>=WH)return;
  if(!W.t[y*WW+x]&&!E.raft){lg(["Apa nu se trece fără plută; pluta se cumpără la poarta taberei.","Water cannot be crossed without a raft; the raft is sold at the camp gate."]);return rLb();}
  top.wx=x;top.wy=y;E.st=(E.st||0)+1;sfx("step");wSee(top);const tt=W.t[y*WW+x];
  if(tt===3&&E.cls!=="sihastru"&&Math.random()<.12){E.pot=Math.min(99,E.pot+1);lg(["Găsești ierburi de leac: +1 poțiune.","You find healing herbs: +1 potion."]);}
  else if(tt>=4&&E.cls!=="sihastru"&&Math.random()<.12){const k=tt-4;E.raw=E.raw||[0,0,0,0,0];E.raw[k]+=2;lg(["Scoți din piatră: "+RAW[k][1][0]+".","You pry from the rock: "+RAW[k][1][1]+"."]);}
  save();rLb();}
function worldDo(k){const i=labT(),E=S.ex&&S.ex[i];if(i<0||!E)return;const top=wSt(i),W=world();if(top.dep>=1)return;
  if(k==="out"){top.out=1;top.wx=W.camp[0];top.wy=W.camp[1];wSee(top);lg(["Ieși pe poarta taberei, în ținut.","You walk out of the camp gate into the land."]);}
  else if(k==="camp"){top.out=0;lg(["Te întorci în târgul taberei.","You return to the market camp."]);}
  else if(k==="site"){const q=W.sites.findIndex(c=>c[0]===top.wx&&c[1]===top.wy);if(q<0||!top.out)return;top.out=0;top.site=q+1;top.dep=2;const n=labSt(i);n.s.x=1;n.s.y=1;sfx("ladder");lg(["Cobori în "+SITES[q+1][0][0]+".","You climb down into "+SITES[q+1][0][1]+"."]);}
  labF={j:-1,ward:0,stun:0,touched:false};save();rLb();}
function worldDraw(i){const cv=$("wcv");if(!cv)return;const top=wSt(i),W=world(),g=cv.getContext("2d"),c=cv.width/WW;if(!W.cv){W.cv=document.createElement("canvas");W.cv.width=cv.width;W.cv.height=cv.height;terrain(W.cv,W.seed);}
  g.drawImage(W.cv,0,0);g.font=Math.round(c*.8)+"px serif";g.textAlign="center";g.textBaseline="middle";
  for(let y=0;y<WH;y++)for(let x=0;x<WW;x++){if(top.ws[y*WW+x]!=="1"){g.fillStyle="rgba(9,8,7,.94)";g.fillRect(x*c,y*c,c+.5,c+.5);}else if(W.t[y*WW+x]===5){g.fillStyle="rgba(255,255,255,.16)";g.fillRect(x*c,y*c,c,c);}}
  g.strokeStyle="rgba(0,0,0,.18)";g.lineWidth=1;for(let x=1;x<WW;x++){g.beginPath();g.moveTo(x*c,0);g.lineTo(x*c,cv.height);g.stroke();}for(let y=1;y<WH;y++){g.beginPath();g.moveTo(0,y*c);g.lineTo(cv.width,y*c);g.stroke();}
  const ic=(x,y,s)=>{if(top.ws[y*WW+x]==="1")g.fillText(s,x*c+c/2,y*c+c/2+1);};ic(W.camp[0],W.camp[1],"⛺");W.sites.forEach(q=>ic(q[0],q[1],"🕳️"));
  g.fillStyle="#ffd84a";g.strokeStyle="#1a1208";g.lineWidth=2;g.beginPath();g.arc(top.wx*c+c/2,top.wy*c+c/2,c*.3,0,7);g.fill();g.stroke();g.textAlign="start";g.textBaseline="alphabetic";}
function worldHtml(i,E){const top=wSt(i),W=world(),at=W.sites.findIndex(c=>c[0]===top.wx&&c[1]===top.wy),home=top.wx===W.camp[0]&&top.wy===W.camp[1],fnd=W.sites.filter(c=>top.ws[c[1]*WW+c[0]]==="1").length;
  return`<div class="card"><h2>${L(["Ținutul din jurul taberei","The land around the camp"])}</h2>
  <p class="mut">${L(["Harta e un fractal crescut din sămânța evenimentului, aceeași pentru toate mesele. Atinge harta sau folosește săgețile ca să mergi câte un pas. În ținut se deschid cinci guri de adânc, fiecare cu regula ei și cu adâncuri de până la 120 de niveluri; din cinci în cinci niveluri păzește un Ecou, care lasă o pradă unică. Pădurea dă uneori ierburi de leac, dealurile și piscurile dau valori brute.","The map is a fractal grown from the event's seed, the same for every table. Tap the map or use the arrows to walk one step at a time. Five deep mouths open in the land, each with its own rule and depths of up to 120 levels; every fifth level is guarded by an Echo, which leaves a unique prize. The forest sometimes yields healing herbs; hills and peaks yield raw valuables."])}</p>
  <div id="lhud">${labHud(i)}</div><canvas id="wcv" width="${WW*24}" height="${WH*24}" style="width:100%;max-width:680px;border-radius:8px;cursor:pointer"></canvas>
  <div class="row lctl"><button ${HND.c("worldGo(-1,0)")} aria-label="${L(["Vest","West"])}">◀</button><button ${HND.c("worldGo(0,-1)")} aria-label="${L(["Nord","North"])}">▲</button><button ${HND.c("worldGo(0,1)")} aria-label="${L(["Sud","South"])}">▼</button><button ${HND.c("worldGo(1,0)")} aria-label="${L(["Est","East"])}">▶</button>
  ${home?`<button class="pri" ${HND.c("worldDo('camp')")}>⛺ ${L(["Intră în tabără","Enter the camp"])}</button>`:""}${at>=0?`<button class="pri" ${HND.c("worldDo('site')")}>🕳️ ${L(SITES[at+1][0])}</button>`:""}</div>
  ${at>=0?`<p><b>${L(SITES[at+1][0])}</b> — ${L(SITES[at+1][1])}</p>`:""}<p class="mut">${L(WTER[W.t[top.wy*WW+top.wx]])} · ${L(["guri de adânc găsite","deep mouths found"])}: ${fnd}/5${E.raft?" · 🛶":""}</p>
  ${labLog.map((q,k)=>`<div class="${k?"mut":""}">${esc(q)}</div>`).join("")}</div>`;}
function labCard(d){const i=labT();if(i<0)return;const st=labSt(i);if(!st.s)return;if(labFoe(i)<0)st.s.d=d;labMove("f");}
const labHud2=labHud;labHud=function(i){const E=S.ex[i],top=labSt(i).top,raw=E.raw||[];let x=`<span class="tag">📜 ${E.ct||0}</span>`;if(E.dk)x+=`<span class="tag">🗝 ${E.dk}</span>`;
  if(E.po)x+=`<span class="tag" style="border-color:var(--red)">☠ ${L(["venin","venom"])} ${E.po}</span>`;if(E.di)x+=`<span class="tag" style="border-color:var(--red)">🤒 ${L(["febră de roi","swarm fever"])}</span>`;
  if(E.ba||E.ga)x+=`<span class="tag">🛡 +${E.ba||0} · 🧤 +${E.ga||0}</span>`;if(E.we||E.ae)x+=`<span class="tag">ᚱ +${E.we||0} / +${E.ae||0}</span>`;if(raw.some(n=>n>0))x+=`<span class="tag">${RAW.map((q,k)=>raw[k]>0?q[0]+" "+raw[k]:"").filter(Boolean).join(" ")}</span>`;
  if(top.site>0&&top.dep>=1)x+=`<span class="tag">🕳️ ${L(SITES[top.site][0])}</span>`;return labHud2(i).replace(/<\/div>\s*$/,x+"</div>");};
const labPanel3=labPanel;labPanel=function(i){const st=labSt(i),E=S.ex[i];let h="";if(st.dep>=2){const{s,L:M}=st,j=labFoe(i);
    if(j>=0){const a=mStat(M.all[j],st.dep).ail;if(a)h+=`<span class="tag" style="border-color:var(--red)">${a===1?"☠ "+L(["veninos","venomous"]):"🤒 "+L(["poartă febră","fever-bearing"])}</span>`;if(E.wand&&E.wand[1]>0&&SPL[E.wand[0]])h+=`<button class="sm" ${HND.c("labAct('w')")}>🪄 ${L(SPL[E.wand[0]][0])} ×${E.wand[1]}</button>`;}
    else if(M.hatch&&s.x===M.hatch[0]&&s.y===M.hatch[1])h+=`<button class="pri sm" ${HND.c("labHatch()")}>🚪 ${L(["Deschide chepengul","Open the hatch"])} · 🗝 ${E.dk||0}</button>`;
    if(h)h=`<div class="row">${h}</div>`;}return h+labPanel3(i);};
const rLb2=rLb;rLb=function(){const i=labT(),E=i>=0&&S.ex&&S.ex[i];if(E&&!labB){const top=labSt(i).top;if(top.dep<1&&top.out){$("s-lb").innerHTML=worldHtml(i,E);worldDraw(i);
      $("wcv").onclick=e=>{const r=e.currentTarget.getBoundingClientRect(),tx=Math.floor((e.clientX-r.left)/r.width*WW)-top.wx,ty=Math.floor((e.clientY-r.top)/r.height*WH)-top.wy;if(tx||ty)Math.abs(tx)>=Math.abs(ty)?worldGo(Math.sign(tx),0):worldGo(0,Math.sign(ty));};return;}}
  rLb2();if(!E||labB)return;const dep=labSt(i).dep,gr=document.querySelector("#s-lb .grid");
  if(dep<1){if(gr)gr.insertAdjacentHTML("beforeend",campX(i,E));return;}
  const lab=document.querySelector("#s-lb .lab");if(!lab)return;const z=Math.max(14,Math.min(44,+S.mz||26));if(S.solo){const sd=lab.querySelector(".lside");if(sd)sd.style.display="none";}
  lab.insertAdjacentHTML("afterend",`<div class="row"><button class="sm" ${HND.c("S.bigmap=!S.bigmap;save();rLb()")}>🗺 ${L(["Hartă mare","Large map"])}</button>${S.bigmap?`<button class="sm" ${HND.c("S.mz=@0;save();rLb()",(z-4))} aria-label="${L(["Micșorează","Zoom out"])}">−</button><button class="sm" ${HND.c("S.mz=@0;save();rLb()",(z+4))} aria-label="${L(["Mărește","Zoom in"])}">+</button>`:""}
   <button class="sm" ${HND.c("S.solo=!S.solo;save();rLb()")}>${S.solo?L(["Patru vederi","Four views"]):L(["O singură vedere","Single view"])}</button><button class="sm" ${HND.c("S.card=!S.card;save();rLb()")}>🧭 ${L(["Mers pe puncte cardinale","Walk by compass points"])}</button>
   ${S.card?["N","E","S",L(["V","W"])].map((n,d)=>`<button class="sm" ${HND.c("labCard(@0)",d)}>${n}</button>`).join(""):""}</div>${S.bigmap?`<div style="overflow:auto"><canvas id="lmapB" width="${LW*z}" height="${LH*z}" style="border-radius:8px"></canvas></div>`:""}`);
  if(S.bigmap)labMap($("lmapB"),i);};
addEventListener("keydown",e=>{if(S.tab!=="lb"||!$("wcv")||/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName))return;const m={ArrowUp:[0,-1],w:[0,-1],ArrowDown:[0,1],s:[0,1],ArrowLeft:[-1,0],a:[-1,0],ArrowRight:[1,0],d:[1,0]}[e.key];if(m){e.preventDefault();worldGo(m[0],m[1]);}});

