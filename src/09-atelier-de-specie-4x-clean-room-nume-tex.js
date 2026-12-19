/* ---------- atelier de specie 4X (clean-room: nume, texte și cifre proprii; fără conținut din alte jocuri) ---------- */
const TR={ // cheie:[cost, nume, efect]  (cost negativ = slăbiciune care dă puncte înapoi)
piele:[2,["Piele groasă","Thick hide"],["+1 CA.","+1 AC."]],
iute:[1,["Pas iute","Quick step"],["+1,5 m viteză.","+5 ft speed."]],
neam:[3,["Neam numeros","Many kin"],["O dată pe sesiune chemi un seamăn (statisticile de soldat urcat ale speciei) pentru o luptă.","Once per session call one of your kind (the kind's uplifted-soldier stats) for one fight."]],
minte:[1,["Ține minte","Long memory"],["Avantaj la testele despre locuri și fapte deja văzute.","Advantage on checks about places and events already seen."]],
maini:[2,["Mâini dibace","Deft hands"],["Competență cu un set de unelte; o dată pe act, avantaj cu el.","Proficiency with one tool set; once per act, advantage with it."]],
glas:[2,["Glas limpede","Clear voice"],["+2 la comunicarea cu alte specii și la ruperea lesei altuia.","+2 to communicating with other kinds and to breaking another's leash."]],
aprig:[3,["Trup aprig","Fierce body"],["+1 la atac și la daune în corp la corp.","+1 to melee attack and damage."]],
noapte:[1,["Ochi de noapte","Night eyes"],["Vedere în întuneric 18 m.","Darkvision 60 ft."]],
reface:[3,["Se reface","Mends"],["O dată pe act, acțiune bonus: recuperezi 1d8 + nivel PV.","Once per act, bonus action: regain 1d8 + level HP."]],
noroc:[2,["Norocul neamului","Kin's luck"],["O dată pe sesiune reiei un 1 natural.","Once per session reroll a natural 1."]],
simte:[3,["Simte minți","Mindsense"],["Vorbești fără cuvinte cu orice creatură aflată la 9 m.","Wordless speech with any creature within 30 ft."]],
rabda:[1,["Rabdă","Endures"],["Avantaj la salvările contra epuizării, frigului și foamei.","Advantage on saves against exhaustion, cold and hunger."]],
invata:[2,["Învață iute","Quick study"],["După ce vezi o abilitate folosită, +1 la salvările contra ei până la finalul actului.","After seeing an ability used, +1 on saves against it until the act ends."]],
medii:[2,["Două medii","Two realms"],["Te miști liber într-un al doilea mediu: apă, aer sau subteran.","Move freely in a second medium: water, air or underground."]],
firav:[-2,["Trup firav","Frail"],["−1 CA.","−1 AC."]],
incet:[-1,["Încet","Slow"],["−1,5 m viteză.","−5 ft speed."]],
greu:[-2,["Greu de înțeles","Hard to read"],["Dezavantaj la primul test social cu fiecare specie nouă.","Disadvantage on the first social check with each new kind."]],
scurt:[-1,["Viață scurtă","Brief life"],["Dezavantaj la salvările contra epuizării.","Disadvantage on saves against exhaustion."]],
loc:[-2,["Legat de loc","Place-bound"],["În afara mediului propriu, −2 la inițiativă.","Outside your own medium, −2 to initiative."]],
foc:[-1,["Sfială de foc","Flame-shy"],["Dezavantaj la salvările contra fricii lângă foc deschis.","Disadvantage on fear saves near open fire."]],
singur:[-1,["Singuratic","Loner"],["Nu poți primi acțiunea Ajutor.","You cannot receive the Help action."]],
poft:[-1,["Pofticios","Hungry"],["Rații duble; fără ele, un nivel de epuizare la finalul actului.","Double rations; without them, one level of exhaustion when the act ends."]],
vede:[-1,["Vede prost","Dim sight"],["Dezavantaj la Percepția vizuală peste 18 m.","Disadvantage on visual Perception beyond 60 ft."]]};
const AX=[ // patru axe de ethos; fiecare are doi poli: [negativ, pozitiv]
{n:[["Precaut","Wary"],["Curios","Curious"]],e:[["+2 la observarea capcanelor și a ambuscadelor.","+2 to spotting traps and ambushes."],["+2 la primul test făcut asupra unui lucru necunoscut.","+2 on the first check made on something unknown."]]},
{n:[["Blând","Gentle"],["Aprig","Fierce"]],e:[["+2 la calmarea unei creaturi și la ruperea lesei.","+2 to calming a creature and to breaking a leash."],["+2 la daune în prima rundă a fiecărei lupte.","+2 damage in the first round of each fight."]]},
{n:[["Singur","Solitary"],["Roi","Swarm"]],e:[["+2 la teste când niciun aliat nu e la 9 m de tine.","+2 on checks when no ally is within 30 ft."],["+1 la atac când un aliat e lângă țintă.","+1 to attack when an ally is next to the target."]]},
{n:[["Semn","Sign"],["Trup","Body"]],e:[["+2 la descifrarea runelor, ordinelor și sigiliilor.","+2 to deciphering runes, orders and seals."],["+2 la testele de forță și de rezistență fizică.","+2 on strength and physical endurance checks."]]}];
const ORI={
atelier:[["Născut în atelier","Workshop-born"],["Doar pentru calea uplift. Primești darurile de atelier ale speciei tale, dar porți Urma lesei: chiar și cu lesa ruptă, DM-ul îți poate impune dezavantaj o dată pe sesiune.","Uplift path only. You gain your kind's workshop gifts, but carry the Leash Scar: even with the leash broken, the DM may impose disadvantage on you once per session."]],
pribeag:[["Pribeag","Wanderer"],["Fără casă: ignori terenul dificil natural. Masa de comandă îți poate da un contract (obiectiv bonus) pe act; împlinit, primești inspirație.","Homeless: you ignore natural difficult terrain. The command table may give you one contract (bonus objective) per act; fulfilled, you gain inspiration."]],
ultimul:[["Ultimul din neam","Last of the kin"],["Avantaj la salvările contra fricii. Nu poți lua „Neam numeros”.","Advantage on fear saves. You cannot take “Many kin”."]],
crescut:[["Crescut de alt neam","Raised by another kind"],["Alegi o categorie NOMIA: +2 la testele sociale cu ea și îi înțelegi semnele.","Choose a NOMIA category: +2 on social checks with it and you understand its signs."]],
ruina:[["Copil al ruinei","Child of the ruin"],["Cunoști mașinile de asediu: avantaj la sabotarea lor.","You know siege engines: advantage on sabotaging them."]],
ales:[["Ales","Chosen"],["O dată pe sesiune ai o viziune: DM-ul îți dă un indiciu adevărat.","Once per session you have a vision: the DM gives you one true clue."]],
semnal:[["Trezit de un semnal","Woken by a signal"],["Nu poți fi surprins în Actul I.","You cannot be surprised in Act I."]],
radacina:[["Rădăcină veche","Old root"],["+1 PV pe nivel.","+1 HP per level."]],
legamant:[["Legământ de roi","Swarm pact"],["O dată pe act, când un aliat alăturat e lovit, iei tu lovitura.","Once per act, when an adjacent ally is hit, you take the hit instead."]],
prada:[["Fostă pradă","Once prey"],["Avantaj la Furișare cât timp ești urmărit.","Advantage on Stealth while you are being hunted."]]};
const ASC={ // căi de ascensiune: cum ajunge X la post-X; ramura se alege la trans-X, darul vine la post-X
carne:[["Calea Cărnii","Path of Flesh"],["Mulțime · Linie · Schimbare","Many · Line · Change"],["Alegi o ramură: un al doilea trup (o dată pe sesiune revii cu 1 PV când cazi), +2 la o caracteristică, sau o trăsătură în plus de cost 2.","Choose a branch: a second body (once per session return at 1 HP when you fall), +2 to one ability, or one extra trait of cost 2."]],
masina:[["Calea Mașinii","Path of the Machine"],["Grefă · Strămutare","Graft · Transfer"],["Imun la otravă și boală; o dată pe act ignori o stare (orbit, asurzit sau înspăimântat).","Immune to poison and disease; once per act ignore one condition (blinded, deafened or frightened)."]],
adanc:[["Calea Adâncului","Path of the Deep"],["Patroni: Tăcerea · Foamea · Oglinda","Patrons: the Silence · the Hunger · the Mirror"],["O dată pe act adaugi 1d6 la orice aruncare; dacă zarul arată 1, patronul cere ceva în schimb (hotărăște DM-ul).","Once per act add 1d6 to any roll; if the die shows 1, the patron asks for something in return (DM's call)."]],
cor:[["Calea Corului","Path of the Chorus"],["Pereche · Stol","Pair · Flock"],["Împarți simțurile cu un aliat ales; o dată pe act îi cedezi acțiunea ta.","Share senses with one chosen ally; once per act give them your action."]],
arhiva:[["Calea Arhivei","Path of the Archive"],["Cântec · Scriere","Song · Script"],["O dată pe act ai competență la orice test. Dacă pieri, un aliat ales primește +1 permanent la un test.","Once per act be proficient in any check. If you die, one chosen ally gains a permanent +1 on one check."]]};
const OPP={firav:"piele",piele:"firav",incet:"iute",iute:"incet",vede:"noapte",noapte:"vede",singur:"neam",neam:"singur"}; // trăsături care se exclud
const cost=k=>TR[k][0],usedPts=b=>b.tr.reduce((a,k)=>a+cost(k),0),refund=b=>-b.tr.reduce((a,k)=>a+Math.min(0,cost(k)),0),ethPts=b=>b.eth.reduce((a,v)=>a+Math.abs(v),0);
function autoB(x,path){const r=rng(hash("4x"+x[0])),m=x[8]==null?31:x[8],R=x[5],D=x[6],C=x[7],cat=x[4],has=i=>m>>i&1,P=S.pts||10;
  let neg=[];if(C<.35)neg.push("greu");if(R<.12&&D<.5)neg.push("firav");if(/Non-neuronale|E: România/.test(cat))neg.push("incet","loc");if(!has(0)&&D<.4)neg.push("vede");
  const extra=["foc","singur","poft","scurt"];while(neg.length<2)neg.push(extra.splice(Math.floor(r()*extra.length),1)[0]);
  let rf=0;neg=neg.filter(k=>rf-cost(k)<=6&&(rf-=cost(k),true));
  const pref=[];if(R>=.5)pref.push("aprig");if(D>=.78)pref.push("piele");if(C>=.6)pref.push("glas");if(has(0))pref.push("maini");if(has(1))pref.push("minte");if(has(2))pref.push("reface");if(has(3))pref.push("neam");if(has(4))pref.push("simte");
  if(/Cetacee|Cefalopode|Păsări/.test(cat))pref.push("medii");if(/Păsări/.test(cat))pref.push("iute");
  for(let i=pref.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[pref[i],pref[j]]=[pref[j],pref[i]];}
  const rest=Object.keys(TR).filter(k=>cost(k)>0&&!pref.includes(k));while(rest.length)pref.push(rest.splice(Math.floor(r()*rest.length),1)[0]);
  let left=P+rf;const tr=neg.slice();for(const k of pref)if(cost(k)<=left&&!tr.includes(OPP[k])){tr.push(k);left-=cost(k);}
  const ax=[[D>=.5?1:-1,Math.abs(D-.5)],[R>=.22?1:-1,Math.abs(R-.22)*2.5+.05],[has(3)?1:-1,/Colectiv|Insecte/.test(cat)?.6:.25],[has(0)&&!has(1)?1:has(1)&&!has(0)?-1:(r()<.5?1:-1),has(0)!==has(1)?.3:.05]];
  const ord=[0,1,2,3].sort((a,b)=>ax[b][1]-ax[a][1]),eth=[0,0,0,0];eth[ord[0]]=ax[ord[0]][0]*2;eth[ord[1]]=ax[ord[1]][0];
  const ok=Object.keys(ORI).filter(k=>k!=="atelier"&&!(k==="ultimul"&&tr.includes("neam"))),cand=["masina","arhiva","carne","cor","adanc"].filter((k,i)=>has(i));
  return{tr,eth,or:path==="u"?"atelier":ok[Math.floor(r()*ok.length)],asc:cand[Math.floor(r()*cand.length)]||"carne"};}
