// Verifică pachetele de limbă din lang/ față de textele curente din src/ (rulează în `npm test`).
//   node scripts/lang.js --check
// Ultimul șir din ENL (mesajul „pachet negăsit”) poate lipsi: aplicația cade pe engleză.
// Un pachet are ui (același număr de șiruri ca ENL), tpl (ca TPL) și names (ca NH); substituenții {0},{1},… și etichetele <b> trebuie păstrate.
const fs=require("fs"),path=require("path"),root=path.resolve(__dirname,".."),rd=f=>fs.readFileSync(path.join(root,f),"utf8");
const XL=["uk","rmy","tr","crh","ru","sr","sk","bg","hr","el","yi","cs","pl","hy","rue","sq","mk","eo","la"];
const ord=JSON.parse(rd("src/ordine.json")),mod=p=>"src/"+ord.find(f=>f.startsWith(p));
const ev=(f,start,name)=>{const s=rd(f),i=s.indexOf(start);return new Function(s.slice(i,s.indexOf("\n",i))+"\n;return "+name)();};
const ENL=ev(mod("03-"),"const ENL=","ENL"),TPL=ev(mod("41-"),"const TPL=","TPL").map(r=>r[0]),NH=ev(mod("07-"),"const NH=","NH");
const tok=s=>(String(s).match(/\{\d?\}|<\/?[a-z]+>/gi)||[]).sort().join(" ");
let bad=0;
for(const l of XL){let p=null;try{new Function("COMANDOR_LANG",rd("lang/"+l+".js"))((c,x)=>{if(c===l)p=x;});}catch(e){}
  const pr=[];
  if(!p)pr.push("nu se încarcă");
  else{
    if(!Array.isArray(p.ui)||(p.ui.length!==ENL.length&&p.ui.length!==ENL.length-1))pr.push("ui: lungime "+(p.ui&&p.ui.length)+" ≠ "+ENL.length);
    else{const g=ENL.slice(0,p.ui.length).filter((e,i)=>!p.ui[i]).length;if(g>5)pr.push("ui: "+g+" goale");ENL.forEach((e,i)=>{if(p.ui[i]&&tok(e)!==tok(p.ui[i]))pr.push("ui["+i+"] marcaje");});}
    if(!Array.isArray(p.tpl)||p.tpl.length!==TPL.length)pr.push("tpl: lungime");else TPL.forEach((e,i)=>{if(p.tpl[i]&&tok(e)!==tok(p.tpl[i]))pr.push("tpl["+i+"] marcaje");});
    if(!Array.isArray(p.names)||p.names.length!==NH.length)pr.push("names: lungime "+(p.names&&p.names.length)+" ≠ "+NH.length);
  }
  if(!fs.existsSync(path.join(root,"README."+l+".md")))pr.push("README lipsește");
  if(!fs.existsSync(path.join(root,"docs/GUIDE."+l+".md")))pr.push("GUIDE lipsește");
  if(pr.length){bad++;console.log(l,"PROBLEME",pr.length,pr.slice(0,3).join(" | "));}}
console.log(bad?"pachete de limbă cu probleme: "+bad:"pachete de limbă: "+XL.length+" complete ("+ENL.length+" șiruri, "+TPL.length+" șabloane, "+NH.length+" specii)");process.exit(bad?1:0);
