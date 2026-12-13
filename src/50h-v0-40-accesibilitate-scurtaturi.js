/* ---------- v0.40: accesibilitate (salt la conținut, tastatură, focus, atingere, mișcare redusă) și copie de rezervă mai robustă ---------- */
const A11Y40={maxBak:5*1024*1024,keys:{1:"ev",2:"ca",3:"nh",4:"me",5:"lb",6:"tu",7:"fi",8:"ab"}};
(function(){
  const st=document.createElement("style");
  st.textContent=`.skip40{position:absolute;left:.5rem;top:-4rem;z-index:50;background:var(--acc);color:#1a1408;padding:.5rem .9rem;border-radius:6px;font-weight:bold;text-decoration:none}.skip40:focus{top:.5rem}
button:focus-visible,select:focus-visible,input:focus-visible,a:focus-visible,summary:focus-visible,[tabindex]:focus-visible{outline:3px solid var(--acc);outline-offset:2px}
main:focus{outline:none}
@media(pointer:coarse){button,select,input:not([type=checkbox]):not([type=radio]){min-height:44px}button.sm{min-width:44px}}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{transition-duration:.01ms!important;animation-duration:.01ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}`;
  document.head.appendChild(st);
  const m=document.querySelector("main");if(m){m.id="main";m.tabIndex=-1;}
  const a=document.createElement("a");a.className="skip40 noprint";a.href="#main";a.id="skip40";
  a.onclick=e=>{e.preventDefault();const x=$("main");if(x)x.focus();};
  document.body.insertBefore(a,document.body.firstChild);
  const live=document.createElement("div");live.id="live40";live.className="noprint";live.setAttribute("role","status");live.setAttribute("aria-live","polite");
  live.style.cssText="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap";document.body.appendChild(live);
})();
/* etichete în limba curentă, plus semantica barei de file */
const nav40=nav;
nav=function(){nav40();
  const a=$("skip40");if(a)a.textContent=L(["Sari la conținut","Skip to content"]);
  const n=$("nav");n.setAttribute("aria-label",L(["Secțiuni","Sections"]));
  [...n.children].forEach((b,i)=>{const on=TABS[i]===S.tab;if(on)b.setAttribute("aria-current","page");else b.removeAttribute("aria-current");b.dataset.tab=TABS[i];b.title=L(["Alt+Shift+","Alt+Shift+"])+(i+1);});
  TABS.forEach(k=>{const s=$("s-"+k);if(s)s.setAttribute("aria-label",t(k));});
  try{document.title="COMANDOR — "+t(S.tab);}catch(e){}
  const l=$("live40");if(l&&A11Y40.last!==S.tab){if(A11Y40.last)l.textContent=t(S.tab);A11Y40.last=S.tab;}};
/* tastatură: săgeți/Home/End în bara de file; Alt+Shift+1…8 schimbă fila */
document.addEventListener("keydown",e=>{
  const tg=e.target,tn=tg&&tg.tagName;
  if(e.altKey&&e.shiftKey&&!e.ctrlKey&&!e.metaKey){const k=A11Y40.keys[e.key]||A11Y40.keys[(e.code||"").replace("Digit","")];if(k&&TABS.includes(k)){e.preventDefault();go(k);const b=document.querySelector('#nav [data-tab="'+k+'"]');if(b)b.focus();return;}}
  if(tg&&tg.closest&&tg.closest("#nav")&&tn==="BUTTON"&&!e.altKey&&!e.ctrlKey&&!e.metaKey){
    const bs=[...$("nav").children],i=bs.indexOf(tg),rtl=document.documentElement.dir==="rtl";let j=NaN;
    if(e.key==="ArrowRight")j=i+(rtl?-1:1);else if(e.key==="ArrowLeft")j=i+(rtl?1:-1);else if(e.key==="Home")j=0;else if(e.key==="End")j=bs.length-1;
    if(!isNaN(j)){e.preventDefault();j=(j+bs.length)%bs.length;bs[j].focus();}}
});
/* „sus”: fără derulare animată la mișcare redusă */
(function(){const u=$("up");if(u)u.onclick=()=>scrollTo({top:0,behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth"});})();
/* copia de rezervă: fișier prea mare sau citire eșuată → mesaj, nu blocaj */
const bakLoad40=bakLoad;
bakLoad=function(f){if(!f)return;
  if(f.size>A11Y40.maxBak){alert(L(["Fișierul e prea mare pentru o copie COMANDOR (peste 5 MB).","The file is too large to be a COMANDOR backup (over 5 MB)."]));return;}
  bakLoad40(f);};
