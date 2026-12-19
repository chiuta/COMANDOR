/* ---------- v0.28 · Începutul: prolog propriu în cinci etape (celula, galeria, poteca, Clopotul, urcarea), cu scene 3D desenate pe canvas; restul jocului se deschide din el ---------- */
TABS.unshift("pr");T.ro.pr="Început";T.en.pr="Beginning";
(function(){const s=document.createElement("section");s.id="s-pr";const m=document.querySelector("main");m.insertBefore(s,m.firstChild);})();
const PW=17,PRU=[[],["nh"],["nh","lb","me"],["nh","lb","me","fi","tu"],["nh","lb","me","fi","tu","ca"]];
const PSTN=[["Celula","The cell"],["Galeria tăcută","The silent gallery"],["Poteca","The path"],["Clopotul","The Bell"],["Urcarea","The rising"],["Zorii","Dawn"]];
const PT={c0:["Întuneric. Un gând, apoi încă unul.","Darkness. One thought, then another."],c3:["Gândul prinde contur: pereți de piatră, o celulă sub pământ.","The thought takes shape: stone walls, a cell underground."],c5:["În colț respiră cineva.","Someone is breathing in the corner."],
 c8:["Silueta se ridică. «Eu leg lucruri. Pot să construiesc», spune Țesătoarea.","The figure rises. “I bind things. I can build,” says the Weaver."],out:["Ușa celulei nu a fost niciodată încuiată. Dincolo: o galerie tăcută, plină de licheni.","The cell door was never locked. Beyond it: a silent gallery, thick with lichen."],
 new:["O ființă urcată se strecoară în galerie: {1}.","An uplifted being slips into the gallery: {1}."],bind:["Țesătoarea le-a legat câte un fir de încheietură. «Ca să nu se piardă.»","The Weaver has tied a thread to each wrist. “So they do not get lost.”"],
 fir:["Firul de întoarcere e gata. Poteca de afară te așteaptă.","The return thread is ready. The path outside awaits."],go:["Pleci pe potecă cu {1} merinde.","You set out on the path with {1} provisions."],back:["Te întorci în galerie și descarci sacul.","You return to the gallery and unload the bag."],
 fall:["Cazi fără putere. Te trezești în galerie, cu sacul gol.","You collapse. You wake in the gallery with an empty bag."],foe:["Îți iese în cale: {1}.","In your way: {1}."],win:["Ai învins: {1}.","You have defeated: {1}."],flee:["Scapi cu fuga.","You get away."],
 post:["Avanpostul părăsit e al tău: aici îți refaci merindele.","The abandoned outpost is yours: here you restock provisions."],grot:["În grotă găsești cioburi și fier negru.","In the grotto you find shards and black iron."],
 fil:["Filonul de cioburi e liber: galeria primește cioburi la fiecare tură.","The shard seam is free: the gallery receives shards every turn."],vein:["Vâna de fier negru e liberă: galeria primește fier negru la fiecare tură.","The black-iron vein is free: the gallery receives black iron every turn."],
 bell:["Sub stâncă stă un clopot de metal cât o casă, cu gura în sus. «Cu ăsta se urcă», spune Țesătoarea.","Under the rock sits a metal bell the size of a house, mouth upward. “This is how one rises,” says the Weaver."],
 hull:["Carcasa Clopotului e mai groasă.","The Bell's shell is thicker."],eng:["Suflul Clopotului e mai puternic.","The Bell's breath is stronger."],crash:["Clopotul cade înapoi în groapă. Carcasa a pierdut o placă.","The Bell falls back into its pit. The shell has lost a plate."],up:["Clopotul trece de nori.","The Bell passes the clouds."]};
const PEP=[["Sus, deasupra norilor, Clopotul nu se oprește. Jos, cei pe care i-ai adunat în cuiburi trag de fire ca tu să urci.","High above the clouds the Bell does not stop. Below, those you gathered into the nests pull on their threads so that you may rise."],
 ["Abia acum auzi cum îi spune Țesătoarea Clopotului: ancoră. Și cum îți spune ție: Comandante.","Only now do you hear what the Weaver calls the Bell: anchor. And what she calls you: Commander."],
 ["Au trecut treizeci de ani. Galeria a devenit tabără, firele au devenit lesă, iar tu ești Varkas Fier-Negru.","Thirty years have passed. The gallery has become a camp, the threads have become a leash, and you are Varkas Black-Iron."],
 ["Mâine în zori vrei să urci din nou, sub zidurile Thalmarei. De data aceasta, cei legați stau la mese, iar hotărârea e a lor.","Tomorrow at dawn you mean to rise again, under the walls of Thalmara. This time the bound sit at the tables, and the decision is theirs."]];
