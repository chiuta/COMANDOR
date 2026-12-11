const {chromium}=require("playwright");
(async()=>{const b=await chromium.launch();const url="file://"+require("path").resolve(__dirname,"../COMANDOR.html");
const c=await b.newContext({locale:"ro-RO"});const p=await c.newPage();const errs=[];p.on("pageerror",e=>errs.push(String(e).slice(0,160)));p.on("dialog",d=>d.accept());
await p.goto(url);await p.evaluate(()=>{try{prSkip();}catch(e){}});
const enc=o=>"CMD1:"+Buffer.from(encodeURIComponent(JSON.stringify(o)).replace(/%([0-9A-F]{2})/g,(m,h)=>String.fromCharCode(parseInt(h,16))),"binary").toString("base64");
const cases={tabBadIdx:{k:"tab",i:99,al:5},tabNeg:{k:"tab",i:-1},globStr:{k:"glob",alert:"x",dmg:1e99,tables:"zz"},globHuge:{k:"glob",alert:1e12,dmg:-5,act:99,tables:Array(500).fill({al:1e9,dg:1e9,obj:[1,1,1]})},proto:JSON.parse('{"k":"glob","__proto__":{"x":1},"tables":[{"__proto__":{"y":2}}]}'),nul:null,num:5,xss:{k:"tab",i:0,nt:[{t:0,x:"<img src=x onerror=window.__x=1>"}],mk:[{t:0,x:"<b>"}]}};
for(const [k,v] of Object.entries(cases)){const r=await p.evaluate(({s})=>{try{S.tables=S.tables.length?S.tables:[{dm:null,pl:[],obj:[0,0,0],ini:[],al:0,dg:0}];go("me");let sx=document.getElementById("sx");if(!sx){sx=document.createElement("textarea");sx.id="sx";document.body.appendChild(sx);}sx.value=s;syncIn();for(const t of ["ev","me","lb","ab"])go(t);return "ok alert="+S.alert+" dmg="+S.dmg+" x="+window.__x+" p="+({}).x+({}).y;}catch(e){return "ERR "+e.message.slice(0,90);}},{s:enc(v)});console.log(k,r);}
console.log("errors:",JSON.stringify(errs));await b.close();})();
