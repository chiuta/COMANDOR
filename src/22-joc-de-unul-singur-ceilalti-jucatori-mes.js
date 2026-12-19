/* ---------- joc de unul singur: ceilalți jucători, mesele și adversarii de turneu sunt conduși de AI ---------- */
const DIFF=[["Ușor","Easy"],["Normal","Normal"],["Greu","Hard"],["Coșmar","Nightmare"]],AIN=["Ana","Bogdan","Camelia","Dragoș","Elena","Florin","Gabriela","Horia","Ioana","Lucian","Mara","Nicu","Oana","Petru","Raluca","Sorin","Teodora","Vlad","Zoe","Matei","Irina","Cezar","Daria","Tudor"];
const isAI=n=>String(n).startsWith("🤖"),spOn=()=>!!(S.sp&&S.sp.on),spD=()=>spOn()?S.sp.diff:1,spK=()=>spOn()?[.75,1,1.3,1.7][S.sp.diff]:1;
const diffSel=id=>`<select id="${id}">${DIFF.map((d,k)=>`<option value="${k}" ${spD()===k?"selected":""}>${L(d)}</option>`).join("")}</select>`;
function spLog(a){S.sp.log=[L(a)].concat(S.sp.log||[]).slice(0,12);}
function spStart(){const me=$("spn").value.trim().slice(0,30)||L(["Eu","Me"]),n=Math.max(4,Math.min(25,+$("spc").value||13)),d=+$("spd").value||0;if(S.players.length&&!confirm(L(["Înlocuiești evenimentul curent cu un joc de unul singur?","Replace the current event with a single-player game?"])))return;
  const names=AIN.slice().sort(()=>Math.random()-.5);S.players=[{n:me,c:"",nh:"",path:"t"}];for(let k=1;k<n;k++)S.players.push({n:"🤖 "+names[(k-1)%names.length]+(k>names.length?" "+k:""),c:"",nh:"",path:"t"});
  S.dms=Array.from({length:Math.ceil(n/5)},(_,k)=>({n:"🤖 DM "+(k+1),y:1+Math.floor(Math.random()*20)}));S.sp={on:true,diff:Math.max(0,Math.min(3,d)),me,log:[]};S.act=0;S.tour={p:[],rounds:[]};
  rEv();assign();rndAll();const my=S.tables.findIndex(tb=>tb.pl.some(p=>p.n===me));S.my=my+1;S.labT=null;spLog(["Joc de unul singur pornit: ești la masa "+(my+1)+", dificultate "+DIFF[S.sp.diff][0]+".","Single-player game started: you are at table "+(my+1)+", difficulty "+DIFF[S.sp.diff][1]+"."]);save();go("me");}
function spHtml(){return`<div class="card"><h2>🤖 ${L(["Joc de unul singur","Single player"])}</h2>
  <p class="mut">${L(["Tu joci un erou la o masă; ceilalți jucători, celelalte mese și adversarii din turneul de cărți sunt conduși de AI. Dificultatea hotărăște cât de bine se descurcă aliații AI, cât de puternice sunt ființele din adâncuri și armatele căpeteniilor și cât de bine joacă adversarii la cărți.","You play one hero at one table; the other players, the other tables and your card-tournament opponents are run by AI. Difficulty decides how well your AI allies do, how strong the beings of the depths and the chiefs' armies are, and how well opponents play cards."])}</p>
  <div class="row"><input id="spn" placeholder="${L(["Numele tău","Your name"])}" maxlength="30" value="${spOn()?esc(S.sp.me):""}"><label>${t("players")} <input id="spc" type="number" min="4" max="25" value="13" style="width:5rem"></label><label>${L(["Dificultate","Difficulty"])} ${diffSel("spd")}</label>
  <button class="pri" ${HND.c("spStart()")}>${L(["Pornește","Set out"])}</button>${spOn()?`<button ${HND.c("S.sp.on=false;save();render()")}>${L(["Oprește modul AI","Turn AI mode off"])}</button>`:""}</div></div>`;}
