/* ---------- tabs ---------- */
const TABS=["ev","ca","nh","me","lb","tu","fi","ab"];
function nav(){$("nav").innerHTML=TABS.map(k=>`<button class="${S.tab===k?"on":""}" onclick="go('${k}')">${t(k)}</button>`).join("");
  TABS.forEach(k=>$("s-"+k).className=S.tab===k?"on":"");document.querySelectorAll("[data-t]").forEach(e=>e.textContent=t(e.dataset.t));
  $("lg").innerHTML=Object.keys(LANGS).map(k=>`<option value="${k}" ${S.lang===k?"selected":""} title="${LANGS[k]}">${k.toUpperCase()}</option>`).join("");document.documentElement.lang=S.lang;document.documentElement.dir=S.lang==="yi"?"rtl":"ltr";}
function go(k){S.tab=k;save();render();}
function render(){ambient();if($("sndb"))$("sndb").textContent=S.snd?"🔊":"🔈";nav();({ev:rEv,ca:rCa,nh:rNh,me:rMe,lb:rLb,tu:rTu,fi:rFi,ab:rAb})[S.tab]();}
function setLang(v){const ks=Object.keys(LANGS),l=LANGS[v]?v:ks[(ks.indexOf(S.lang)+1)%ks.length];loadLang(l,()=>{S.lang=l;save();render();},()=>{render();const o=$("lg").querySelector(`option[value="${l}"]`);if(o){o.disabled=true;o.title=LANGS[l]+" — lang/"+l+".js?";}});}
function fs(d){S.fs=Math.max(12,Math.min(26,S.fs+d*2));save();acc();}
function hc(){S.hc=!S.hc;save();acc();}
function acc(){document.documentElement.style.setProperty("--fs",S.fs+"px");document.body.classList.toggle("hc",S.hc);}