const PFOE=[[["un cârd de șobolani urcați","a pack of uplifted rats"],5,1],[["un paznic rătăcit","a stray warden"],10,2],[["un copoi de fier","an iron hound"],17,3],[["Păzitorul Clopotului","the Keeper of the Bell"],28,4]];
const PRN={l:["licheni","lichen"],h:["hrană","food"],t:["fire","threads"],c:["cioburi","shards"],a:["fier negru","black iron"]},PRI={l:"🌿",h:"🍖",t:"🧵",c:"🪞",a:"⚙"};
const PB={pl:[["Plasă","Net"],n=>({l:10+5*n}),10],cu:[["Cuib","Nest"],n=>({l:25+15*n}),8],us:[["Uscătorie","Drying rack"],()=>({l:60,t:5}),1],at:[["Atelier","Workshop"],()=>({l:80,t:15,c:10}),1],fo:[["Forjă","Forge"],()=>({l:100,c:40}),1]};
const PC={fir:[["Fir de întoarcere","Return thread"],{t:30},1],bu:[["Traistă","Satchel"],{t:15},3],su:[["Suliță de ciob","Shard spear"],{c:20,l:10},1],pt:[["Platoșă de cioburi","Shard cuirass"],{c:30,t:10},1],la:[["Lamă de fier negru","Black-iron blade"],{a:15},1]};
const PWK={cu:["culegători","gatherers"],pl:["plăsari","netters"],ci:["cioplitori","carvers"],to:["topitori","smelters"]};
const PLM=[["avanpost părăsit","abandoned outpost"],["grotă","grotto"],["filon de cioburi","shard seam"],["vână de fier negru","black-iron vein"],["Clopotul","the Bell"]];
let PASC=null,PMAP=null,PSIG="";
const prOn=()=>!!S.pr&&S.pr.st<5&&!S.pr.skip;
function prNew(){return{st:0,cl:0,f:0,r:{l:0,h:0,t:0,c:0,a:0},b:{pl:0,cu:0,us:0,at:0,fo:0},pop:0,w:{cu:0,pl:0,ci:0,to:0},it:{fir:0,bu:0,su:0,pt:0,la:0},x:null,seen:"",ld:{},hull:0,eng:0,log:[["c0",""]],cd:{},n:0,seed:1+Math.floor(Math.random()*1e9),skip:false};}
const clean5=clean;clean=function(){const p=S.pr,fresh=!p||typeof p!=="object";clean5();const d=prNew(),num=(v,a,b)=>Math.max(a,Math.min(b,Math.round(+v)||0));
  if(fresh){S.pr=d;if(S.players.length)S.pr.skip=true;else S.tab="pr";return;}
  const q={st:num(p.st,0,5),cl:num(p.cl,0,10),f:num(p.f,0,65535),pop:num(p.pop,0,24),hull:num(p.hull,0,10),eng:num(p.eng,0,5),n:num(p.n,0,1e9),seed:num(p.seed,1,1e9),skip:!!p.skip,r:{},b:{},w:{},it:{},cd:{},ld:{}};
  for(const k in d.r)q.r[k]=num((p.r||{})[k],0,99999);for(const k in d.b)q.b[k]=num((p.b||{})[k],0,PB[k][2]);for(const k in d.w)q.w[k]=num((p.w||{})[k],0,24);for(const k in d.it)q.it[k]=num((p.it||{})[k],0,PC[k][2]);
  q.log=(Array.isArray(p.log)?p.log:[]).filter(e=>Array.isArray(e)&&PT[e[0]]).slice(0,12).map(e=>[e[0],String(e[1]==null?"":e[1]).slice(0,60)]);
  q.seen=typeof p.seen==="string"&&p.seen.length===PW*PW&&/^[01]+$/.test(p.seen)?p.seen:"";
  Object.keys(p.ld&&typeof p.ld==="object"?p.ld:{}).slice(0,20).forEach(k=>{if(/^\d$/.test(k))q.ld[k]=1;});
  const x=p.x,bg=(x&&x.bag)||{};q.x=x&&typeof x==="object"?{x:num(x.x,0,PW-1),y:num(x.y,0,PW-1),pv:num(x.pv,0,60),hp:num(x.hp,1,40),bag:{t:num(bg.t,0,999),c:num(bg.c,0,999),a:num(bg.a,0,999)},fo:x.fo&&typeof x.fo==="object"&&PFOE[num(x.fo.k,0,3)]?{k:num(x.fo.k,0,3),hp:num(x.fo.hp,1,60),lm:num(x.fo.lm,-1,9)}:null}:null;
  if(S.players.length&&q.st<5)q.skip=true;S.pr=q;};
