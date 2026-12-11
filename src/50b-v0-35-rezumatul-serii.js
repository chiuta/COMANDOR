/* ---------- v0.35: rezumatul serii (text de copiat sau trimis) ---------- */
function sumTxt(){const g=(f,d)=>{try{return f();}catch(e){return d;}};
  const pl=(S.players||[]).filter(p=>p&&p.n).map(p=>String(p.n).replace(/^🤖 /,"")),tb=S.tables||[];
  const L1=[L(["COMANDOR — rezumatul serii","COMANDOR — night summary"]),new Date().toISOString().slice(0,10)];
  const out=[L1.join(" · ")];
  out.push(L(["Jucători: ","Players: "])+(pl.length?pl.join(", "):"—"));
  out.push(L(["Mese: ","Tables: "])+tb.length);
  out.push(L(["Alerta taberei: ","Camp alert: "])+(S.alert|0));
  out.push(L(["Garda Comandantului: ","Commander's guard: "])+g(()=>guard(),"—"));
  out.push(L(["Lovituri date Comandantului: ","Hits on the Commander: "])+(S.dmg|0));
  if(S.pr&&S.pr.st!=null)out.push(L(["Începutul — etapa: ","The Beginning — stage: "])+S.pr.st);
  out.push("COMANDOR v"+g(()=>document.querySelector('meta[name="application-version"]').content,""));
  return out.join("\n");}
function sumShare(){const x=sumTxt();if(navigator.share){navigator.share({text:x}).catch(()=>{});return;}
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(x).then(()=>{$("sum-m").textContent=L(["Copiat.","Copied."]);}).catch(()=>{$("sum-t").select();});return;}
  $("sum-t").select();}
const rAb35=rAb;
rAb=function(){rAb35();const c=$("ui34")||$("s-ab");
  c.insertAdjacentHTML("beforeend",`<h3>${L(["Rezumatul serii","Night summary"])}</h3><textarea id="sum-t" rows="7" readonly style="width:100%">${sumTxt().replace(/&/g,"&amp;").replace(/</g,"&lt;")}</textarea>
<p><button id="sum-b">${L(["Trimite sau copiază","Share or copy"])}</button> <span id="sum-m" class="mut" role="status"></span></p>`);
  $("sum-b").onclick=sumShare;};
