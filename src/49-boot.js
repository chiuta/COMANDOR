/* ---------- boot ---------- */
clean();custApply();acc();julia($("hero"),hash("Varkas"),20);render();if(XL.indexOf(S.lang)>=0)loadLang(S.lang,render,()=>{});
addEventListener("scroll",()=>{$("up").style.display=scrollY>300?"block":"none";});
(function(){let day="";try{day=localStorage.getItem("comandor-bmc")||"";}catch(e){}const today=new Date().toISOString().slice(0,10);if(day===today)return;
  setTimeout(()=>{$("bmc").style.display="block";},240000);
  $("bmc").onclick=()=>{$("bmc").style.display="none";try{localStorage.setItem("comandor-bmc",today);}catch(e){}};})();
/* găzduit pe https: fișierul se păstrează pentru folosire fără rețea; deschis direct de pe disc, nu se înregistrează nimic */
if("serviceWorker" in navigator&&location.protocol==="https:")navigator.serviceWorker.register("sw.js").catch(()=>{});
