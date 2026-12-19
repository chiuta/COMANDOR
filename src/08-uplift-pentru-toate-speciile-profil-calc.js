/* ---------- uplift pentru toate speciile (profil calculat din datele NOMIA ale fiecărei intrări) ---------- */
const CH=[[["mâini, unelte și arme","hands, tools and weapons"],["Membre grefate: folosește unelte și arme (+2 la daune, deja inclus).","Grafted limbs: uses tools and weapons (+2 damage, already included)."]],
[["grai și semn","speech and sign"],["Grai impus: transmite ordine; ceilalți urcați aflați la 9 m au +1 la atac.","Imposed speech: relays orders; other uplifted within 30 ft get +1 to attack."]],
[["trup și stare","body and state"],["Trup întărit: rezistență la primul tip de daune suferit în luptă.","Hardened body: resistance to the first damage type it takes in a fight."]],
[["sincronizare de grup","group synchrony"],["Sincron: o dată pe luptă acționează imediat după un alt urcat.","Sync: once per fight it acts right after another uplifted."]],
[["presimțire","foresight"],["Presimțire: nu poate fi surprins; avantaj la inițiativă.","Foresight: cannot be surprised; advantage on initiative."]]];
function up(x){const m=x[8]==null?31:x[8],T=S.tier,r=x[5],d=x[6],c=x[7],has=CH.filter((q,i)=>m>>i&1),imp=CH.filter((q,i)=>!(m>>i&1));
  return{has,imp,dc:10+imp.length+Math.round((1-c)*4)+T*2,ac:11+Math.round(d*3)+T*2,hp:Math.round((6+r*18+d*6)*(1+T*1.6)),atk:3+T*3,
   dmg:(T+1)+(r<.25?"d4":r<.45?"d6":r<.65?"d8":"d10")+"+"+(1+T*2+(m&1?2:0)),
   role:r>=.5?["brută de asalt","assault brute"]:d>=.6?["iscoadă","scout"]:c>=.6?["vestitor","herald"]:["trudă de tabără","camp labourer"]};}
const statLine=u=>`${L(["CA","AC"])} ${u.ac} · ${L(["PV","HP"])} ${u.hp} · ${L(["atac","attack"])} +${u.atk}, ${u.dmg} · ${L(["lesă CD","leash DC"])} ${u.dc}`;
function upHtml(x){const u=up(x),n=esc(nm(x)),om=x[0]==="om";
  return`<h3>Uplift · ${n}</h3>
  <p>${L(["Atelierul amplifică","The workshop amplifies"])}: <b>${u.has.map(q=>L(q[0])).join(", ")}</b>.<br>${L(["Impune din afară, după măsura omului","Imposes from outside, on the human measure"])}: <b>${u.imp.length?u.imp.map(q=>L(q[0])).join(", "):L(["nimic nou; lesa este doar ascultare","nothing new; the leash is obedience alone"])}</b>.${om?" "+L(["La om, acesta este „uplift-ul de castă”: oameni urcați de alți oameni.","For humans this is the “caste uplift”: humans lifted by other humans."]):""}</p>
  <p>${L(["Ca soldat urcat","As an uplifted soldier"])} (${L(u.role)}, ${t("tier").toLowerCase()} ${TIER[S.tier].n}): ${statLine(u)}.</p>
  <ul>${u.has.map(q=>`<li>${L(q[1])}</li>`).join("")}</ul>
  <p class="mut">${L(["Cele trei criterii: inițiază Varkas; beneficiază armata; „stop” poate spune doar cine rupe lesa. Lesa e cu atât mai tare cu cât i s-a impus mai mult și cu cât vocea speciei e mai greu de înțeles (claritate mică).","The three criteria: Varkas initiates; the army benefits; only whoever breaks the leash can say “stop”. The leash is stronger the more was imposed and the harder the kind's own voice is to understand (low clarity)."])}</p>`;}
function coh(i){const tb=S.tables[i];tb.coh=tb.coh||{};if(!tb.coh[S.act]){tb.coh[S.act]=[0,1].map(()=>({id:NH[Math.floor(Math.random()*NH.length)][0],st:""}));save();}return tb.coh[S.act];}
function cohHtml(i){return`<h3>${L(["Cohorta urcată","Uplifted cohort"])} · ${t("act")} ${S.act+1} <button class="sm" ${HND.c("delete S.tables[@0].coh[S.act];save();rMe()",i)} aria-label="reroll">🎲</button> <button class="sm" ${HND.c("cohMap(@0)",i)}>${L(["pe hartă","to map"])}</button></h3>`+
  coh(i).map((c,k)=>{const x=nhBy(c.id),u=up(x);return`<div style="opacity:${c.st?.6:1};margin-bottom:.5rem">${x[1]} <b>${esc(nm(x))}</b> <span class="tag">${L(u.role)}</span>${c.st?`<span class="tag">${c.st==="f"?L(["eliberat","freed"]):L(["învins","defeated"])}</span>`:""}
   <div class="mut">${statLine(u)}</div><div class="mut">${u.has.map(q=>L(q[1])).join(" ")}</div>
   <div class="row"><button class="sm" ${HND.c("cohSet(@0,@1,'f')",i,k)}>${L(["Lesă ruptă","Leash broken"])}</button><button class="sm" ${HND.c("cohSet(@0,@1,'k')",i,k)}>${L(["Învins","Defeated"])}</button><button class="sm" ${HND.c("nsel='@0';go('nh')",String(c.id))}>${L(["Fișă","Sheet"])}</button></div></div>`;}).join("");}
function cohSet(i,k,v){const c=coh(i)[k];c.st=c.st===v?"":v;save();rMe();}
function cohMap(i){coh(i).forEach(c=>{const x=nhBy(c.id);if(!c.st)S.tokens.push(Object.assign({n:nm(x).slice(0,18),k:"foe",nh:c.id},free()));});save();go("fi");}
const cohCount=v=>S.tables.reduce((a,tb)=>a+Object.values(tb.coh||{}).flat().filter(c=>c.st===v).length,0);
const freed=()=>cohCount("f");