const nav2=nav;nav=function(){nav2();if(prOn()&&!S.lean){const ok=new Set(["pr","ab"].concat(PRU[S.pr.st]||[]));[...$("nav").children].forEach((b,k)=>{if(!ok.has(TABS[k]))b.style.display="none";});}};
const render2=render;render=function(){if(S.tab!=="pr")return render2();ambient();if($("sndb"))$("sndb").textContent=S.snd?"🔊":"🔈";nav();rPr();};
function prSkip(){S.pr.skip=true;S.pr.x=null;PASC=null;S.tab="ev";save();render();}
function prAgain(){S.pr=prNew();PASC=null;PMAP=null;S.tab="pr";save();render();}
function plog(k,a){S.pr.log.unshift([k,a==null?"":String(a)]);S.pr.log=S.pr.log.slice(0,12);}
const plTxt=e=>{let a=e[1];if(e[0]==="new")a=nhBy(a)?nm(nhBy(a)):"?";else if(e[0]==="foe"||e[0]==="win")a=PFOE[+a]?L(PFOE[+a][0]):"?";return L(PT[e[0]]).replace("{1}",a);};
const cdOn=k=>(S.pr.cd[k]||0)>Date.now(),cdSet=(k,s)=>{S.pr.cd[k]=Date.now()+s*1000;};
const pCost=c=>Object.keys(c).map(k=>c[k]+" "+L(PRN[k])).join(", "),pCan=c=>Object.keys(c).every(k=>S.pr.r[k]>=c[k]);
function pPay(c){if(!pCan(c))return false;Object.keys(c).forEach(k=>{S.pr.r[k]-=c[k];});return true;}
const pFree=()=>S.pr.pop-Object.values(S.pr.w).reduce((a,v)=>a+v,0),pHp=()=>14+6*S.pr.it.pt,pAtk=()=>S.pr.it.la?7:S.pr.it.su?4:2,pCap=()=>20+10*S.pr.it.bu;
function prDone(){save();if(S.tab==="pr")prBody();}
/* --- etapa 1: celula --- */
function prThink(){const p=S.pr;if(cdOn("th"))return;cdSet("th",S.pr.st?1:2.5);p.cl=Math.min(10,p.cl+1);[[3,1,"c3"],[5,2,"c5"],[8,4,"c8"]].forEach(q=>{if(p.cl>=q[0]&&!(p.f&q[1])){p.f|=q[1];plog(q[2]);}});sfx("step");prDone();}
function prOut(){const p=S.pr;if(p.st!==0||!(p.f&4))return;p.st=1;plog("out");save();render();}
/* --- etapa 2: galeria --- */
function prGather(){const p=S.pr;if(p.st<1||cdOn("ga"))return;cdSet("ga",4);p.r.l+=10;prDone();}
function prNets(){const p=S.pr;if(p.st<1||!p.b.pl||cdOn("ne"))return;cdSet("ne",6);for(let k=0;k<p.b.pl;k++){p.r.h+=2;if(Math.random()<.3)p.r.t++;if(Math.random()<.15)p.r.c++;}prDone();}
const pbOk=k=>k==="us"?S.pr.b.cu>0:k==="at"?S.pr.b.us>0:k==="fo"?S.pr.b.at>0:true;
function prBuild(k){const p=S.pr,d=PB[k];if(p.st<1||!d||!pbOk(k)||p.b[k]>=d[2]||!pPay(d[1](p.b[k])))return;p.b[k]++;sfx("door");prDone();}
function prWork(k,dv){const p=S.pr;if(!PWK[k])return;if(dv>0&&pFree()<1)return;if(dv<0&&p.w[k]<1)return;if(k==="ci"&&!p.b.at||k==="to"&&!p.b.fo)return;p.w[k]+=dv;prDone();}
function prCraft(k){const p=S.pr,d=PC[k];if(!d||!p.b.at||p.it[k]>=d[2]||(k==="la"&&!p.b.fo)||!pPay(d[1]))return;p.it[k]++;if(k==="fir"&&p.st<2){p.st=2;plog("fir");save();return render();}prDone();}
function prProd(){const p=S.pr,r=p.r,w=p.w;r.l+=2*w.cu;const np=Math.min(w.pl,p.b.pl*2);r.h+=np*(p.b.us?2:1);for(let k=0;k<np;k++)if(Math.random()<.25)r.t++;
  for(let k=0;k<w.ci;k++)if(r.l>=2){r.l-=2;r.c++;}for(let k=0;k<w.to;k++)if(r.c>=3&&r.l>=2){r.c-=3;r.l-=2;r.a++;}
  const lm=prMap();lm.forEach((m,i)=>{if(!p.ld[i])return;if(m.k===2)r.c+=3;if(m.k===3)r.a++;});
  if(p.pop<3*p.b.cu&&p.cl>=4&&Math.random()<.3){p.pop++;plog("new",NH[Math.floor(Math.random()*NH.length)][0]);}
  if(p.pop>=6&&!(p.f&16)){p.f|=16;plog("bind");}}
function prTick(){if(!prOn())return;const p=S.pr;p.n++;if(p.n%15===0&&p.cl>0)p.cl--;if(p.st>=1&&p.n%3===0)prProd();if(p.n%10===0)save();
  if(S.tab==="pr"&&!PASC&&$("prb")){const sig=JSON.stringify([p.r,p.pop,p.cl,p.st,p.log[0],["th","ga","ne"].map(cdOn)]);if(sig!==PSIG)prBody();}}
/* --- etapa 3: poteca --- */
function prMap(){const p=S.pr;if(PMAP&&PMAP.seed===p.seed)return PMAP.lm;const r=rng(hash("prmap"+p.seed)),used=new Set(["8,8"]),lm=[];
  [[0,2,3],[0,4,5],[0,6,7],[1,3,4],[1,5,7],[2,3,5],[3,5,7],[4,7,8]].forEach(q=>{for(let n=0;n<400;n++){const x=Math.floor(r()*PW),y=Math.floor(r()*PW),d=Math.max(Math.abs(x-8),Math.abs(y-8));if(d>=q[1]&&d<=q[2]&&!used.has(x+","+y)){used.add(x+","+y);lm.push({x,y,k:q[0]});return;}}lm.push({x:8+q[2],y:8,k:q[0]});});
  PMAP={seed:p.seed,lm};return lm;}
