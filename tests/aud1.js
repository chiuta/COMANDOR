const {chromium}=require("playwright");
(async()=>{const b=await chromium.launch();const url="file://"+require("path").resolve(__dirname,"../COMANDOR.html");
const X='<img src=x onerror="window.__xss=(window.__xss||0)+1">';
const c=await b.newContext({locale:"ro-RO"});const p=await c.newPage();const errs=[];p.on("pageerror",e=>errs.push(String(e).slice(0,160)));p.on("dialog",d=>d.accept());
await p.goto(url);await p.evaluate(()=>{try{prSkip();}catch(e){}});
// 1. XSS: nume ostile peste tot
const r=await p.evaluate(async X=>{window.__xss=0;const bad=X;
  S.players=[{n:bad,c:bad,nh:bad,path:"t"},{n:"🤖 "+bad,c:"",nh:"",path:"u"}];S.dms=[{n:bad}].concat(S.dms||[]);
  S.tables=[{dm:{n:bad},pl:[{n:bad}],obj:[1,0,0],ini:[],al:0,dg:0}];S.notes=[{t:0,x:bad,n:bad}];S.marks=[{t:0,x:bad}];
  S.cust={a:[[bad,bad,45],[bad,bad,45],[bad,bad,45]],m:[]};
  try{clean();}catch(e){return "clean:"+e.message}
  try{custApply();}catch(e){}
  const tabs=["pr","ev","ca","nh","me","lb","tu","fi","ab"];const out=[];
  for(const t of tabs){try{go(t);}catch(e){out.push(t+":"+e.message.slice(0,60));}await new Promise(r=>setTimeout(r,120));}
  try{sumTxt();fisaSeara();}catch(e){out.push("sum:"+e.message)}
  await new Promise(r=>setTimeout(r,600));return {xss:window.__xss,errs:out,iframeXss:(document.querySelector("iframe")&&document.querySelector("iframe").contentDocument.querySelectorAll("img").length)};},X);
console.log("XSS probe:",JSON.stringify(r));
// 2. copie malformată / ostilă
const bads=[ '{"__proto__":{"polluted":1},"lang":"ro"}','{"lang":"ro","players":"x","tables":5,"alert":"NaN","tier":99,"cust":{"a":"zz"}}','{"lang":"ro","players":'+JSON.stringify(Array(5000).fill({n:"A".repeat(5000)}))+'}','[1,2]','null','{"ev":1,"tables":[null,1,{"pl":null,"obj":"x"}],"tokens":[{}],"tour":{"p":0}}'];
for(const [i,s] of bads.entries()){const c2=await b.newContext({locale:"ro-RO"});const q=await c2.newPage();const e2=[];q.on("pageerror",e=>e2.push(String(e).slice(0,100)));q.on("dialog",d=>d.accept());await q.goto(url);
 await q.evaluate(s=>{try{localStorage.setItem("comandor",s);}catch(e){}},s);await q.reload();await q.waitForTimeout(500);
 const st=await q.evaluate(()=>{try{for(const t of ["ev","ca","nh","me","lb","tu","fi","ab"])go(t);return "ok polluted="+({}).polluted;}catch(e){return "ERR "+e.message.slice(0,80);}});
 console.log("backup",i,st,e2.length?e2.join("|"):"");await c2.close();}
// 3. localStorage plin
const c3=await b.newContext({locale:"ro-RO"});const q=await c3.newPage();const e3=[];q.on("pageerror",e=>e3.push(String(e).slice(0,100)));await q.goto(url);
await q.evaluate(()=>{try{prSkip();}catch(e){}Storage.prototype.setItem=function(){throw new DOMException("full","QuotaExceededError");};});
const st3=await q.evaluate(()=>{try{S.alert=3;save();go("ab");return "ok";}catch(e){return "ERR "+e.message;}});console.log("storage full:",st3,e3.join("|"));
// 4. localStorage corupt
const c4=await b.newContext({locale:"ro-RO"});const q4=await c4.newPage();const e4=[];q4.on("pageerror",e=>e4.push(String(e).slice(0,100)));await q4.goto(url);
await q4.evaluate(()=>{localStorage.setItem("comandor","{not json");localStorage.setItem("comandor-snap","zzz");localStorage.setItem("comandor-ui","7");localStorage.setItem("comandor-martor","{}");localStorage.setItem("comandor-teren","\"x\"");});await q4.reload();await q4.waitForTimeout(400);
console.log("corupt:",await q4.evaluate(()=>{try{go("ab");return "ok "+!!document.getElementById("ma-b");}catch(e){return "ERR "+e.message}}),e4.join("|"));
console.log("errors:",JSON.stringify(errs));await b.close();})();