function getB(p){const x=nhBy(p.nh);if(!x)return null;const b=p.b||autoB(x,p.path);if(p.path==="u")b.or="atelier";else if(b.or==="atelier")b.or="pribeag";return b;}
const ethName=(i,v)=>(Math.abs(v)===2?L(["Convingere","Conviction"])+": ":"")+L(AX[i].n[v>0?1:0]);
function bLine(b){return`<span class="mut">${b.tr.map(k=>L(TR[k][1])).join(", ")} · ${b.eth.map((v,i)=>v?ethName(i,v):"").filter(Boolean).join(", ")} · ${L(ORI[b.or][0])} · ${L(ASC[b.asc][0])}</span>`;}
function bFull(b){return`<ul>${b.tr.map(k=>`<li><b>${L(TR[k][1])}</b> (${cost(k)>0?"+":""}${cost(k)}): ${L(TR[k][2])}</li>`).join("")}</ul>
  <p>${b.eth.map((v,i)=>v?`<b>${ethName(i,v)}</b>: ${L(AX[i].e[v>0?1:0])}${Math.abs(v)===2?" "+L(["Convingerea trece la masă: o dată pe act, un aliat cu același pol primește și el bonusul.","Conviction spreads at the table: once per act an ally sharing the pole gets the bonus too."]):""}`:"").filter(Boolean).join("<br>")}</p>
  <p><b>${L(["Origine","Origin"])} · ${L(ORI[b.or][0])}:</b> ${L(ORI[b.or][1])}</p>
  <p><b>${L(ASC[b.asc][0])}</b> (${L(ASC[b.asc][1])}) — post-X: ${L(ASC[b.asc][2])}</p>`;}