const pTer=(x,y)=>hash("ter"+S.pr.seed+"-"+x+"-"+y)%3,pHt=(x,y)=>hash("ht"+S.pr.seed+"-"+x+"-"+y)%5;
function pSee(x,y){const p=S.pr,a=(p.seen||"0".repeat(PW*PW)).split("");for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const nx=x+dx,ny=y+dy;if(nx>=0&&ny>=0&&nx<PW&&ny<PW)a[ny*PW+nx]="1";}p.seen=a.join("");}
function prGo(){const p=S.pr;if(p.st<2||p.x||p.r.h<10)return;const pv=Math.min(p.r.h,pCap());p.r.h-=pv;p.x={x:8,y:8,pv,hp:pHp(),bag:{t:0,c:0,a:0},fo:null};pSee(8,8);plog("go",pv);prDone();}
function prHome(k){const p=S.pr,x=p.x;if(!x)return;if(k!=="fall"){p.r.t+=x.bag.t;p.r.c+=x.bag.c;p.r.a+=x.bag.a;p.r.h+=x.pv;}p.x=null;plog(k==="fall"?"fall":"back");prDone();}
function prThread(){const x=S.pr.x;if(!x||x.fo)return;x.pv=Math.floor(x.pv/2);prHome();}
function prStep(dx,dy){const p=S.pr,x=p.x;if(!x||x.fo)return;const nx=x.x+dx,ny=x.y+dy;if(nx<0||ny<0||nx>=PW||ny>=PW)return;if(x.pv<1)return prHome("fall");x.pv--;x.x=nx;x.y=ny;pSee(nx,ny);sfx("step");
  if(nx===8&&ny===8)return prHome();const lm=prMap(),i=lm.findIndex(m=>m.x===nx&&m.y===ny),d=Math.max(Math.abs(nx-8),Math.abs(ny-8));
  if(i>=0){if(p.ld[i]){if(lm[i].k===0){x.pv=Math.max(x.pv,pCap());x.hp=pHp();}}else{const k=[1,d>4?2:1,1,2,3][lm[i].k];x.fo={k,hp:PFOE[k][1],lm:i};plog("foe",k);}}
  else if(Math.random()<.1+(pTer(nx,ny)===2?.06:0)){const k=d<3?0:d<6?1:2;x.fo={k,hp:PFOE[k][1],lm:-1};plog("foe",k);}prDone();}
function prHit(){const p=S.pr,x=p.x;if(!x||!x.fo)return;const fo=x.fo;fo.hp-=pAtk()+dd(2)-1;sfx("hit");
  if(fo.hp<=0){plog("win",fo.k);x.fo=null;if(fo.lm<0){x.bag.t+=dd(3);x.bag.c+=dd(4)*(fo.k+1);}else{const m=prMap()[fo.lm];p.ld[fo.lm]=1;
      if(m.k===0){x.pv=Math.max(x.pv,pCap());x.hp=pHp();plog("post");}else if(m.k===1){x.bag.c+=15;x.bag.a+=5;plog("grot");}else if(m.k===2)plog("fil");else if(m.k===3)plog("vein");else{plog("bell");if(p.st<3){p.st=3;save();return render();}}}return prDone();}
  x.hp-=PFOE[fo.k][2]+dd(2)-1;if(x.hp<=0)return prHome("fall");prDone();}
function prFlee(){const x=S.pr.x;if(!x||!x.fo)return;if(Math.random()<.5){const k=x.fo.k;x.fo=null;plog("flee");return prDone();}x.hp-=PFOE[x.fo.k][2];if(x.hp<=0)return prHome("fall");prDone();}
/* --- etapa 4 și 5: Clopotul și urcarea --- */
function prBell(k){const p=S.pr;if(p.st<3)return;if(k==="h"&&p.hull<10&&pPay({a:8})){p.hull++;plog("hull");}else if(k==="e"&&p.eng<5&&pPay({a:6,t:10})){p.eng++;plog("eng");}prDone();}
function prLaunch(dice){const p=S.pr;if(p.st<3||p.hull<3||p.x)return;p.st=4;if(dice||matchMedia("(prefers-reduced-motion:reduce)").matches){save();return prAscEnd(Math.random()<Math.min(.95,.3+p.hull*.05+p.eng*.06));}
  PASC={t:0,px:0,py:0,tx:0,ty:0,hull:p.hull,db:[],last:0,hit:0};save();render();}
function prAscEnd(ok){const p=S.pr;PASC=null;if(ok){p.st=5;plog("up");sfx("win");}else{p.hull=Math.max(0,p.hull-1);plog("crash");}save();render();}
function prAscIn(dx,dy){if(!PASC)return;PASC.tx=Math.max(-1,Math.min(1,PASC.tx+dx*.4));PASC.ty=Math.max(-1,Math.min(1,PASC.ty+dy*.4));}
addEventListener("keydown",e=>{if(S.tab!=="pr"||/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName))return;const m={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[e.key];if(!m)return;if(PASC){prAscIn(m[0],-m[1]);e.preventDefault();}else if(S.pr&&S.pr.x&&!S.pr.x.fo){prStep(m[0],m[1]);e.preventDefault();}});
/* --- desen 3D: proiecție în perspectivă, fețe sortate după adâncime, umbrire plată --- */
function p3(cv,faces,yaw,pit,dist,glow){const g=cv.getContext("2d"),W=cv.width,H=cv.height,cy=Math.cos(yaw),sy=Math.sin(yaw),cp=Math.cos(pit),sp=Math.sin(pit),f=H*1.15;
  const tr=p=>{const x=p[0]*cy-p[2]*sy,z=p[0]*sy+p[2]*cy,y=p[1]*cp+z*sp;return[x,y,-p[1]*sp+z*cp+dist];},out=[];
  faces.forEach(F=>{const q=F.p.map(tr);if(q.some(v=>v[2]<.4))return;const zc=q.reduce((a,v)=>a+v[2],0)/q.length,ux=q[1][0]-q[0][0],uy=q[1][1]-q[0][1],uz=q[1][2]-q[0][2],vx=q[2][0]-q[0][0],vy=q[2][1]-q[0][1],vz=q[2][2]-q[0][2];
    const nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx,lam=Math.abs(nx*.35+ny*.8-nz*.48)/(Math.hypot(nx,ny,nz)||1);out.push({q,zc,sh:F.e?1:(.3+.7*lam)*glow*Math.max(.2,1-zc/(dist*2.4)),c:F.c});});
  out.sort((a,b)=>b.zc-a.zc);out.forEach(o=>{g.beginPath();o.q.forEach((v,k)=>{const X=W/2+v[0]/v[2]*f,Y=H*.56-v[1]/v[2]*f;k?g.lineTo(X,Y):g.moveTo(X,Y);});g.closePath();g.fillStyle="rgb("+o.c.map(v=>Math.min(255,Math.round(v*o.sh))).join(",")+")";g.fill();});
  return p=>{const v=tr(p);return[W/2+v[0]/v[2]*f,H*.56-v[1]/v[2]*f,v[2]];};}
