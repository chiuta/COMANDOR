// Împarte COMANDOR.html în module (src/) după marcajele de secțiune. Se rulează o singură dată sau după o editare directă a fișierului.
// Blocul fff-kit, blocul fff-info și atributul data-fff-hash nu intră în surse: kitul rămâne în vendor/fff-kit.html (aici se actualizează din pagină),
// iar build-ul le pune la loc și recalculează hash-urile CSP (scripts/shell.js).
const fs=require("fs"),path=require("path"),shell=require("./shell.js"),root=path.resolve(__dirname,"..");
const full=fs.readFileSync(path.join(root,"COMANDOR.html"),"utf8"),kit=shell.extractKit(full);
if(kit){const v=path.join(root,"vendor","fff-kit.html"),t=kit.slice(1)+"\n";fs.mkdirSync(path.dirname(v),{recursive:true});if(!fs.existsSync(v)||fs.readFileSync(v,"utf8")!==t){fs.writeFileSync(v,t);console.log("vendor/fff-kit.html actualizat din COMANDOR.html");}}
const h=shell.stripShell(full),a=h.indexOf("<script>")+8,b=h.lastIndexOf("</script>"),js=h.slice(a,b);
const re=/\/\* -{5,} ?(.*?) ?-{5,} \*\//g,cuts=[];let m;while((m=re.exec(js)))cuts.push([m.index,m[1]]);
const slug=s=>s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,40)||"sectiune";
const src=path.join(root,"src");fs.rmSync(src,{recursive:true,force:true});fs.mkdirSync(src);
fs.writeFileSync(path.join(src,"00-cap.html"),h.slice(0,a));fs.writeFileSync(path.join(src,"99-coada.html"),h.slice(b));
const order=["00-cap.html"];if(cuts.length&&cuts[0][0]>0){fs.writeFileSync(path.join(src,"01-inceput.js"),js.slice(0,cuts[0][0]));order.push("01-inceput.js");}
cuts.forEach((c,i)=>{const name=String(i+2).padStart(2,"0")+"-"+slug(c[1])+".js";fs.writeFileSync(path.join(src,name),js.slice(c[0],i+1<cuts.length?cuts[i+1][0]:js.length));order.push(name);});
order.push("99-coada.html");fs.writeFileSync(path.join(src,"ordine.json"),JSON.stringify(order,null,1)+"\n");console.log("module:",order.length);
