// Pachetele de limbă din lang/ (cele 19 limbi care nu sunt lipite în COMANDOR.html).
//   node scripts/lang.js export DIR   scrie sursa engleză pe bucăți (trl-*.json, nht-*.json, misc.json) pentru traducători
//   node scripts/lang.js import DIR   citește DIR/<cod>/*.json traduse și scrie lang/<cod>.js și lang/pagina.<cod>.js
//   node scripts/lang.js --check      verifică pachetele din lang/ față de textele curente din src/ și din index.html
const fs=require("fs"),path=require("path"),root=path.resolve(__dirname,".."),rd=f=>fs.readFileSync(path.join(root,f),"utf8");
const XL=["uk","ru","bg","sr","mk","hr","sk","cs","pl","el","tr","crh","sq","hy","yi","rue","rmy","eo","la"];
const ev=(src,name)=>new Function(src+"\n;return "+name)(),lineOf=(f,start)=>{const s=rd(f),i=s.indexOf(start);return s.slice(i,s.indexOf("\n",i));};
function source(){const ord=JSON.parse(rd("src/ordine.json")),mod=p=>"src/"+ord.find(f=>f.startsWith(p));
  const ENL=ev(lineOf(mod("03-"),"const ENL="),"ENL"),TPL=ev(lineOf(mod("41-"),"const TPL="),"TPL").map(r=>r[0]),NH=ev(lineOf(mod("07-"),"const NH="),"NH");
  const ids=Object.keys(ev(lineOf(mod("42-"),"const NHT="),"NHT").fr),en=new Map(NH.map(r=>[r[0],r[3]])),nht={};ids.forEach(k=>nht[k]=en.get(k)||(k==="om"?"Human":k));
  const pg=rd("index.html"),a=pg.indexOf("const T={"),page=ev(pg.slice(a,pg.indexOf("const RO_HINT",a)),"T").en;return {ENL,TPL,nht,page};}
const tok=s=>(String(s).match(/\{[a-z0-9]\}|<\/?[a-z]+>/gi)||[]).sort().join(" ");
// întoarce lista de probleme ale unui pachet față de sursă; un șir lipsă nu e problemă gravă (aplicația cade pe engleză), dar se numără
function problems(S,d,pg){const pr=[];if(!d||!Array.isArray(d.trl)||d.trl.length!==S.ENL.length)return ["trl: lungime "+(d&&d.trl&&d.trl.length)+" ≠ "+S.ENL.length];
  S.ENL.forEach((e,i)=>{const v=d.trl[i];if(typeof v!=="string"||!v.trim())pr.push("trl["+i+"] gol");else if(tok(e)!==tok(v))pr.push("trl["+i+"] marcaje: "+e.slice(0,40));});
  if(!Array.isArray(d.tpl)||d.tpl.length!==S.TPL.length)pr.push("tpl: lungime");else S.TPL.forEach((e,i)=>{if(tok(e)!==tok(d.tpl[i]||""))pr.push("tpl["+i+"] marcaje");});
  const miss=Object.keys(S.nht).filter(k=>!d.nht||typeof d.nht[k]!=="string"||!d.nht[k]);if(miss.length)pr.push("nht: lipsesc "+miss.length+" ("+miss.slice(0,3)+")");
  if(typeof d.suf!=="string"||d.suf[0]!=="-")pr.push("suf");
  if(pg){const mk=Object.keys(S.page).filter(k=>Array.isArray(S.page[k])?!(Array.isArray(pg[k])&&pg[k].length===S.page[k].length&&pg[k].every(x=>x)):!(typeof pg[k]==="string"&&pg[k].trim()));if(mk.length)pr.push("pagina: lipsesc "+mk);}else pr.push("pagina: lipsește");
  return pr;}
