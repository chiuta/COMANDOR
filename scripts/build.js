// Lipește modulele din src/ în ordinea din src/ordine.json. „node scripts/build.js” scrie COMANDOR.html; cu „--check” doar compară.
const fs=require("fs"),path=require("path"),root=path.resolve(__dirname,".."),src=path.join(root,"src");
const out=JSON.parse(fs.readFileSync(path.join(src,"ordine.json"),"utf8")).map(f=>fs.readFileSync(path.join(src,f),"utf8")).join(""),file=path.join(root,"COMANDOR.html");
if(process.argv.includes("--check")){const same=fs.existsSync(file)&&fs.readFileSync(file,"utf8")===out;console.log(same?"COMANDOR.html corespunde modulelor din src/":"COMANDOR.html DIFERĂ de modulele din src/");process.exit(same?0:1);}
fs.writeFileSync(file,out);console.log("COMANDOR.html scris:",out.length,"caractere");
