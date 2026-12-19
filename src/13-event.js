/* ---------- event ---------- */
function rEv(){const tb=S.tables;
  $("s-ev").innerHTML=`${spHtml()}<div class="card"><h2>${t("players")} (${S.players.length})</h2>
  <div class="row"><input id="pn" placeholder="${t("name")}" maxlength="30"><input id="pc" placeholder="${t("cls")}" maxlength="20" size="10">
  <button class="pri" ${HND.c("addP()")}>${t("add")}</button></div>
  <div>${S.players.map((p,i)=>`<span class="tag">${esc(p.n)}${p.c?" · "+esc(p.c):""} <button class="sm" ${HND.c("S.players.splice(@0,1);save();rEv()",i)} aria-label="x">×</button></span>`).join("")}</div></div>
  <div class="card"><h2>${t("dms")} (${S.dms.length})</h2>
  <div class="row"><input id="dn" placeholder="${t("name")}" maxlength="30"><input id="dy" type="number" min="0" max="60" placeholder="${t("years")}" style="width:9rem">
  <button class="pri" ${HND.c("addD()")}>${t("add")}</button></div>
  <div>${S.dms.map((p,i)=>`<span class="tag">${esc(p.n)} · ${p.y} <button class="sm" ${HND.c("S.dms.splice(@0,1);save();rEv()",i)} aria-label="x">×</button></span>`).join("")}</div></div>
  <div class="card"><div class="row"><label>${t("tier")} <select ${HND.ch("S.tier=+this.value;save()")}>${TIER.map((x,i)=>`<option value="${i}" ${S.tier===i?"selected":""}>${x.n}</option>`).join("")}</select></label>
  <label class="ck" style="display:inline"><input type="checkbox" id="shf" checked>${t("shuffle")}</label>
  <button class="pri" ${HND.c("assign()")}>${t("assign")}</button></div><div id="aw" class="warn"></div>
  <div class="grid">${tb.map((x,i)=>`<div class="card"><h3>${t("table")} ${i+1}${i===0?" — "+t("lead"):""}</h3>
   <div>${t("dm")}: <b>${x.dm?esc(x.dm.n)+" ("+x.dm.y+")":`<span class="warn">${t("nodm")}</span>`}</b></div>
   <div class="mut">${t("mission")}: ${L(MIS[i%MIS.length].n)}</div>${x.pl.map(p=>`<span class="tag">${esc(p.n)}</span>`).join("")}</div>`).join("")}</div></div>`;}
function addP(){const n=$("pn").value.trim();if(!n)return;S.players.push({n,c:$("pc").value.trim(),nh:"",path:"t"});save();rEv();$("pn").focus();}
function addD(){const n=$("dn").value.trim();if(!n)return;S.dms.push({n,y:Math.max(0,+$("dy").value||0)});save();rEv();$("dn").focus();}
function assign(){const n=S.players.length;if(n<4){$("aw").textContent=t("need4");return;}
  let pl=S.players.slice();if($("shf").checked){for(let i=pl.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[pl[i],pl[j]]=[pl[j],pl[i]];}}
  let k=Math.ceil(n/5),w=[];if(n<4*k){k=Math.max(1,Math.floor(n/4));w.push(t("warnSize"));}
  const dm=S.dms.slice().sort((a,b)=>b.y-a.y);if(dm.length<k)w.push(t("warnDm"));
  S.tables=Array.from({length:k},(_,i)=>({dm:dm[i]||null,pl:[],obj:[false,false,false],ini:[],al:0,dg:0}));
  pl.forEach((p,i)=>S.tables[i%k].pl.push(p));S.alert=0;S.dmg=0;S.crystal=false;S.mseed=1+Math.floor(Math.random()*1e9);S.lab={};S.ex={};S.labT=null;save();rEv();$("aw").textContent=w.join(" ");}

