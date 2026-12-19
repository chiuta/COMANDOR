/* ---------- tables / DM ---------- */
let dlog=[];
function rMe(){if(!S.tables.length){$("s-me").innerHTML=`${syncHtml()}<div class="card"><p>${t("need4")} → ${t("ev")} → ${t("assign")}</p></div>`;return;}
  const hm=hpMax(),hp=Math.max(0,hm-S.dmg);
  $("s-me").innerHTML=`${syncHtml()}${spMese()}<div class="card"><div class="row"><b>${t("alert")}: ${S.alert}/10</b> · <b>${t("guard")}: ${guard()}%</b> · <b>${t("hp")}: ${hp}/${hm}</b></div>
  <div class="row"><b>${t("dice")}:</b>${[4,6,8,10,12,20,100].map(d=>`<button class="sm" ${HND.c("dice(@0)",d)}>d${d}</button>`).join("")}<span id="dl" class="big" style="font-size:1.2rem">${dlog.join(" · ")}</span></div></div>
  <div class="grid">${S.tables.map((x,i)=>{const m=MIS[i%MIS.length];return`<div class="card"><h3>${t("table")} ${i+1} · ${x.dm?esc(x.dm.n):t("nodm")}</h3>
   <div class="mut">${L(m.n)}</div>${m.o.map((o,j)=>`<label class="ck"><input type="checkbox" ${x.obj[j]?"checked":""} ${HND.ch("S.tables[@0].obj[@1]=this.checked;save();rMe()",i,j)}>${t("act")} ${j+1}: ${L(o)}</label>`).join("")}
   ${x.pl.map(q=>{const p=pOf(q.n)||q,y=nhBy(p.nh);return y?`<div>${y[1]} <b>${esc(p.n)}</b>: ${esc(stName(p))} <span class="tag">${p.path==="u"?"uplift"+(leashCut()||p.free?"":" · "+L(["lesă","leash"])+" "+L(["CD","DC"])+" "+up(y).dc):"trans-X · Stop"}</span>${stage(p)?`<div class="mut">${stage(p)===2?"2×":"1×"} ${L(CX[y[4]].g)}</div>`:""}<div>${bLine(getB(p))}</div>${p.path==="u"?`<div class="mut">${L(["Atelier","Workshop"])}: ${up(y).has.map(q=>L(q[1])).join(" ")} ${L(["Urma lesei: dezavantaj impus o dată pe sesiune.","Leash Scar: imposed disadvantage once per session."])}</div>`:""}${stage(p)===2?`<div class="mut">${L(ASC[getB(p).asc][0])}: ${L(ASC[getB(p).asc][2])}</div>`:""}</div>`:"";}).join("")}
   ${hasCircle()?"":`<label class="ck"><input type="checkbox" ${S.crystal?"checked":""} ${HND.ch("S.crystal=this.checked;save();rMe()")}>${L(["Obiectiv comun (Actul III): spargeți cristalul-ancoră. Rupe lesa la toate mesele.","Shared objective (Act III): shatter the anchor crystal. Breaks the leash at every table."])}</label>`}
   ${cohHtml(i)}
   <div class="row"><button class="sm" ${HND.c("alT(@0)",i)}>${t("alarm")}</button>
   <select ${HND.ch("S.tables[@0].epi=this.value;save();rMe()",i)}><option value="">${L(["Epilog: cristalul…","Epilogue: the crystal…"])}</option>${Object.keys(EPI).map(k=>`<option value="${k}" ${x.epi===k?"selected":""}>${L(EPI[k])}</option>`).join("")}</select></div>
   ${act3Html(i)}
   <div class="row"><input type="number" id="dg${i}" min="0" style="width:6rem" placeholder="0"><button class="sm" ${HND.c("hit(@0)",i)}>${t("dmg")}</button></div>
   <h3>${t("init")}</h3><div class="row"><button class="sm" ${HND.c("ini(@0)",i)}>${t("roll")}</button><button class="sm" ${HND.c("nx(@0)",i)}>${t("next")}</button><button class="sm" ${HND.c("S.tables[@0].ini=[];save();rMe()",i)}>${t("clear")}</button></div>
   <ol>${(x.ini||[]).map((e,k)=>`<li>${k===0?"<b>▶ ":""}${esc(e.n)} (${e.v})${k===0?"</b>":""}</li>`).join("")}</ol></div>`;}).join("")}</div>`;}
function dice(d){dlog.unshift("d"+d+"="+(1+Math.floor(Math.random()*d)));dlog=dlog.slice(0,6);$("dl").textContent=dlog.join(" · ");}
function hit(i){const v=Math.min(Math.round(Math.max(0,+$("dg"+i).value||0)*(S.tables[i].ll?1.25:1)),hpMax()-S.dmg);S.dmg+=v;S.tables[i].dg=(S.tables[i].dg||0)+v;save();rMe();}
function ini(i){const x=S.tables[i];x.ini=x.pl.map(p=>({n:p.n,v:1+Math.floor(Math.random()*20)})).concat([{n:"Varkas / "+t("foe"),v:1+Math.floor(Math.random()*20)}]).sort((a,b)=>b.v-a.v);save();rMe();}
function nx(i){const a=S.tables[i].ini;if(a&&a.length){a.push(a.shift());save();rMe();}}

