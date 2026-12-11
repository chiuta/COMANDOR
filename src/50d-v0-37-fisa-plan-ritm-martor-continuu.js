/* ---------- v0.37: fișă de seară tipărită, plan de seară, ritm, martor, sincronizare continuă ---------- */
const MAK="comandor-martor",PLK="comandor-plan";
/* 5. fișa de seară (tipărită într-un iframe, fără a atinge pagina) */
function fisaSeara(){const tb=S.tables||[],pl=(S.players||[]).map(p=>String(p.n).replace(/^🤖 /,""));
  const h=`<!doctype html><meta charset="utf-8"><title>COMANDOR</title><style>body{font:14px system-ui;margin:1.5cm}h1{font-size:20px}table{border-collapse:collapse;width:100%}td,th{border:1px solid #444;padding:4px 6px;text-align:left;vertical-align:top}</style>
<h1>COMANDOR — ${esc36(L(["fișa serii","night sheet"]))} ${new Date().toISOString().slice(0,10)}</h1>
<p>${esc36(L(["Jucători: ","Players: "]))}${esc36(pl.join(", ")||"—")}</p>
<table><tr><th>${esc36(L(["Masa","Table"]))}</th><th>DM</th><th>${esc36(L(["Jucători","Players"]))}</th><th>${esc36(L(["Obiective","Objectives"]))}</th><th>${esc36(L(["Alertă","Alert"]))}</th></tr>
${tb.map((x,i)=>`<tr><td>${i+1}</td><td>${esc36((x.dm&&(x.dm.n||x.dm))||"—")}</td><td>${esc36((x.pl||[]).map(p=>String(p.n).replace(/^🤖 /,"")).join(", ")||"—")}</td><td>${(x.obj||[]).map(v=>v?"☑":"☐").join(" ")}</td><td>${x.al|0}</td></tr>`).join("")}</table>
<p>${esc36(L(["Alerta taberei: ","Camp alert: "]))}${S.alert|0} · ${esc36(L(["Garda: ","Guard: "]))}${(()=>{try{return guard();}catch(e){return "—";}})()}</p>
<p>${esc36(L(["Sincronizare: masa de comandă trimite „Evenimentul complet” o dată; fiecare DM trimite „Raportul mesei” după fiecare act.","Sync: the command table sends the “Full event” once; each DM sends the “Table report” after every act."]))}</p>
<p>${esc36(L(["Ordinea rundelor: ","Round order: "]))}______________________________</p>`;
  const f=document.createElement("iframe");f.style.cssText="position:fixed;width:0;height:0;border:0";document.body.appendChild(f);const d=f.contentDocument;d.open();d.write(h);d.close();
  setTimeout(()=>{try{f.contentWindow.focus();f.contentWindow.print();}catch(e){}setTimeout(()=>f.remove(),4000);},200);}
/* 8. plan de seară: minute pe act, ora de start, pauze */
function planCalc(){const g=k=>Math.max(0,Math.min(300,+$(k).value||0)),st=$("pl-s").value||"19:00";
  const m=st.split(":").map(Number),t0=(m[0]||0)*60+(m[1]||0),act=g("pl-a"),pz=g("pl-p"),n=Math.max(1,Math.min(9,+$("pl-n").value||3));
  const f=x=>String(Math.floor(x/60)%24).padStart(2,"0")+":"+String(x%60).padStart(2,"0");let t=t0,rows=[];
  for(let i=1;i<=n;i++){rows.push(L(["Actul ","Act "])+i+": "+f(t)+"–"+f(t+act));t+=act;if(i<n&&pz){rows.push(L(["Pauză ","Break "])+f(t)+"–"+f(t+pz));t+=pz;}}
  rows.push(L(["Final: ","End: "])+f(t));$("pl-o").innerHTML=rows.map(esc36).join("<br>");lsW(PLK,{s:st,a:act,p:pz,n});}
/* 6. ritm: mesele rămase în urmă */
function ritmTxt(){const tb=S.tables||[];if(tb.length<2)return L(["Sunt necesare cel puțin două mese.","At least two tables are needed."]);
  const d=tb.map(x=>(x.obj||[]).filter(Boolean).length),mx=Math.max(...d),out=[];
  d.forEach((v,i)=>{if(mx-v>=2)out.push(L(["Masa ","Table "])+(i+1)+L([` are ${v} din 3 obiective, față de ${mx} la cea mai avansată: oferă-i un indiciu în plus sau o scurtătură în poveste.`,` has ${v} of 3 objectives against ${mx} at the leading table: give it an extra hint or a shortcut in the story.`]));});
  return out.length?out.join(" "):L(["Mesele sunt apropiate ca ritm.","The tables are close in pace."]);}