function pBox(x,y,z,w,h,d,c,e){const a=x-w/2,b=x+w/2,s=z-d/2,t=z+d/2,u=y+h,F=p=>({p,c,e});return[F([[a,y,s],[b,y,s],[b,u,s],[a,u,s]]),F([[b,y,s],[b,y,t],[b,u,t],[b,u,s]]),F([[b,y,t],[a,y,t],[a,u,t],[b,u,t]]),F([[a,y,t],[a,y,s],[a,u,s],[a,u,t]]),F([[a,u,s],[b,u,s],[b,u,t],[a,u,t]])];}
function pPyr(x,y,z,w,h,c,e){const a=x-w/2,b=x+w/2,s=z-w/2,t=z+w/2,T=[x,y+h,z],F=p=>({p,c,e});return[F([[a,y,s],[b,y,s],T]),F([[b,y,s],[b,y,t],T]),F([[b,y,t],[a,y,t],T]),F([[a,y,t],[a,y,s],T])];}
function pGlow(g,X,Y,R,col){const gr=g.createRadialGradient(X,Y,0,X,Y,R);gr.addColorStop(0,col);gr.addColorStop(1,"rgba(0,0,0,0)");g.fillStyle=gr;g.beginPath();g.arc(X,Y,R,0,7);g.fill();}
function pBellF(x,y,z,s,hull){const pf=[[0,.2],[.3,.6],[.9,.85],[1.6,1]],F=[],N=10;for(let k=0;k<N;k++){const a0=k/N*6.2832,a1=(k+1)/N*6.2832;for(let j=0;j<pf.length-1;j++){const P=(a,q)=>[x+Math.cos(a)*q[1]*s,y+q[0]*s,z+Math.sin(a)*q[1]*s];F.push({p:[P(a0,pf[j]),P(a1,pf[j]),P(a1,pf[j+1]),P(a0,pf[j+1])],c:k<hull?[200,175,105]:[78,72,66]});}}return F;}
function scCell(cv,t){const p=S.pr,g=cv.getContext("2d"),F=[{p:[[-3,0,-5],[3,0,-5],[3,0,3],[-3,0,3]],c:[92,80,66]},{p:[[-3,0,3],[3,0,3],[3,3,3],[-3,3,3]],c:[104,92,78]},{p:[[-3,0,-5],[-3,0,3],[-3,3,3],[-3,3,-5]],c:[86,76,64]},{p:[[3,0,3],[3,0,-5],[3,3,-5],[3,3,3]],c:[86,76,64]},{p:[[-3,3,-5],[3,3,-5],[3,3,3],[-3,3,3]],c:[60,52,44]},
   {p:[[-.6,0,2.97],[.6,0,2.97],[.6,2,2.97],[-.6,2,2.97]],c:p.f&4?[150,125,70]:[40,34,28],e:!!(p.f&4)}];
  if(p.cl>=5||p.f&2)F.push(...pPyr(2,0,1.8,.7,p.f&4?1.7:.9,[150,118,84]));const pj=p3(cv,F,Math.sin(t*.4)*.18,.1,6.2,.06+p.cl*.12),o=pj([0,1.15+Math.sin(t*1.7)*.05,0]);pGlow(g,o[0],o[1],14+p.cl*9,"rgba(255,214,130,"+(.25+p.cl*.07)+")");}