function aiAct(){if(!spOn())return;const d=S.sp.diff,pO=[.85,.68,.5,.33][d],pA=[.1,.25,.4,.6][d],kD=[1.1,.85,.6,.4][d];let did=0;
  S.tables.forEach((tb,i)=>{if(i===S.my-1||(tb.ai&&tb.ai[S.act]))return;tb.ai=tb.ai||[false,false,false];tb.ai[S.act]=true;did++;const out=[];
    if(!(S.ex&&S.ex[i]))exMake(i,(tb.pl[0]||{n:"AI"}).n,Object.keys(ROLES)[Math.floor(Math.random()*7)]);const w=aiWalk(i,[150,105,75,52][d]),f=w.freed,k=w.beat;
    tb.obj[S.act]=w.goal&&Math.random()<pO+.2;out.push(w.steps+" "+L(["pași","steps"])+", "+L(["explorat","explored"])+" "+w.seen+"%",w.goal?(tb.obj[S.act]?L(["obiectiv reușit","objective done"]):L(["obiectiv găsit, dar ratat","objective found but failed"])):L(["n-a ajuns la obiectiv","did not reach the objective"]));
    if(w.alarm)out.push(w.alarm+"× "+L(["alarmă","alarm"]));if(Math.random()<pA*.5&&S.alert<10){S.alert++;tb.al=(tb.al||0)+1;out.push(L(["alarmă","alarm"]));}
    if(f||k)out.push(f+" "+L(["eliberați","freed"])+", "+k+" "+L(["învinși","defeated"]));
    if(S.act===2){const v=Math.min(Math.round(hpMax()/S.tables.length*kD*(.7+Math.random()*.6)),hpMax()-S.dmg);S.dmg+=v;tb.dg=(tb.dg||0)+v;out.push(v+" "+L(["daune","damage"]));
      tb.epi=["d","n","k"][Math.floor(Math.random()*3)];out.push(L(EPI[tb.epi]).split(":")[0].toLowerCase());}
    spLog([t("table")+" "+(i+1)+" · "+t("act")+" "+(S.act+1)+": "+out.join(", ")+".",t("table")+" "+(i+1)+" · "+t("act")+" "+(S.act+1)+": "+out.join(", ")+"."]);});
  if(!did)spLog(["Mesele AI au jucat deja acest act.","The AI tables have already played this act."]);save();render();}
function spMese(){if(!spOn())return"";const left=S.tables.filter((tb,i)=>i!==S.my-1&&!(tb.ai&&tb.ai[S.act])).length;
  return`<div class="card"><div class="row"><b>🤖 ${L(["Joc de unul singur","Single player"])}</b><span class="tag">${L(["Dificultate","Difficulty"])}: ${L(DIFF[S.sp.diff])}</span><span class="tag">${L(["masa ta","your table"])}: ${S.my||"—"}</span>
  <button class="pri" ${HND.c("aiAct()")}>${L(["Mesele AI joacă actul","AI tables play act"])} ${S.act+1} (${left})</button>
  <label>${L(["Dificultate","Difficulty"])} <select ${HND.ch("S.sp.diff=+this.value;save();rMe()")}>${DIFF.map((q,k)=>`<option value="${k}" ${S.sp.diff===k?"selected":""}>${L(q)}</option>`).join("")}</select></label></div>
  ${(S.sp.log||[]).slice(0,6).map((q,k)=>`<div class="${k?"mut":""}">${esc(q)}</div>`).join("")}</div>`;}
/* --- Duel de Sigilii jucabil contra AI --- */
let DU=null,cardImgs={};
const cWin=(a,b)=>a[0]===b[0]||(a[0]+2)%4===b[0]?Math.sign(a[1]-b[1]):(b[0]-a[0]+4)%4===1?1:-1; // 1: a câștigă
function cardImg(c){const k=c[0]+"-"+c[1];if(!cardImgs[k]){const cv=document.createElement("canvas");cv.width=60;cv.height=76;julia(cv,hash("card"+k),SUITS[c[0]].h+c[1]*6);cardImgs[k]=cv.toDataURL();}return cardImgs[k];}
const cardHtml=(c,on)=>`<button class="dcard" ${on||"disabled"} style="background-image:url(${cardImg(c)})" aria-label="${L(SUITS[c[0]].n)} ${c[1]}"><b>${c[1]}${SUITS[c[0]].s}</b><span>${L(SUITS[c[0]].n)}</span></button>`;
function duDeal(){const all=[];for(let s=0;s<4;s++)for(let v=1;v<=6;v++)all.push([s,v]);all.sort(()=>Math.random()-.5);Object.assign(DU,{dp:all.slice(0,12),da:all.slice(12),hp:[],ha:[],pot:[],cp:0,ca:0,seen:[],last:null});duDraw();}
function duDraw(){while(DU.hp.length<4&&DU.dp.length)DU.hp.push(DU.dp.pop());while(DU.ha.length<4&&DU.da.length)DU.ha.push(DU.da.pop());}
function duNew(opp,match){if(match){const m=(S.tour.rounds[match[0]]||[])[match[1]];if(!m||m.b==null)return;opp=m.a===S.sp.me?m.b:m.a;}DU={opp:opp||"🤖 "+AIN[Math.floor(Math.random()*AIN.length)],d:$("dud")?+$("dud").value:spD(),wp:0,wa:0,n:1,match:match||null,over:false,msg:""};duDeal();rTu();const e=$("duel");if(e&&e.scrollIntoView)e.scrollIntoView({block:"nearest"});}
function duAI(){const h=DU.ha,d=DU.d;if(d===0)return Math.floor(Math.random()*h.length);
  const pool=d===3?DU.hp:DU.hp.slice().sort(()=>Math.random()-.5).slice(0,d); // Normal: vede o carte din mâna ta; Greu: două; Coșmar: toate
  let best=0,bs=-1e9;h.forEach((c,k)=>{const sc=pool.reduce((a,p)=>a+cWin(c,p),0)/Math.max(1,pool.length)*(1+DU.pot.length*.25)-c[1]*.02;if(sc>bs){bs=sc;best=k;}});return best;}
