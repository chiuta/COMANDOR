// Lipește modulele din src/ în ordinea din src/ordine.json și pune învelișul paginii (scripts/shell.js): blocul fff-kit din vendor/fff-kit.html,
// hash-urile SHA-256 ale scripturilor inline în meta CSP și ștampila fff-info (SHA-256, dimensiune) din app.json + fff.config.json. Fără hub la rulare.
//   node scripts/build.js                    scrie COMANDOR.html și app.json
//   node scripts/build.js --check            nu scrie nimic; iese cu 1 dacă ceva diferă (modulele, kitul, hash-urile CSP, ștampila) și spune ce
//   node scripts/build.js --adopt-kit [fișier]   după `fff-kit/build.mjs apply` (kit nou): copiază blocul kit din COMANDOR.html (sau din fișierul dat) în vendor/fff-kit.html
const fs = require("fs"), path = require("path"), shell = require("./shell.js");
const root = path.resolve(__dirname, ".."), src = path.join(root, "src");
const file = path.join(root, "COMANDOR.html"), appJson = path.join(root, "app.json"), cfgFile = path.join(root, "fff.config.json"), vendor = path.join(root, "vendor", "fff-kit.html");
const read = (p) => fs.readFileSync(p, "utf8");
const fail = (msg) => { console.error("build: " + msg); process.exit(2); };
const args = process.argv.slice(2);

const loadKit = () => {
  if (!fs.existsSync(vendor)) fail("lipsește vendor/fff-kit.html (blocul fff-kit). Pune-l din pagina curentă: node scripts/build.js --adopt-kit");
  return "\n" + read(vendor).replace(/^\s+/, "").replace(/\s+$/, "");
};
/** Pagina și app.json așa cum ar trebui să arate, din surse (nu scrie nimic). */
function assemble() {
  const raw = JSON.parse(read(path.join(src, "ordine.json"))).map((f) => read(path.join(src, f))).join("");
  const kit = loadKit();
  const html = shell.refreshCsp(shell.placeKit(raw, kit));
  if (!fs.existsSync(appJson)) fail("lipsește app.json (ultimul `fff-kit info` al hubului: analiza statică a codului; build-ul reîmprospătează doar ce se vede din pagină)");
  const cfg = fs.existsSync(cfgFile) ? JSON.parse(read(cfgFile)) : {};
  const {html: out, info} = shell.stamp(html, shell.infoFor(html, JSON.parse(read(appJson)), cfg, kit));
  return {html: out, app: JSON.stringify(info, null, 2) + "\n", info};
}

if (args.includes("--adopt-kit")) {
  const i = args.indexOf("--adopt-kit"), from = args[i + 1] && !args[i + 1].startsWith("--") ? path.resolve(args[i + 1]) : file;
  const block = shell.extractKit(read(from));
  if (!block) fail(`${path.relative(root, from)} nu are exact un bloc <!--fff:kit:start…--> … <!--fff:kit:end-->`);
  const text = block.slice(1) + "\n", old = fs.existsSync(vendor) ? read(vendor) : null;
  fs.mkdirSync(path.dirname(vendor), {recursive: true});
  if (old !== text) fs.writeFileSync(vendor, text);
  console.log(`vendor/fff-kit.html ${old === text ? "neschimbat" : old === null ? "creat" : "actualizat"} (${text.length} caractere). Urmează: node scripts/build.js`);
} else if (args.includes("--check")) {
  const want = assemble(), disk = fs.existsSync(file) ? read(file) : null, diskApp = fs.existsSync(appJson) ? read(appJson) : null;
  if (disk === want.html && diskApp === want.app) { console.log("COMANDOR.html corespunde modulelor din src/ (kit, hash-uri CSP și ștampila fff-info la zi)"); process.exit(0); }
  console.log("COMANDOR.html DIFERĂ de modulele din src/");
  if (disk === null) console.log("  - COMANDOR.html lipsește");
  else {
    const kit = shell.extractKit(disk);
    if (!kit) console.log("  - blocul fff-kit lipsește din COMANDOR.html (pagina nu are kitul)");
    else if (kit !== loadKit()) console.log("  - blocul fff-kit din COMANDOR.html diferă de vendor/fff-kit.html: rulează build-ul (fișierul din vendor/ câștigă); dacă pagina are kitul mai nou (după `fff-kit apply`), rulează întâi npm run adopt-kit");
    for (const m of shell.cspProblems(disk)) console.log("  - CSP: " + m);
    for (const m of shell.stampProblems(disk)) console.log("  - fff-info: " + m);
    if (disk !== want.html && !shell.cspProblems(disk).length && !shell.stampProblems(disk).length && kit === loadKit()) console.log("  - conținutul diferă de modulele din src/ (modul editat fără build)");
  }
  if (diskApp !== want.app) console.log("  - app.json nu corespunde paginii");
  console.log("  Repară: npm run build");
  process.exit(1);
} else {
  const want = assemble(), disk = fs.existsSync(file) ? read(file) : null, diskApp = fs.existsSync(appJson) ? read(appJson) : null;
  if (disk !== want.html) fs.writeFileSync(file, want.html);
  if (diskApp !== want.app) fs.writeFileSync(appJson, want.app);
  const n = ((((want.info.csp || {}).directives || {})["script-src"] || "").match(/sha256×(\d+)/) || [0, 0])[1];
  console.log(`COMANDOR.html ${disk === want.html ? "neschimbat" : "scris"}: ${want.html.length} caractere · kit ${want.info.kit.version} (vendor/fff-kit.html) · ${n} hash-uri CSP · sha256 ${want.info.sha256.slice(0, 12)}…`);
}
