/* ---------- v0.29 · Începutul, completat: hrana locuitorilor, întâmplări în galerie, schimb, hartă mică pe potecă, cer și spori în scenele 3D ---------- */
PB.sc=[["Schimb","Exchange stall"],()=>({l:50,t:10}),1];
Object.assign(PT,{e0:["Un rătăcit cere adăpost pentru o noapte.","A wanderer asks for shelter for one night."],e1:["Din cuiburi au dispărut fire.","Threads have gone missing from the nests."],e2:["Un cutremur a rupt o plasă.","A tremor has torn a net."],e3:["Un negustor de sub pământ oferă fier negru pe hrană.","A trader from below offers black iron for food."],e4:["Se aude tuse în cuiburi.","There is coughing in the nests."],
 ea:["Rătăcitul pleacă în zori și lasă în urmă un ghem de fire.","The wanderer leaves at dawn and leaves a ball of thread behind."],eb:["Rătăcitul rămâne în galerie.","The wanderer stays in the gallery."],ec:["Hoțul e găsit și firele se întorc îndoit.","The thief is found and the threads come back twofold."],ed:["Nu găsești nimic.","You find nothing."],
 ee:["Plasa e pierdută.","The net is lost."],ef:["Plasa e cârpită.","The net is mended."],eg:["Negustorul pleacă mulțumit.","The trader leaves content."],eh:["Tusea trece.","The coughing passes."],ei:["O ființă părăsește galeria.","A being leaves the gallery."],ej:["Îl lași să plece.","You let it go."],hg:["Nu mai e hrană. Cuiburile flămânzesc.","The food is gone. The nests go hungry."]});
const PEV=[[{h:10},["Primește-l","Take him in"],["Refuză","Refuse"]],[{},["Caută hoțul","Look for the thief"],["Las-o baltă","Let it be"]],[{l:15},["Cârpește plasa","Mend the net"],["Renunță la ea","Give it up"]],[{h:40},["Fă schimbul","Make the trade"],["Refuză","Refuse"]],[{h:20},["Îngrijește-i","Tend to them"],["Așteaptă","Wait"]]];
const PTR=[[{h:20},{t:5}],[{h:20},{c:4}],[{c:10},{a:1}]];
const prNew0=prNew;prNew=function(){const p=prNew0();p.b.sc=0;p.ev=null;p.hg=0;return p;};
const clean6=clean;clean=function(){const o=S.pr||{},ev=o.ev,hg=o.hg;clean6();S.pr.ev=Number.isInteger(ev)&&ev>=0&&ev<PEV.length?ev:null;S.pr.hg=Math.max(0,Math.min(9,Math.round(+hg)||0));};
function pTrim(){const p=S.pr;let n=0;while(pFree()<0&&n++<50){const k=Object.keys(p.w).find(q=>p.w[q]>0);if(!k)break;p.w[k]--;}}
function pLeave(){const p=S.pr;if(p.pop<1)return;p.pop--;pTrim();plog("ei");}
const prProd0=prProd;prProd=function(){const p=S.pr;prProd0();const need=Math.floor(p.pop/2);if(p.r.h>=need){p.r.h-=need;p.hg=0;}else{p.r.h=0;p.hg=(p.hg||0)+1;if(p.hg===1)plog("hg");if(p.hg>=5){p.hg=0;pLeave();}}
  if(p.ev==null&&!p.x&&p.pop>=2&&Math.random()<.04){let k=Math.floor(Math.random()*PEV.length);if(k===2&&!p.b.pl)k=0;if(k===1){if(p.r.t<4)k=0;else p.r.t-=Math.min(8,p.r.t);}p.ev=k;plog("e"+k);}};
function prEv(yes){const p=S.pr,k=p.ev;if(k==null)return;const c=PEV[k][0];if(yes&&!pPay(c))return;p.ev=null;const r=Math.random();
  if(k===0){if(!yes)plog("ej");else if(r<.5&&p.pop<3*p.b.cu){p.pop++;plog("eb");}else{p.r.t+=8;plog("ea");}}
  else if(k===1){if(yes&&r<.5){p.r.t+=16;plog("ec");}else plog(yes?"ed":"ej");}
  else if(k===2){if(yes)plog("ef");else{p.b.pl=Math.max(0,p.b.pl-1);plog("ee");}}
  else if(k===3){if(yes){p.r.a+=4;plog("eg");}else plog("ej");}
  else{if(yes||r<.5)plog("eh");else pLeave();}prDone();}