function duPlay(k){if(!DU||DU.over||!DU.hp[k])return;sfx("card");const a=duAI(),cp=DU.hp.splice(k,1)[0],ca=DU.ha.splice(a,1)[0],r=cWin(cp,ca);DU.seen.push(cp,ca);DU.pot.push(cp,ca);
  if(r>0){DU.cp+=DU.pot.length;DU.pot=[];}else if(r<0){DU.ca+=DU.pot.length;DU.pot=[];}DU.last={cp,ca,r};duDraw();
  if(!DU.hp.length||!DU.ha.length){const w=Math.sign(DU.cp-DU.ca);if(w>0)DU.wp++;else if(w<0)DU.wa++;
    DU.msg=L(["Duelul "+DU.n+": "+DU.cp+" – "+DU.ca+". ","Duel "+DU.n+": "+DU.cp+" – "+DU.ca+". "])+(w>0?L(["L-ai câștigat.","You won it."]):w<0?L(["L-ai pierdut.","You lost it."]):L(["Egal.","Drawn."]));
    if(DU.wp===2||DU.wa===2||DU.n>=3){DU.over=true;const res=Math.sign(DU.wp-DU.wa);DU.msg+=" "+L(["Meci: "+DU.wp+" – "+DU.wa+".","Match: "+DU.wp+" – "+DU.wa+"."]);
      if(DU.match){const m=(S.tour.rounds[DU.match[0]]||[])[DU.match[1]];if(m&&m.b!=null){const meA=m.a===S.sp.me;m.r=res===0?"d":(res>0)===meA?"a":"b";save();}}}
    else{DU.n++;duDeal();}}
  rTu();}
function duelHtml(){const me=spOn()?S.sp.me:"";let h=`<div class="card noprint" id="duel"><h2>🤖 ${L(["Duel de Sigilii contra AI","Duel of Sigils against the AI"])}</h2>`;
  if(!DU)return h+`<div class="row"><label>${L(["Dificultate","Difficulty"])} ${diffSel("dud")}</label><button class="pri" ${HND.c("duNew()")}>${L(["Joacă un meci","Play a match"])}</button></div>
    <p class="mut">${L(["Ușor: joacă la întâmplare. Normal: în fiecare rundă vede o carte din mâna ta. Greu: vede două. Coșmar: îți vede toată mâna.","Easy: plays at random. Normal: each round it sees one card in your hand. Hard: it sees two. Nightmare: sees your whole hand."])}</p></div>`;
  h+=`<p><b>${esc(me||L(["Tu","You"]))}</b> ${DU.wp} – ${DU.wa} <b>${esc(DU.opp)}</b> <span class="tag">${L(DIFF[DU.d])}</span> <span class="tag">${L(["duelul","duel"])} ${DU.n}/3</span> <span class="tag">${L(["luate","taken"])}: ${DU.cp} – ${DU.ca}</span> <span class="tag">${L(["pe masă","in the pot"])}: ${DU.pot.length}</span> <span class="tag">${L(["pachete","decks"])}: ${DU.dp.length} / ${DU.da.length}</span></p>`;
  if(DU.last)h+=`<div class="row">${cardHtml(DU.last.cp)}<b>${DU.last.r>0?"▶":DU.last.r<0?"◀":"="}</b>${cardHtml(DU.last.ca)}<span>${DU.last.r>0?L(["Runda e a ta.","The round is yours."]):DU.last.r<0?L(["Runda e a adversarului.","The round goes to your opponent."]):L(["Egalitate: cărțile rămân pe masă.","Tie: the cards stay in the pot."])}</span></div>`;
  if(DU.msg)h+=`<p class="warn">${esc(DU.msg)}</p>`;
  h+=DU.over?`<div class="row"><button class="pri" ${HND.c("DU=null;rTu()")}>${L(["Închide","Close"])}</button></div>`:`<p class="mut">${L(["Mâna ta — atinge o carte ca s-o joci:","Your hand — tap a card to play it:"])}</p><div class="row">${DU.hp.map((c,k)=>cardHtml(c,HND.c("duPlay(@0)",k))).join("")}</div>`;
  return h+"</div>";}
function tourAI(){const need=Math.max(0,8-S.tour.p.length),names=AIN.filter(n=>!S.tour.p.includes("🤖 "+n)).sort(()=>Math.random()-.5);if(spOn()&&!S.tour.p.includes(S.sp.me))S.tour.p.unshift(S.sp.me);
  for(let k=0;k<need&&k<names.length&&S.tour.p.length<8;k++)S.tour.p.push("🤖 "+names[k]);save();rTu();}

