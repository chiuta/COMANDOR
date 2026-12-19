/* ---------- card tournament ---------- */
const SUITS=[{n:["Lamă","Blade"],h:0,s:"⚔"},{n:["Umbră","Shadow"],h:270,s:"☾"},{n:["Scut","Shield"],h:200,s:"⛨"},{n:["Flacără","Flame"],h:35,s:"✹"}];
function stand(){const P={};S.tour.p.forEach(n=>P[n]={n,pts:0,w:0,d:0,l:0});
  S.tour.rounds.forEach(r=>r.forEach(m=>{if(m.b==null){P[m.a].pts+=3;P[m.a].w++;return;}if(!m.r)return;
    if(m.r==="d"){P[m.a].pts++;P[m.b].pts++;P[m.a].d++;P[m.b].d++;}else{const w=m.r==="a"?m.a:m.b,l=m.r==="a"?m.b:m.a;P[w].pts+=3;P[w].w++;P[l].l++;}}));
  return Object.values(P).sort((a,b)=>b.pts-a.pts||b.w-a.w);}
function pair(){const st=stand().map(x=>x.n);if(st.length<2)return;
  if(!S.tour.rounds.length)st.sort(()=>Math.random()-.5);
  const met=new Set();S.tour.rounds.forEach(r=>r.forEach(m=>{if(m.b!=null){met.add(m.a+"|"+m.b);met.add(m.b+"|"+m.a);}}));
  const r=[],pool=st.slice();
  if(pool.length%2){const had=new Set(S.tour.rounds.flat().filter(m=>m.b==null).map(m=>m.a));
    let i=pool.length-1;while(i>0&&had.has(pool[i]))i--;r.push({a:pool.splice(i,1)[0],b:null});}
  while(pool.length){const a=pool.shift();let j=pool.findIndex(b=>!met.has(a+"|"+b));if(j<0)j=0;r.unshift({a,b:pool.splice(j,1)[0],r:""});}
  if(spOn())r.forEach(m=>{if(m.b!=null&&isAI(m.a)&&isAI(m.b)){const q=Math.random();m.r=q<.45?"a":q<.9?"b":"d";}});S.tour.rounds.push(r);save();rTu();}