function prTrade(i){const p=S.pr,d=PTR[i];if(!d||!p.b.sc||!pPay(d[0]))return;Object.keys(d[1]).forEach(k=>{p.r[k]+=d[1][k];});prDone();}
const prBody0=prBody;prBody=function(){prBody0();const p=S.pr;if(p.st>=5||p.st<1||PASC||p.x)return;let h="";
  if(p.ev!=null){const d=PEV[p.ev],c=d[0],cs=Object.keys(c).length?" · "+pCost(c):"";h+=`<div class="card" style="border-color:var(--acc)"><p><b>${esc(L(PT["e"+p.ev]))}</b></p><div class="row"><button class="pri sm" ${pCan(c)?"":"disabled"} ${HND.c("prEv(true)")}>${L(d[1])}${cs}</button><button class="sm" ${HND.c("prEv(false)")}>${L(d[2])}</button></div></div>`;}
  if(p.b.sc)h+=`<h3>${L(["Schimbul","The exchange stall"])}</h3><div class="row">${PTR.map((d,i)=>`<button class="sm" ${pCan(d[0])?"":"disabled"} ${HND.c("prTrade(@0)",i)}>${pCost(d[0])} → ${pCost(d[1])}</button>`).join("")}</div>`;
  if(p.pop>1)h+=`<p class="mut">${L(["La fiecare tură, doi locuitori mănâncă o hrană. Fără hrană, pleacă.","Every turn, two dwellers eat one food. Without food, they leave."])}</p>`;
  if(h)$("prb").insertAdjacentHTML("afterbegin",h);};
function pSky(g,cv,t){const p=S.pr,W=cv.width,H=cv.height,gr=g.createLinearGradient(0,0,0,H);if(p.x){gr.addColorStop(0,"#1a1430");gr.addColorStop(.45,"#5a2f3c");gr.addColorStop(.62,"#c0763a");gr.addColorStop(.63,"#0a0806");gr.addColorStop(1,"#060504");}
  else if(p.st===0){gr.addColorStop(0,"#050404");gr.addColorStop(1,"#060504");}else if(p.st>=5){gr.addColorStop(0,"#27334f");gr.addColorStop(.55,"#d18a4a");gr.addColorStop(1,"#120c08");}else{gr.addColorStop(0,"#0b1414");gr.addColorStop(.6,"#0a0f0c");gr.addColorStop(1,"#050504");}
  g.fillStyle=gr;g.fillRect(0,0,W,H);if(p.st>=1&&!p.x)for(let n=0;n<34;n++){const X=(hash("sp"+n)%W+t*(4+n%5)*3)%W,Y=H-((hash("sq"+n)%H+t*(6+n%7)*2)%H);g.fillStyle="rgba(190,230,170,"+(.1+(n%5)*.05)+")";g.fillRect(X,Y,2,2);}}
const prDraw0=prDraw;prDraw=function(cv,t){prDraw0(cv,t);const p=S.pr,x=p.x;if(!x||PASC)return;const g=cv.getContext("2d"),s=5,ox=cv.width-PW*s-8,oy=8,lm=prMap();g.fillStyle="rgba(0,0,0,.55)";g.fillRect(ox-2,oy-2,PW*s+4,PW*s+4);
  for(let y=0;y<PW;y++)for(let xx=0;xx<PW;xx++)if(p.seen[y*PW+xx]==="1"){g.fillStyle=["#4a623a","#685c36","#706a64"][pTer(xx,y)];g.fillRect(ox+xx*s,oy+y*s,s-1,s-1);}
  lm.forEach((m,i)=>{if(p.seen[m.y*PW+m.x]==="1"){g.fillStyle=p.ld[i]?"#6fae5c":m.k===4?"#ffd66a":"#c9a0e0";g.fillRect(ox+m.x*s,oy+m.y*s,s-1,s-1);}});g.fillStyle="#d9a441";g.fillRect(ox+8*s,oy+8*s,s-1,s-1);g.fillStyle="#fff";g.fillRect(ox+x.x*s,oy+x.y*s,s-1,s-1);};