let edit=-1;
function edB(f){const p=S.players[edit];if(!p)return;p.b=p.b||getB(p);f(p.b);save();rNh();}
function edTr(k){edB(b=>{const i=b.tr.indexOf(k);if(i>=0){b.tr.splice(i,1);if(usedPts(b)>(S.pts||10))b.tr.push(k);}
  else if(b.tr.includes(OPP[k])){}else if(cost(k)>0?usedPts(b)+cost(k)<=(S.pts||10):refund(b)-cost(k)<=6)b.tr.push(k);});}
function edEth(i,v){edB(b=>{const o=b.eth[i];b.eth[i]=v;if(ethPts(b)>3)b.eth[i]=o;});}
function edHtml(){const p=S.players[edit],x=p&&nhBy(p.nh);if(!x)return"";const b=getB(p),P=S.pts||10;
  return`<div class="card" style="background:var(--pan2)"><h3>${L(["Atelier de specie","Species workshop"])} · ${esc(p.n)} · ${x[1]} ${esc(nm(x))}</h3>
  <div class="row"><b>${L(["Puncte","Points"])}: ${usedPts(b)} / ${P}</b> <span class="mut">(${L(["slăbiciuni","weaknesses"])}: ${refund(b)} / 6)</span>
  <label>${L(["Buget","Budget"])} <select ${HND.ch("S.pts=+this.value;save();rNh()")}><option value="10" ${P===10?"selected":""}>10 (${L(["standard","standard"])})</option><option value="20" ${P===20?"selected":""}>20 (${L(["mod extins","extended mod"])})</option></select></label>
  <button class="sm" ${HND.c("delete S.players[edit].b;save();rNh()")}>${L(["Auto din datele NOMIA","Auto from NOMIA data"])}</button><button class="sm" ${HND.c("edit=-1;rNh()")}>✓</button></div>
  <div>${Object.keys(TR).map(k=>`<button class="sm ${b.tr.includes(k)?"pri":""}" style="margin:.15rem" title="${esc(L(TR[k][2]))}" ${HND.c("edTr('@0')",String(k))}>${L(TR[k][1])} ${cost(k)>0?"+":""}${cost(k)}</button>`).join("")}</div>
  <div class="row"><b>Ethos (${ethPts(b)}/3):</b>${AX.map((a,i)=>`<select ${HND.ch("edEth(@0,+this.value)",i)}>${[-2,-1,0,1,2].map(v=>`<option value="${v}" ${b.eth[i]===v?"selected":""}>${v?ethName(i,v):"—"}</option>`).join("")}</select>`).join("")}</div>
  <div class="row"><label>${L(["Origine","Origin"])} <select ${p.path==="u"?"disabled":""} ${HND.ch("edB(b=>b.or=this.value)")}>${Object.keys(ORI).filter(k=>p.path==="u"||k!=="atelier").map(k=>`<option value="${k}" ${b.or===k?"selected":""}>${L(ORI[k][0])}</option>`).join("")}</select></label>
  <label>${L(["Ascensiune","Ascension"])} <select ${HND.ch("edB(b=>b.asc=this.value)")}>${Object.keys(ASC).map(k=>`<option value="${k}" ${b.asc===k?"selected":""}>${L(ASC[k][0])}</option>`).join("")}</select></label></div>
  ${bFull(b)}</div>`;}

