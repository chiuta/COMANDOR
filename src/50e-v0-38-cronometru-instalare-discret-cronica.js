/* ---------- v0.38: cronometru de rundă, instalare, ecran discret, cronica serii, limba telefonului ---------- */
/* limba telefonului, doar la prima deschidere (fără stare salvată) */
(function(){let fresh=false;try{fresh=localStorage.getItem("comandor")===null;}catch(e){}if(!fresh)return;
  const c=(navigator.language||"").toLowerCase().split("-")[0];
  const known=(typeof LANGX==="object"&&LANGX[c])||LANGS[c];if(known&&c!==S.lang){S.lang=c;try{langLoad(c);}catch(e){}}})();
/* cronometru de rundă */
let tmEnd=0,tmInt=null;
function tmBeep(){try{const C=window.AudioContext||window.webkitAudioContext,a=new C(),o=a.createOscillator(),g=a.createGain();o.connect(g);g.connect(a.destination);o.frequency.value=660;g.gain.setValueAtTime(.2,a.currentTime);o.start();o.stop(a.currentTime+.6);setTimeout(()=>a.close(),900);}catch(e){}try{navigator.vibrate&&navigator.vibrate([300,150,300]);}catch(e){}}
function tmShow(){const e=$("tm-o");if(!e)return;const r=Math.max(0,tmEnd-Date.now());e.textContent=tmEnd?String(Math.floor(r/60000)).padStart(2,"0")+":"+String(Math.floor(r/1000)%60).padStart(2,"0"):"—";}
function tmStart(){const m=Math.max(1,Math.min(120,+$("tm-m").value||10));tmEnd=Date.now()+m*60000;clearInterval(tmInt);tmInt=setInterval(()=>{tmShow();if(Date.now()>=tmEnd){clearInterval(tmInt);tmInt=null;tmEnd=0;tmBeep();const e=$("tm-o");if(e)e.textContent=L(["Timp!","Time!"]);}},500);tmShow();}
function tmStop(){clearInterval(tmInt);tmInt=null;tmEnd=0;tmShow();}
/* instalare */
let instEv=null;addEventListener("beforeinstallprompt",e=>{e.preventDefault();instEv=e;const b=$("in-b");if(b)b.style.display="";});
/* ecran discret */
function discret(){let o=$("dc-o");if(o)return;o=document.createElement("div");o.id="dc-o";o.className="noprint";o.setAttribute("role","button");o.tabIndex=0;o.style.cssText="position:fixed;inset:0;z-index:99;background:#000;color:#777;display:flex;align-items:center;justify-content:center;font:16px system-ui;text-align:center;padding:1rem";o.textContent=L(["Ecran ascuns — atinge de două ori pentru a-l arăta","Screen hidden — double-tap to show it"]);o.ondblclick=()=>o.remove();o.onkeydown=e=>{if(e.key==="Enter"||e.key===" ")o.remove();};document.body.appendChild(o);o.focus();}
/* cronica serii, ca fișier text */
function cronica(){const a=(()=>{try{return JSON.parse(localStorage.getItem("comandor-martor"))||[];}catch(e){return [];}})(),t=(()=>{try{return JSON.parse(localStorage.getItem("comandor-teren"))||[];}catch(e){return [];}})();
  let s=sumTxt()+"\n\n"+L(["Cronica martorului","Witness chronicle"])+"\n"+(a.length?a.map(e=>"- "+e.t+" "+e.x).join("\n"):"-")+"\n\n"+L(["Jurnal de teren","Field log"])+"\n"+(t.length?t.map(e=>"- "+e.t.slice(11,16)+" "+L(["masa ","table "])+e.masa+" "+e.nota+"/5 "+e.text).join("\n"):"-")+"\n";
  const x=document.createElement("a");x.href=URL.createObjectURL(new Blob([s],{type:"text/plain;charset=utf-8"}));x.download="comandor-cronica-"+new Date().toISOString().slice(0,10)+".txt";document.body.appendChild(x);x.click();x.remove();setTimeout(()=>URL.revokeObjectURL(x.href),5000);}
const rAb38=rAb;
rAb=function(){rAb38();const c=$("ui34")||$("s-ab");
  c.insertAdjacentHTML("beforeend",`<h3>${L(["Cronometru de rundă","Round timer"])}</h3><p><input id="tm-m" type="number" min="1" max="120" value="10" style="width:4em"> min <button id="tm-s">${L(["Pornește","Start"])}</button> <button id="tm-x">${L(["Oprește","Stop"])}</button> <b id="tm-o" role="timer" aria-live="off">—</b></p>
<h3>${L(["La masă","At the table"])}</h3><p><button id="dc-b">${L(["Ascunde ecranul","Hide the screen"])}</button> <button id="cr-b">${L(["Salvează cronica serii","Save the night chronicle"])}</button> <button id="in-b" style="${instEv?"":"display:none"}">${L(["Instalează aplicația","Install the app"])}</button></p>`);
  $("tm-s").onclick=tmStart;$("tm-x").onclick=tmStop;tmShow();$("dc-b").onclick=discret;$("cr-b").onclick=cronica;
  $("in-b").onclick=()=>{if(instEv){instEv.prompt();instEv=null;$("in-b").style.display="none";}};};
