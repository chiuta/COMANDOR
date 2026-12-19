/* ---------- campaign ---------- */
let tmr=null,left=0;
function rCa(){const T2=TIER[S.tier],hm=hpMax(),hp=Math.max(0,hm-S.dmg),g=guard(),a=ACTS[S.act];
  $("s-ca").innerHTML=`<div class="card"><h2>${t("act")} ${S.act+1}: ${L(a.n)}</h2><p>${L(a.d)}</p>
  <div class="row">${ACTS.map((x,i)=>`<button class="${i===S.act?"pri":""}" ${HND.c("setAct(@0)",i)}>${t("act")} ${i+1}</button>`).join("")}
  <span class="big" id="clk">--:--</span><button ${HND.c("tgl()")}>${t("start")} / ${t("pause")}</button><button ${HND.c("setAct(S.act)")}>${t("reset")}</button></div></div>
  <div class="card"><h3>${t("alert")}: ${S.alert}/10</h3><div class="bar"><i style="width:${S.alert*10}%"></i></div>
  <div class="row"><button ${HND.c("al(1)")}>+1</button><button ${HND.c("al(-1)")}>−1</button>
  <span class="warn">${S.alert>=8?t("lock"):S.alert>=4?t("rein"):""}</span></div>
  <h3>${t("guard")}: ${g}%</h3><div class="bar"><i style="width:${Math.min(100,g)}%"></i></div>
  <p class="mut">${objDone()}/${objAll()} ${t("obj").toLowerCase()} · ${L(["Gărzi per masă în Actul III","Guards per table in Act III"])}: ${L(T2.g)}${g<=34?L([" — garda e risipită: scoateți una"," — the guard is scattered: remove one"]):g>=90?L([" — garda e întreagă: adăugați una"," — the guard is intact: add one"]):""}</p>
  <h3>${t("hp")}: ${hp} / ${hm}</h3><div class="bar g"><i style="width:${hp/hm*100}%"></i></div>
  ${hp<=0?`<p class="big">${t("done")}</p>`:""}</div>
  ${goalsHtml()}<div class="card"><h2>Varkas ${L(["Fier-Negru","Black-Iron"])} (${t("tier")} ${T2.n})</h2>
  <p>${L(["CA","AC"])} ${T2.ac} · ${L(["PV","HP"])} ${T2.hp} × ${L(["mese","tables"])} · ${L(["Atac","Attack"])}: ${T2.at} · ${L(["CD salvări","Save DC"])} ${T2.sv}</p>
  <ul><li><b>${L(["Ordin de fier","Iron Order"])}</b> (${L(["reacție","reaction"])}): ${L(["o gardă aflată la 9 m atacă imediat.","a guard within 30 ft attacks immediately."])}</li>
  <li><b>${L(["Stindardul negru","Black Banner"])}</b> (${L(["când ancora ajunge la 50%","when the anchor is at 50%"])}): ${L(["toate mesele: salvare de Înțelepciune sau înspăimântat 1 rundă.","all tables: Wisdom save or frightened for 1 round."])}</li>
  <li><b>${L(["Ultimul asalt","Last Charge"])}</b> (${L(["la 20%","at 20%"])}): ${L(["se mută și atacă de două ori pe rundă, dar atacurile împotriva lui au avantaj.","moves and attacks twice per round, but attacks against him have advantage."])}</li>
  <li>${L(["Varkas nu trebuie ucis: când rămâne fără puncte de viață cade în genunchi, iar ritualul merge mai departe până cedează ancora.","Varkas need not be killed: at 0 hit points he drops to his knees, and the ritual goes on until the anchor gives way."])}</li>
  <li>${L(["Fiecare obiectiv de Act III bifat la orice masă îi scade CA cu 1 în runda următoare (anunță masa de comandă).","Each Act III objective ticked at any table lowers his AC by 1 next round (called by the command table)."])}</li></ul></div>
  ${custHtml()}
  <div class="card"><h2>${L(["Atelierele de uplift","The uplift workshops"])}</h2>
  <p>${L(["Armata lui Varkas nu e făcută doar din oameni. În Grajdurile Fiarelor și în Cercul Vrăjitorilor, inteligențe non-umane sunt „urcate” cu forța: li se dau minte, grai și arme, dar nu și dreptul de a spune „stop”. Cristalul-ancoră este lesa tuturor. Eroii sunt ei înșiși NHI: unii au urcat singuri (trans-X), alții au fost urcați și au evadat (uplift). Ascensiunea Comandantului hotărăște și cine va ține lesa mâine.","Varkas's army is not made of humans alone. In the Beast Pens and the Warlocks' Circle, non-human intelligences are “lifted” by force: given mind, speech and weapons, but not the right to say “stop”. The anchor crystal is everyone's leash. The heroes are NHI themselves: some climbed on their own (trans-X), others were lifted and escaped (uplift). The Commander's Ascension also decides who holds the leash tomorrow."])}</p>
  <p><b>${L(["Lesa","The Leash"])}:</b> ${leashCut()?'<span style="color:var(--grn)">'+L(["RUPTĂ — niciun erou urcat nu mai poate fi constrâns.","BROKEN — no uplifted hero can be compelled any more."])+'</span>':'<span class="warn">'+L(["ACTIVĂ — o dată pe act, DM-ul impune dezavantaj fiecărui erou urcat.","ACTIVE — once per act the DM imposes disadvantage on each uplifted hero."])+'</span>'}</p>
  <p>${L(["Eroi","Heroes"])}: ${S.players.filter(p=>p.nh&&p.path!=="u").length} trans-X · ${S.players.filter(p=>p.nh&&p.path==="u").length} uplift · ${S.players.filter(p=>p.nh&&stage(p)===2).length} post-X</p>
  <p>${L(["Soldați urcați","Uplifted soldiers"])}: <b>${freed()}</b> ${L(["eliberați","freed"])} (−${freed()*3}% ${L(["gardă","guard"])}) · <b>${cohCount("k")}</b> ${L(["învinși","defeated"])} · <b>${chiefs()}</b> ${L(["căpetenii post-X din adâncuri","post-X chiefs from the depths"])} (−${chiefs()*2}% ${L(["gardă","guard"])})</p>
  <h3>${L(["Epilog: soarta cristalului-ancoră","Epilogue: the fate of the anchor crystal"])}</h3>
  <p>${Object.keys(EPI).map(k=>L(EPI[k])+": <b>"+S.tables.filter(x=>x.epi===k).length+"</b>").join(" · ")} <span class="mut">(${L(["fiecare masă votează în fila Mese & DM; majoritatea decide","each table votes in the Tables & DMs tab; the majority decides"])})</span></p>${rightsHtml()}</div>
  <div class="card"><h2>${t("mission")}</h2><div class="grid">${MIS.map((m,i)=>`<div><h3>${i+1}. ${L(m.n)}</h3><ol>${m.o.map(o=>`<li>${L(o)}</li>`).join("")}</ol></div>`).join("")}</div></div>`;
  clk();}
function al(d){S.alert=Math.max(0,Math.min(lawOn(1)?Math.max(8,S.alert):10,S.alert+d));save();render();}
function setAct(i){S.act=i;left=ACTS[i].m*60;clearInterval(tmr);tmr=null;save();rCa();}
function tgl(){if(tmr){clearInterval(tmr);tmr=null;return;}if(left<=0)left=ACTS[S.act].m*60;tmr=setInterval(()=>{left--;clk();if(left<=0){clearInterval(tmr);tmr=null;}},1000);}
function clk(){const e=$("clk");if(!e)return;if(!left&&!tmr)left=ACTS[S.act].m*60;e.textContent=String(Math.floor(left/60)).padStart(2,"0")+":"+String(left%60).padStart(2,"0");e.style.color=left<300?"var(--red)":"";}

