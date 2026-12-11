/* ---------- v0.39: ajutor cu scurtături (?), semantică pentru cititoare de ecran ---------- */
function helpOpen(){if($("hlp-o"))return;const prev=document.activeElement,o=document.createElement("div");o.id="hlp-o";o.setAttribute("role","dialog");o.setAttribute("aria-modal","true");o.setAttribute("aria-labelledby","hlp-t");
  o.style.cssText="position:fixed;inset:0;z-index:96;background:rgba(0,0,0,.7);display:flex;align-items:center;justify-content:center;padding:1rem";
  const rows=[["?",L(["Această fereastră","This window"])],["Esc",L(["Închide","Close"])],["Tab / Shift+Tab",L(["Următorul / precedentul control","Next / previous control"])],["← ↑ → ↓",L(["Mișcare în labirint și în prolog","Move in the labyrinth and the prologue"])],["F / "+L(["Spațiu","Space"]),L(["Tragi în labirint","Fire in the labyrinth"])],["A+ / A−",L(["Mărime text","Text size"])],["◐",L(["Contrast ridicat","High contrast"])]];
  o.innerHTML=`<div class="card" style="max-width:26rem;width:100%;max-height:90vh;overflow:auto"><h2 id="hlp-t" style="margin-top:0">${L(["Scurtături de tastatură","Keyboard shortcuts"])}</h2><dl>${rows.map(r=>`<dt><kbd>${r[0].replace(/&/g,"&amp;").replace(/</g,"&lt;")}</kbd></dt><dd style="margin:0 0 .5rem">${r[1]}</dd>`).join("")}</dl><button id="hlp-x">${L(["Închide","Close"])}</button></div>`;
  document.body.appendChild(o);const x=$("hlp-x");x.focus();
  const close=()=>{o.remove();removeEventListener("keydown",key,true);try{prev&&prev.focus&&prev.focus();}catch(e){}};
  const key=e=>{if(e.key==="Escape"){e.preventDefault();e.stopPropagation();close();}else if(e.key==="Tab"){e.preventDefault();x.focus();}};
  addEventListener("keydown",key,true);x.onclick=close;o.onclick=e=>{if(e.target===o)close();};}
addEventListener("keydown",e=>{if(e.key==="?"&&!/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)&&!e.ctrlKey&&!e.metaKey&&!e.altKey){e.preventDefault();helpOpen();}});
/* semantică: navigare numită, fila curentă, comutatoare cu stare, pânza decorativă ascunsă */
function semantica(){try{const n=$("nav");if(n){n.setAttribute("aria-label",L(["Secțiuni","Sections"]));n.querySelectorAll("button").forEach(b=>{if(b.classList.contains("on"))b.setAttribute("aria-current","page");else b.removeAttribute("aria-current");});}
  const h=$("hero");if(h){h.setAttribute("aria-hidden","true");}
  [["sndb",S.snd],["musb",S.mus]].forEach(([id,v])=>{const b=$(id);if(b)b.setAttribute("aria-pressed",v?"true":"false");});
  const a=document.querySelector("#aa button[onclick='hc()']");if(a)a.setAttribute("aria-pressed",S.hc?"true":"false");
  [["sndb",["Sunet","Sound"]],["musb",["Muzică","Music"]]].forEach(([id,l])=>{const b=$(id);if(b&&!b.getAttribute("aria-label"))b.setAttribute("aria-label",L(l));});}catch(e){}}
const nav5=nav;nav=function(){nav5();semantica();};
const hc5=hc;hc=function(){hc5();semantica();};
const sndT5=sndToggle;sndToggle=function(){sndT5();semantica();};
const musT5=musToggle;musToggle=function(){musT5();semantica();};
try{semantica();}catch(e){}