/* 7. martor */
function martorAdd(){const x=$("ma-x").value.trim().slice(0,300);if(!x)return;const a=lsJ(MAK,[]);a.push({t:new Date().toISOString().slice(11,16),x});lsW(MAK,a);$("ma-x").value="";martorDraw();}
function martorDraw(){const a=lsJ(MAK,[]);$("ma-l").innerHTML=a.slice(-8).map(e=>"<div>"+esc36(e.t)+" · "+esc36(e.x)+"</div>").join("");}
const sumTxt37=sumTxt;sumTxt=function(){let s=sumTxt37();const a=lsJ(MAK,[]);if(a.length)s+="\n"+L(["Martor: ","Witness: "])+a.slice(-6).map(e=>e.t+" "+e.x).join(" | ");return s;};
/* 9. sincronizare continuă: emitere (cod reînnoit la 4 s) și primire (scanare în buclă) */
let ctEmit=null,ctStream=null,ctLast="";
function ctOverlay(){let o=$("ct-o");if(o)return o;o=document.createElement("div");o.id="ct-o";o.className="noprint";o.style.cssText="position:fixed;right:8px;bottom:8px;z-index:50;background:var(--pan,#222);color:var(--ink,#eee);border:1px solid var(--line,#555);border-radius:8px;padding:6px;max-width:260px";document.body.appendChild(o);return o;}
function ctStop(){if(ctEmit){clearInterval(ctEmit);ctEmit=null;}if(ctStream){ctStream.getTracks().forEach(t=>t.stop());ctStream=null;}const o=$("ct-o");if(o)o.remove();}
function ctCode(){const o=S.my>0&&S.tables[S.my-1]?Object.assign({k:"tab",i:S.my-1,cr:!!S.crystal,mk:(S.marks||[]).filter(m=>m.t===S.my-1),nt:(S.notes||[]).filter(n=>n.t===S.my-1)},tbRep(S.tables[S.my-1])):{k:"glob",alert:S.alert,dmg:S.dmg,act:S.act,cr:!!S.crystal,tables:S.tables.map(tbRep)};return enc(o);}
function ctEmite(){ctStop();const o=ctOverlay();o.innerHTML=`<canvas id="ct-c" style="width:100%;border-radius:6px"></canvas><div class="mut" id="ct-m"></div><button id="ct-x">${esc36(L(["Oprește","Stop"]))}</button>`;$("ct-x").onclick=ctStop;
  const tick=()=>{const s=ctCode(),ok=qrDraw($("ct-c"),s);$("ct-m").textContent=ok?L(["Cod reînnoit la 4 s","Code refreshed every 4 s"]):L(["Prea lung pentru QR; folosește codul text.","Too long for QR; use the text code."]);};tick();ctEmit=setInterval(tick,4000);}
async function ctPrimeste(){ctStop();if(!("BarcodeDetector" in window)||!navigator.mediaDevices){alert(L(["Acest browser nu poate scana coduri QR.","This browser cannot scan QR codes."]));return;}
  try{ctStream=await navigator.mediaDevices.getUserMedia({video:{facingMode:"environment"}});}catch(e){return;}
  const o=ctOverlay();o.innerHTML=`<video id="ct-v" playsinline muted style="width:100%;border-radius:6px"></video><div class="mut" id="ct-m"></div><button id="ct-x">${esc36(L(["Oprește","Stop"]))}</button>`;$("ct-x").onclick=ctStop;
  const v=$("ct-v");v.srcObject=ctStream;await v.play();const det=new BarcodeDetector({formats:["qr_code"]});
  const loop=async()=>{if(!ctStream||!document.body.contains(v))return;try{const r=await det.detect(v);const h=r.find(q=>String(q.rawValue).startsWith("CMD1:"));
    if(h&&h.rawValue!==ctLast){let k="";try{k=dec(h.rawValue).k;}catch(e){}if(k==="tab"||k==="glob"){ctLast=h.rawValue;$("ct-m").textContent=L(["Primit ","Received "])+new Date().toLocaleTimeString();const sx=$("sx");if(sx){sx.value=h.rawValue;syncIn();}else{const keep=document.createElement("textarea");keep.id="sx";keep.style.display="none";document.body.appendChild(keep);keep.value=h.rawValue;syncIn();keep.remove();}}}}catch(e){}setTimeout(loop,300);};loop();}
const rAb37=rAb;
rAb=function(){rAb37();const c=$("ui34")||$("s-ab"),p=lsJ(PLK,{s:"19:00",a:45,p:10,n:3});
  c.insertAdjacentHTML("beforeend",`<h3>${L(["Plan de seară","Evening plan"])}</h3>
<p>${L(["Start","Start"])} <input id="pl-s" type="time" value="${p.s}"> ${L(["acte","acts"])} <input id="pl-n" type="number" min="1" max="9" value="${p.n}" style="width:3.5em"> ${L(["min/act","min/act"])} <input id="pl-a" type="number" min="5" max="300" value="${p.a}" style="width:4em"> ${L(["pauză","break"])} <input id="pl-p" type="number" min="0" max="60" value="${p.p}" style="width:3.5em"></p><p id="pl-o" class="mut"></p>
<h3>${L(["Ritm între mese","Pace between tables"])}</h3><p id="ri-t" class="mut"></p>
<h3>${L(["Martor","Witness"])}</h3><p><input id="ma-x" maxlength="300" style="width:100%" placeholder="${L(["un eveniment pentru cronică","an event for the chronicle"])}"></p><p><button id="ma-b">${L(["Notează","Add"])}</button></p><div id="ma-l" class="mut"></div>
<h3>${L(["Fișa serii și sincronizare","Night sheet and sync"])}</h3><p><button id="fs-b">${L(["Tipărește fișa serii","Print the night sheet"])}</button> <button id="ct-e">${L(["Emite continuu","Broadcast"])}</button> <button id="ct-r">${L(["Primește continuu","Receive"])}</button></p>`);
  ["pl-s","pl-n","pl-a","pl-p"].forEach(k=>$(k).oninput=planCalc);planCalc();$("ri-t").textContent=ritmTxt();$("ma-b").onclick=martorAdd;martorDraw();$("fs-b").onclick=fisaSeara;$("ct-e").onclick=ctEmite;$("ct-r").onclick=ctPrimeste;};
