/* ---------- v0.36: jurnal de teren, verificare de seară, instantanee rotative, corecturi de limbă ---------- */
function lsJ(k,d){try{const v=JSON.parse(localStorage.getItem(k));if(!v||typeof v!=="object"||Array.isArray(v)!==Array.isArray(d))return d;return Array.isArray(v)?v.filter(e=>e&&typeof e==="object"):v;}catch(e){return d;}}
function lsW(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true;}catch(e){return false;}}
function dlJson(name,o){const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(o,null,1)],{type:"application/json"}));a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),5000);}
const esc36=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;");
/* 3. instantanee: cel mult 5, la cel puțin 2 minute distanță */
const SNK="comandor-snap";let snapT=0;
const save36=save;save=function(){save36();const n=Date.now();if(n-snapT<120000)return;snapT=n;const a=lsJ(SNK,[]);a.push({t:n,s:JSON.stringify(S)});while(a.length>5)a.shift();if(!lsW(SNK,a)){a.splice(0,Math.max(1,a.length-1));lsW(SNK,a);}};
function snapRestore(i){const a=lsJ(SNK,[]);if(!a[i])return;if(!confirm(L(["Revii la starea de la ","Go back to the state from "])+new Date(a[i].t).toLocaleTimeString()+"?"))return;try{localStorage.setItem("comandor",a[i].s);}catch(e){}location.reload();}
/* 1. jurnal de teren */
const TEK="comandor-teren";
function terenAdd(){const tb=Math.max(0,+$("te-m").value||0),r=+$("te-r").value,x=$("te-x").value.slice(0,300);if(!(r>=1&&r<=5))return;const a=lsJ(TEK,[]);a.push({t:new Date().toISOString(),masa:tb,nota:r,text:x,v:(document.querySelector('meta[name="application-version"]')||{}).content,etapa:S.pr?S.pr.st:null,alerta:S.alert|0});lsW(TEK,a);$("te-x").value="";$("te-c").textContent=a.length;}
/* 2. verificare de seară */
async function chk(name,f){const el=$("vf-"+name);el.textContent="…";try{const ok=await f();el.textContent=ok?"✓":"✗";}catch(e){el.textContent="✗";}}
function verifica(){
  chk("mic",async()=>{const s=await navigator.mediaDevices.getUserMedia({audio:true});s.getTracks().forEach(t=>t.stop());return true;});
  chk("cam",async()=>{const s=await navigator.mediaDevices.getUserMedia({video:true});s.getTracks().forEach(t=>t.stop());return true;});
  chk("vib",async()=>!!(navigator.vibrate&&navigator.vibrate(120)));
  chk("voc",async()=>"speechSynthesis" in window&&speechSynthesis.getVoices().length>0);
  chk("snd",async()=>{const C=window.AudioContext||window.webkitAudioContext;const c=new C();await c.resume();const ok=c.state==="running";c.close();return ok;});
  chk("wl",async()=>"wakeLock" in navigator);
  chk("ls",async()=>{localStorage.setItem("comandor-t","1");localStorage.removeItem("comandor-t");return true;});}
/* 4. corecturi de limbă */
const CRK="comandor-corecturi";
function corAdd(){const a=$("co-a").value.trim().slice(0,300),b=$("co-b").value.trim().slice(0,300);if(!a||!b)return;const l=lsJ(CRK,[]);l.push({limba:S.lang,original:a,corectura:b});lsW(CRK,l);$("co-a").value="";$("co-b").value="";$("co-c").textContent=l.length;}
const rAb36=rAb;
rAb=function(){rAb36();const c=$("ui34")||$("s-ab"),sn=lsJ(SNK,[]);const nat=(typeof LANGX==="object"&&LANGX[S.lang]);
  c.insertAdjacentHTML("beforeend",`<h3>${L(["Verificare de seară","Evening check"])}</h3>
<p><button id="vf-b">${L(["Verifică acest telefon","Check this phone"])}</button></p>
<p class="mut">${[["mic",["Microfon","Microphone"]],["cam",["Cameră","Camera"]],["vib",["Vibrații","Vibration"]],["voc",["Voce","Voice"]],["snd",["Sunet","Sound"]],["wl",["Ecran aprins","Screen on"]],["ls",["Salvare","Saving"]]].map(([k,n])=>L(n)+": <b id=\"vf-"+k+"\">–</b>").join(" · ")}</p>
<h3>${L(["Jurnal de teren","Field log"])}</h3>
<p>${L(["Masa","Table"])} <input id="te-m" type="number" min="0" max="30" value="1" style="width:4em"> ${L(["Nota rundei","Round rating"])} <select id="te-r"><option>1</option><option>2</option><option selected>3</option><option>4</option><option>5</option></select></p>
<p><input id="te-x" maxlength="300" style="width:100%" placeholder="${L(["ce a mers, ce a blocat","what worked, what got stuck"])}"></p>
<p><button id="te-b">${L(["Notează","Add"])}</button> <button id="te-e">${L(["Salvează jurnalul","Save the log"])}</button> <span class="mut" id="te-c">${lsJ(TEK,[]).length}</span></p>
<h3>${L(["Stări anterioare","Earlier states"])}</h3>
<p>${sn.length?sn.map((x,i)=>`<button data-sn="${i}">${new Date(x.t).toLocaleTimeString()}</button>`).join(" "):'<span class="mut">—</span>'}</p>`
  +(nat?`<h3>${L(["Corecturi de limbă","Language corrections"])}</h3><p class="mut">${L(["Această limbă a fost tradusă automat și nu a fost revizuită de un vorbitor nativ. Notează aici o formulare greșită și varianta corectă, apoi salvează fișierul.","This language was machine-translated and has not been reviewed by a native speaker. Note a wrong phrase and the right one, then save the file."])}</p>
<p><input id="co-a" maxlength="300" style="width:100%" placeholder="${L(["text greșit","wrong text"])}"></p><p><input id="co-b" maxlength="300" style="width:100%" placeholder="${L(["text corect","correct text"])}"></p>
<p><button id="co-s">${L(["Adaugă","Add"])}</button> <button id="co-e">${L(["Salvează corecturile","Save corrections"])}</button> <span class="mut" id="co-c">${lsJ(CRK,[]).length}</span></p>`:""));
  $("vf-b").onclick=verifica;$("te-b").onclick=terenAdd;$("te-e").onclick=()=>dlJson("comandor-jurnal-teren.json",lsJ(TEK,[]));
  c.querySelectorAll("[data-sn]").forEach(b=>b.onclick=()=>snapRestore(+b.dataset.sn));
  if(nat){$("co-s").onclick=corAdd;$("co-e").onclick=()=>dlJson("comandor-corecturi-"+S.lang+".json",lsJ(CRK,[]).filter(x=>x.limba===S.lang));}};