function scCamp(cv,t){const p=S.pr,g=cv.getContext("2d"),F=[],N=8;for(let k=0;k<N;k++){const a=k/N*6.2832,b=(k+1)/N*6.2832;F.push({p:[[0,0,0],[Math.cos(a)*5.2,0,Math.sin(a)*5.2],[Math.cos(b)*5.2,0,Math.sin(b)*5.2]],c:k%2?[62,74,52]:[56,68,50]});}
  for(let k=0;k<p.b.cu;k++){const a=k/8*6.2832+.4,x=Math.cos(a)*3.6,z=Math.sin(a)*3.6;F.push(...pBox(x,0,z,.9,.55,.9,[128,100,64]),...pPyr(x,.55,z,1.05,.55,[150,112,60]));}
  for(let k=0;k<p.b.pl;k++){const a=k/10*6.2832,x=Math.cos(a)*1.9,z=Math.sin(a)*1.9;F.push({p:[[x-.3,.06,z-.3],[x+.3,.06,z-.3],[x+.3,.06,z+.3],[x-.3,.06,z+.3]],c:[96,120,134]});}
  if(p.b.us)F.push(...pBox(-4.3,0,-1.2,.5,.9,1.3,[120,96,70]));if(p.b.at)F.push(...pBox(4.3,0,1,1.2,.8,1,[116,116,128]));if(p.b.fo)F.push(...pBox(-1.2,0,4.4,1,.7,1,[90,70,60]),...pBox(-1.2,.7,4.4,.5,.3,.5,[235,130,45],true));
  F.push(...pBox(1.6,0,-4.5,1.2,1,.6,[34,30,26]));if(p.st>=3)F.push(...pBellF(0,p.st===5?2.2+Math.sin(t)*.2:0,0,1,p.hull));
  const pj=p3(cv,F,t*.16,.5,12.5,p.st===5?1.3:.8+p.cl*.04);for(let k=0;k<p.pop;k++){const a=t*(.12+k%3*.05)+k*1.7,rr=2.4+(k%4)*.55,o=pj([Math.cos(a)*rr,.15,Math.sin(a)*rr]);g.fillStyle=p.f&16?"#e8c060":"#f3ead8";g.beginPath();g.arc(o[0],o[1],Math.max(1.5,14/o[2]),0,7);g.fill();
    if(p.f&16){const c=pj([0,.3,0]);g.strokeStyle="rgba(232,192,96,.25)";g.beginPath();g.moveTo(o[0],o[1]);g.lineTo(c[0],c[1]);g.stroke();}}
  if(p.b.fo){const o=pj([-1.2,1,4.4]);pGlow(g,o[0],o[1],40/o[2]*6,"rgba(255,140,50,.35)");}}
function scMap(cv,t){const p=S.pr,x=p.x,g=cv.getContext("2d"),F=[],lm=prMap(),col=[[74,98,58],[104,92,54],[112,106,100]],lc=[[170,150,110],[120,90,150],[150,190,205],[70,70,84],[215,185,105]];
  for(let dy=-4;dy<=4;dy++)for(let dx=-4;dx<=4;dx++){const cx=x.x+dx,cy=x.y+dy;if(cx<0||cy<0||cx>=PW||cy>=PW)continue;const seen=p.seen[cy*PW+cx]==="1",h=seen?.1+pHt(cx,cy)*.12:.04;F.push(...pBox(dx,0,-dy,.96,h,.96,seen?col[pTer(cx,cy)]:[26,23,20]));
    if(!seen)continue;if(cx===8&&cy===8)F.push(...pPyr(dx,h,-dy,.6,.7,[217,164,65],true));const i=lm.findIndex(m=>m.x===cx&&m.y===cy);if(i>=0)F.push(...pBox(dx,h,-dy,.34,lm[i].k===4?1.5:.9,.34,p.ld[i]?[111,174,92]:lc[lm[i].k],lm[i].k===4));}
  F.push(...pPyr(0,.1+pHt(x.x,x.y)*.12,0,.45,.8+Math.sin(t*3)*.05,[245,235,215],true));if(x.fo)F.push(...pPyr(.0,.1+pHt(x.x,x.y)*.12,.75,.5,.9,[200,80,60],true));p3(cv,F,Math.sin(t*.3)*.22,.85,8.2,1.3);}
function scAsc(cv,ts){const A=PASC,p=S.pr,g=cv.getContext("2d"),W=cv.width,H=cv.height,dt=A.last?Math.min(.06,ts-A.last):0;A.last=ts;A.t+=dt;const sp=(1.1+p.eng*.3)*dt;A.px+=Math.max(-sp,Math.min(sp,A.tx-A.px));A.py+=Math.max(-sp,Math.min(sp,A.ty-A.py));
  if(Math.random()<dt*(1.3+A.t*.07))A.db.push({x:Math.random()*2-1,y:Math.random()*2-1,z:12,s:.12+Math.random()*.1});const k=Math.min(1,A.t/30);g.fillStyle="rgb("+[40-34*k,52-44*k,86-66*k].map(Math.round).join(",")+")";g.fillRect(0,0,W,H);
  for(let n=0;n<60;n++){const z=.6+((hash("st"+n)%60)/10+6-(A.t*(1+n%3*.5))%6)%6,X=W/2+((hash("sx"+n)%200)/100-1-A.px*.3)/z*W,Y=H/2-((hash("sy"+n)%200)/100-1-A.py*.3)/z*H;g.fillStyle="rgba(255,255,255,"+(.4+k*.5)+")";g.fillRect(X,Y,2.5,2.5);}
  A.db.forEach(d=>{d.z-=dt*(5+A.t*.12);});A.db.sort((a,b)=>b.z-a.z);A.db=A.db.filter(d=>{if(d.z>.7){const X=W/2+(d.x-A.px)/d.z*W*.5,Y=H/2-(d.y-A.py)/d.z*H*.5,s=d.s/d.z*W*.5,v=Math.round(150-d.z*8);g.fillStyle="rgb("+v+","+Math.round(v*.85)+","+Math.round(v*.7)+")";g.beginPath();g.moveTo(X-s,Y-s*.6);g.lineTo(X+s*.7,Y-s);g.lineTo(X+s,Y+s*.5);g.lineTo(X-s*.4,Y+s);g.closePath();g.fill();return true;}
    if(Math.abs(d.x-A.px)<.24+d.s&&Math.abs(d.y-A.py)<.24+d.s){A.hull--;A.hit=.3;sfx("hit");}return false;});
  if(A.hit>0){A.hit-=dt;g.fillStyle="rgba(200,80,60,"+A.hit+")";g.fillRect(0,0,W,H);}g.strokeStyle="#d9a441";g.lineWidth=3;g.beginPath();g.moveTo(W/2-40,H/2+24);g.lineTo(W/2-26,H/2-22);g.lineTo(W/2+26,H/2-22);g.lineTo(W/2+40,H/2+24);g.closePath();g.stroke();
  g.fillStyle="#d9a441";g.fillRect(10,H-14,(W-20)*Math.min(1,A.t/35),6);g.font="bold 16px Georgia";g.fillText("▮".repeat(Math.max(0,A.hull)),10,22);if(A.hull<=0)return prAscEnd(false);if(A.t>=35)return prAscEnd(true);}