const packFile=l=>path.join(root,"lang",l+".js"),pageFile=l=>path.join(root,"lang","pagina."+l+".js");
function readPack(l){let d=null,pg=null;try{new Function("CMD_PACK",fs.readFileSync(packFile(l),"utf8"))((c,x)=>{if(c===l)d=x;});}catch(e){}try{new Function("CMD_PAGE",fs.readFileSync(pageFile(l),"utf8"))((c,x)=>{if(c===l)pg=x;});}catch(e){}return {d,pg};}
const cmd=process.argv[2],dir=process.argv[3]&&path.resolve(process.argv[3]);
if(cmd==="export"){const S=source();fs.mkdirSync(dir,{recursive:true});const split=(arr,n)=>{const per=arr.reduce((s,x)=>s+x.length+4,0)/n,res=[[]];let acc=0;for(const x of arr){if(acc>per&&res.length<n){res.push([]);acc=0;}res[res.length-1].push(x);acc+=x.length+4;}return res;};
  const out=(f,o)=>fs.writeFileSync(path.join(dir,f),JSON.stringify(o).replace(/","/g,'",\n"'));split(S.ENL,4).forEach((c,k)=>out("trl-"+(k+1)+".json",c));
  const ks=Object.keys(S.nht);let o=0;split(ks.map(k=>S.nht[k]),3).forEach((c,k)=>{const ob={};c.forEach((v,j)=>ob[ks[o+j]]=v);o+=c.length;out("nht-"+(k+1)+".json",ob);});
  fs.writeFileSync(path.join(dir,"misc.json"),JSON.stringify({suf:"-ism",tpl:S.TPL,page:S.page},null,1));console.log("sursă scrisă în",dir,"·",S.ENL.length,"șiruri,",S.TPL.length,"șabloane,",ks.length,"specii");}
else if(cmd==="import"){const S=source();fs.mkdirSync(path.join(root,"lang"),{recursive:true});let bad=0;const j=f=>JSON.parse(fs.readFileSync(f,"utf8"));
  for(const l of XL){const p=path.join(dir,l);if(!fs.existsSync(path.join(p,"misc.json"))){console.log(l,"— lipsește");bad++;continue;}
    try{const trl=[].concat(...[1,2,3,4].map(k=>j(path.join(p,"trl-"+k+".json")))),nht=Object.assign({},...[1,2,3].map(k=>j(path.join(p,"nht-"+k+".json")))),m=j(path.join(p,"misc.json")),d={suf:m.suf,trl,tpl:m.tpl,nht},pr=problems(S,d,m.page);
      if(pr.length){console.log(l,"PROBLEME",pr.length,pr.slice(0,4).join(" | "));bad++;continue;}
      const ser=o=>JSON.stringify(o).replace(/","/g,'",\n"');fs.writeFileSync(packFile(l),"/* COMANDOR — pachet de limbă ("+l+"), traducere automată, nerevizuită de un vorbitor nativ. Generat de scripts/lang.js. */\nCMD_PACK("+JSON.stringify(l)+","+ser(d)+");\n");
      fs.writeFileSync(pageFile(l),"/* COMANDOR — pagina de prezentare ("+l+"), traducere automată, nerevizuită. */\nCMD_PAGE("+JSON.stringify(l)+","+ser(m.page)+");\n");console.log(l,"ok");}catch(e){console.log(l,"EROARE",e.message.slice(0,90));bad++;}}
  process.exit(bad?1:0);}
else if(cmd==="--check"){const S=source();let bad=0;for(const l of XL){const {d,pg}=readPack(l),pr=problems(S,d,pg);if(pr.length){bad++;console.log(l,"PROBLEME",pr.length,pr.slice(0,3).join(" | "));}}
  console.log(bad?"pachete de limbă cu probleme: "+bad:"pachete de limbă: "+XL.length+" complete ("+S.ENL.length+" șiruri, "+S.TPL.length+" șabloane, "+Object.keys(S.nht).length+" specii)");process.exit(bad?1:0);}
else{console.log("folosire: node scripts/lang.js export DIR | import DIR | --check");process.exit(2);}