function rTu(){const tu=S.tour;
  $("s-tu").innerHTML=`<div class="card noprint"><h2>${t("tplayers")} (${tu.p.length})</h2>
  <div class="row"><input id="tn" placeholder="${t("name")}" maxlength="30"><button class="pri" ${HND.c("addT()")}>${t("add")}</button>
  <button ${HND.c("S.tour.p=[...new Set(S.tour.p.concat(S.players.map(p=>p.n)))];save();rTu()")}>${t("fromEv")}</button><button ${HND.c("tourAI()")}>🤖 ${L(["Completează cu AI până la 8","Fill with AI up to 8"])}</button>
  <button ${HND.c("if(confirm(t('sure'))){S.tour={p:[],rounds:[]};save();rTu()}")}>${t("reset")}</button></div>
  <div>${tu.p.map(n=>`<span class="tag">${esc(n)}</span>`).join("")}</div>
  <div class="row"><button class="pri" ${HND.c("pair()")}>${t("pair")} ${tu.rounds.length+1}</button>
  <span class="mut">${L(["Sistem elvețian: 3 p. victorie, 1 p. egal. Recomandat","Swiss system: 3 pts win, 1 pt draw. Recommended"])}: ${Math.max(1,Math.ceil(Math.log2(Math.max(2,tu.p.length))))} ${L(["runde","rounds"])}.</span></div></div>
  ${tu.rounds.map((r,i)=>`<div class="card noprint"><h3>${t("round")} ${i+1}</h3><table>${r.map((m,j)=>m.b==null?`<tr><td>${esc(m.a)}</td><td colspan="2" class="mut">${t("bye")}</td></tr>`:
   `<tr><td>${esc(m.a)}</td><td>${esc(m.b)}</td><td><select ${HND.ch("S.tour.rounds[@0][@1].r=this.value;save();rTu()",i,j)}>
   <option value="">—</option><option value="a" ${m.r==="a"?"selected":""}>${esc(m.a)}</option><option value="b" ${m.r==="b"?"selected":""}>${esc(m.b)}</option><option value="d" ${m.r==="d"?"selected":""}>${t("draw")}</option></select>${spOn()&&!m.r&&(m.a===S.sp.me&&isAI(m.b)||m.b===S.sp.me&&isAI(m.a))?` <button class="sm pri" ${HND.c("duNew(null,[@0,@1])",i,j)}>${L(["Joacă","Play"])}</button>`:""}</td></tr>`).join("")}</table></div>`).join("")}
  <div class="card noprint"><h2>${t("stand")}</h2><table><tr><th>#</th><th>${t("name")}</th><th>${t("pts")}</th><th>V–E–Î</th></tr>
  ${stand().map((x,i)=>`<tr><td>${i+1}</td><td>${esc(x.n)}</td><td><b>${x.pts}</b></td><td>${x.w}–${x.d}–${x.l}</td></tr>`).join("")}</table></div>
  ${duelHtml()}<div class="card"><h2>${t("deck")}</h2><div class="row noprint"><button ${HND.c("pr('tu')")}>${t("print")}</button></div>
  <h3>${t("rules")}</h3><p>${L(["Doi jucători, câte 12 cărți amestecate, mână de 4. În fiecare rundă ambii pun simultan o carte cu fața în jos, apoi o întorc. Câștigă simbolul dominant: Lamă > Umbră > Scut > Flacără > Lamă. Simboluri opuse (Lamă–Scut, Umbră–Flacără) sau identice: câștigă valoarea mai mare; la egalitate, cărțile rămân în joc pentru runda următoare. Învingătorul ia cărțile; fiecare trage înapoi la 4. Când pachetele se termină, cine a strâns mai multe cărți câștigă duelul. Meci = cel mai bun din 3 dueluri.",
  "Two players, 12 shuffled cards each, hand of 4. Each round both play a card face down at once, then reveal. The dominant suit wins: Blade > Shadow > Shield > Flame > Blade. Opposite suits (Blade–Shield, Shadow–Flame) or identical suits: higher value wins; on a tie the cards stay in play for the next round. The winner takes the cards; both draw back to 4. When the decks run out, whoever holds more cards wins the duel. Match = best of 3 duels."])}</p>
  <div class="deck" id="deck"></div></div>`;
  const dk=$("deck");SUITS.forEach((s,si)=>{for(let v=1;v<=6;v++){const d=document.createElement("div");d.className="pc";
    const c=document.createElement("canvas");c.dataset.c=si+"-"+v;cardDraw(c,1);
    d.appendChild(c);const b=document.createElement("b");b.textContent=L(s.n)+" "+v;d.appendChild(b);dk.appendChild(d);}});}
function addT(){const n=$("tn").value.trim();if(!n||S.tour.p.includes(n))return;S.tour.p.push(n);save();rTu();$("tn").focus();}
function cardDraw(c,k){const[si,v]=c.dataset.c.split("-").map(Number),s=SUITS[si];c.width=120*k;c.height=150*k;julia(c,hash("card"+si+"-"+v),s.h+v*6);const g=c.getContext("2d");g.fillStyle="rgba(0,0,0,.72)";g.fillRect(0,0,38*k,34*k);g.fillStyle="#fff";g.font="bold "+20*k+"px Georgia";g.fillText(v+s.s,4*k,24*k);}
function pr(k){if(k==="tu")document.querySelectorAll("#deck canvas").forEach(c=>{if(c.width<360)cardDraw(c,3);});document.querySelectorAll("section").forEach(s=>s.classList.remove("printme"));$("s-"+k).classList.add("printme");print();}