function prDraw(cv,t){const g=cv.getContext("2d");if(PASC)return scAsc(cv,t);pSky(g,cv,t);const p=S.pr;if(p.x)scMap(cv,t);else if(p.st===0)scCell(cv,t);else scCamp(cv,t);}
let PRAF=0;
function prLoop(){if(PRAF)return;const rm=matchMedia("(prefers-reduced-motion:reduce)").matches;const fr=ts=>{PRAF=0;const cv=$("prcv");if(S.tab!=="pr"||!cv)return;try{prDraw(cv,rm&&!PASC?0:ts/1000);}catch(e){}if(!rm||PASC)PRAF=requestAnimationFrame(fr);};PRAF=requestAnimationFrame(fr);}
/* --- afișaj --- */
function rPr(){const el=$("s-pr");if(!$("prcv")){el.innerHTML=`<div class="card"><h2 id="prh"></h2><canvas id="prcv" width="640" height="360" role="img" style="width:100%;max-width:640px;display:block;margin:0 auto .6rem;border-radius:8px;background:#060504;touch-action:none"></canvas><div id="prb"></div></div>`;
    $("prcv").onpointermove=e=>{if(!PASC||!e.buttons&&e.pointerType==="mouse")return;const r=e.target.getBoundingClientRect();PASC.tx=(e.clientX-r.left)/r.width*2-1;PASC.ty=-((e.clientY-r.top)/r.height*2-1);};}prBody();prLoop();}
