/* ---------- v0.34: copie de rezervă în fișier, ecran aprins, mărime text ---------- */
const UIK="comandor-ui";
function uiGet(){try{return JSON.parse(localStorage.getItem(UIK)||"{}")||{};}catch(e){return {};}}
function uiSet(o){try{localStorage.setItem(UIK,JSON.stringify(o));}catch(e){}}
let wl=null;
function wlOn(){if(!("wakeLock" in navigator))return;navigator.wakeLock.request("screen").then(l=>{wl=l;l.addEventListener("release",()=>{if(wl===l)wl=null;});}).catch(()=>{});}
function wlOff(){if(wl){try{wl.release();}catch(e){}wl=null;}}
function uiApply(){const u=uiGet();const z=[1,1.15,1.3,1.5][u.z|0]||1;document.body.style.zoom=z===1?"":String(z);if(u.w)wlOn();else wlOff();}
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible"&&uiGet().w&&!wl)wlOn();});
function bakSave(){const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(S)],{type:"application/json"}));a.download="comandor-copie-"+new Date().toISOString().slice(0,10)+".json";document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),5000);}
function bakLoad(f){if(!f)return;const r=new FileReader();r.onload=()=>{let o;try{o=JSON.parse(String(r.result));}catch(e){o=null;}
  if(!o||typeof o!=="object"||Array.isArray(o)||!o.lang&&!o.pr&&!o.ev){alert(L(["Fișierul nu pare o copie COMANDOR.","The file does not look like a COMANDOR backup."]));return;}
  if(!confirm(L(["Înlocuiești progresul de pe acest dispozitiv cu cel din fișier?","Replace the progress on this device with the one in the file?"])))return;
  try{localStorage.setItem("comandor",JSON.stringify(o));}catch(e){}location.reload();};r.readAsText(f);}
const rAb34=rAb;
rAb=function(){rAb34();const u=uiGet();
  $("s-ab").insertAdjacentHTML("beforeend",`<div class="card" id="ui34"><h3>${L(["Pe acest dispozitiv","On this device"])}</h3>
<p><button id="bak-s">${L(["Salvează o copie în fișier","Save a backup file"])}</button> <label class="btn"><button type="button" id="bak-l">${L(["Încarcă o copie","Load a backup"])}</button><input type="file" id="bak-f" accept=".json,application/json" style="display:none"></label></p>
<p><label><input type="checkbox" id="ui-w" ${u.w?"checked":""} ${"wakeLock" in navigator?"":"disabled"}> ${L(["Ține ecranul aprins","Keep the screen on"])}</label></p>
<p>${L(["Mărime text","Text size"])}: <button id="ui-z0" aria-label="A−">A−</button> <button id="ui-z1" aria-label="A+">A+</button> <span class="mut">${[100,115,130,150][u.z|0]||100}%</span></p></div>`);
  $("bak-s").onclick=bakSave;$("bak-l").onclick=()=>$("bak-f").click();$("bak-f").onchange=e=>bakLoad(e.target.files[0]);
  $("ui-w").onchange=e=>{const o=uiGet();o.w=e.target.checked?1:0;uiSet(o);uiApply();};
  $("ui-z0").onclick=()=>{const o=uiGet();o.z=Math.max(0,(o.z|0)-1);uiSet(o);uiApply();rAb();};
  $("ui-z1").onclick=()=>{const o=uiGet();o.z=Math.min(3,(o.z|0)+1);uiSet(o);uiApply();rAb();};};
uiApply();