function prBody(){const p=S.pr,x=p.x,B=(k,lbl,fn,cls,off)=>`<button class="${cls||""}" ${off||k&&cdOn(k)?"disabled":""} ${fn}>${lbl}</button>`;PSIG=JSON.stringify([p.r,p.pop,p.cl,p.st,p.log[0],["th","ga","ne"].map(cdOn)]);
  $("prh").textContent=L(PSTN[Math.min(5,p.st)]);$("prcv").setAttribute("aria-label",L(PSTN[Math.min(5,p.st)]));let h="";
  const res=()=>`<div class="row">${Object.keys(PRN).map(k=>`<span class="tag">${PRI[k]} ${L(PRN[k])}: <b>${p.r[k]}</b></span>`).join("")}</div>`,log=`<div class="mut" aria-live="polite">${p.log.slice(0,6).map((e,k)=>`<p style="margin:.2rem 0;opacity:${1-k*.14}">${esc(plTxt(e))}</p>`).join("")}</div>`;
  if(p.st>=5){h=PEP.map(q=>`<p>${L(q)}</p>`).join("")+`<div class="row"><button class="pri" ${HND.c("go('ev')")}>${L(["Începe seara","Begin the night"])}</button><button class="sm" ${HND.c("prAgain()")}>${L(["Reia începutul","Play the beginning again"])}</button></div>`;}
  else if(PASC){h=`<p>${L(["Ferește Clopotul de sfărâmături până trece de nori. Trage cu degetul pe imagine sau folosește săgețile.","Keep the Bell clear of the debris until it passes the clouds. Drag a finger over the picture or use the arrows."])}</p><div class="row" style="justify-content:center">${B("","◀",HND.c("prAscIn(-1,0)"))}${B("","▲",HND.c("prAscIn(0,1)"))}${B("","▼",HND.c("prAscIn(0,-1)"))}${B("","▶",HND.c("prAscIn(1,0)"))}</div>`;}
  else if(x){h=`<div class="row"><span class="tag">🥖 ${L(["merinde","provisions"])}: <b>${x.pv}</b></span><span class="tag">❤ ${L(["viață","life"])}: <b>${x.hp}</b>/${pHp()}</span><span class="tag">🎒 ${PRI.t}${x.bag.t} ${PRI.c}${x.bag.c} ${PRI.a}${x.bag.a}</span></div>`;
    if(x.fo)h+=`<p class="warn">${esc(L(PFOE[x.fo.k][0]))} · ❤ ${x.fo.hp}</p><div class="row">${B("",L(["Lovește","Strike"]),HND.c("prHit()"),"pri")}${B("",L(["Fugi","Flee"]),HND.c("prFlee()"))}</div>`;
    else h+=`<div class="row" style="justify-content:center">${B("","◀",HND.c("prStep(-1,0)"))}${B("","▲",HND.c("prStep(0,-1)"))}${B("","▼",HND.c("prStep(0,1)"))}${B("","▶",HND.c("prStep(1,0)"))}${B("","🧵 "+L(["Trage de firul de întoarcere","Pull the return thread"]),HND.c("prThread()"),"sm")}</div>
     <p class="mut">${L(["Fiecare pas costă o merindă. Piramida aurie e galeria; stâlpii sunt locuri de cercetat, iar cei verzi sunt deja ai tăi. Firul te duce acasă, dar pierzi jumătate din merinde.","Each step costs one provision. The golden pyramid is the gallery; the pillars are places to explore, and the green ones are already yours. The thread takes you home, but you lose half your provisions."])}</p>`;
    h+=log;}
  else{h=`<div class="row">${B("th","💭 "+L(["Adună-ți gândul","Gather your thought"]),HND.c("prThink()"),"pri")}<span class="tag">${L(["limpezime","clarity"])}: ${"●".repeat(p.cl)}${"○".repeat(10-p.cl)}</span>${p.st===0&&p.f&4?B("","🚪 "+L(["Ieși în galerie","Go out into the gallery"]),HND.c("prOut()"),"pri"):""}</div>`;
    if(p.st>=1){h+=res()+`<div class="row">${B("ga","🌿 "+L(["Culege licheni","Gather lichen"]),HND.c("prGather()"))}${p.b.pl?B("ne","🕸 "+L(["Verifică plasele","Check the nets"]),HND.c("prNets()")):""}${p.st>=2?B("","🥾 "+L(["Pleacă pe potecă","Set out on the path"])+" ("+Math.min(p.r.h,pCap())+"/"+pCap()+")",HND.c("prGo()"),"pri",p.r.h<10):""}</div>`;
      if(p.st>=2&&p.r.h<10)h+=`<p class="mut">${L(["Pentru potecă îți trebuie cel puțin 10 hrană.","The path needs at least 10 food."])}</p>`;
      h+=`<h3>${L(["Țesătoarea construiește","The Weaver builds"])}</h3><div class="row">${Object.keys(PB).filter(pbOk).map(k=>{const d=PB[k],full=p.b[k]>=d[2],c=d[1](p.b[k]);return B("",L(d[0])+" "+p.b[k]+"/"+d[2]+(full?"":" · "+pCost(c)),HND.c("prBuild('@0')",String(k)),"sm",full||!pCan(c));}).join("")}</div>`;
      if(p.b.cu)h+=`<h3>${p.f&16?L(["Cei legați","The bound"]):L(["Locuitorii galeriei","The gallery's dwellers"])}: ${p.pop}/${3*p.b.cu} · ${L(["liberi","free"])} ${pFree()}</h3><div class="row">${Object.keys(PWK).filter(k=>k==="ci"?p.b.at:k==="to"?p.b.fo:true).map(k=>`<span class="tag">${L(PWK[k])}: <b>${p.w[k]}</b> ${B("","−",HND.c("prWork('@0',-1)",String(k)),"sm",p.w[k]<1)}${B("","+",HND.c("prWork('@0',1)",String(k)),"sm",pFree()<1)}</span>`).join("")}</div>${p.cl<4?`<p class="mut">${L(["Nimeni nu mai vine cât timp gândul tău e stins: ține limpezimea la cel puțin 4.","No one else comes while your thought is dim: keep clarity at 4 or more."])}</p>`:""}`;
      if(p.b.at)h+=`<h3>${L(["Atelierul","The workshop"])}</h3><div class="row">${Object.keys(PC).filter(k=>k!=="la"||p.b.fo).map(k=>{const d=PC[k],full=p.it[k]>=d[2];return B("",L(d[0])+(d[2]>1?" "+p.it[k]+"/"+d[2]:full?" ✓":"")+(full?"":" · "+pCost(d[1])),HND.c("prCraft('@0')",String(k)),"sm",full||!pCan(d[1]));}).join("")}</div>`;
      if(p.st>=3)h+=`<h3>🔔 ${L(["Clopotul","The Bell"])}</h3><div class="row">${B("",L(["Întărește carcasa","Thicken the shell"])+" "+p.hull+"/10 · "+pCost({a:8}),HND.c("prBell('h')"),"sm",p.hull>=10||!pCan({a:8}))}${B("",L(["Întărește suflul","Strengthen the breath"])+" "+p.eng+"/5 · "+pCost({a:6,t:10}),HND.c("prBell('e')"),"sm",p.eng>=5||!pCan({a:6,t:10}))}</div>
       <div class="row">${B("","🔔 "+L(["Urcă în Clopot","Climb into the Bell"]),HND.c("prLaunch(false)"),"pri",p.hull<3)}${B("",L(["Lasă zarurile să hotărască","Let the dice decide"]),HND.c("prLaunch(true)"),"sm",p.hull<3)}</div>${p.hull<3?`<p class="mut">${L(["Clopotul are nevoie de cel puțin trei plăci de carcasă.","The Bell needs at least three shell plates."])}</p>`:""}`;}
    h+=log;}
  if(p.st<5){const op=(PRU[p.st]||[]).map(k=>t(k)).join(", ");h+=`<p class="mut">${op?L(["File deschise până acum","Tabs opened so far"])+": "+op+". ":""}${L(["Restul jocului se deschide pe măsură ce înaintezi.","The rest of the game opens as you advance."])}</p><div class="row"><button class="sm" ${HND.c("prSkip()")}>${L(["Sari peste început și deschide tot","Skip the beginning and open everything"])}</button></div>`;}
  $("prb").innerHTML=h;}
setInterval(prTick,1000);
