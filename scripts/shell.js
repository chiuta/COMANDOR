// Învelișul paginii COMANDOR.html: blocul fff-kit păstrat în vendor/, hash-urile CSP ale scripturilor inline și ștampila de integritate (fff-info).
// Fără dependențe și fără hub la rulare: tot ce făcea din exterior `fff-kit/build.mjs apply|fixcsp|info` se reface aici, deci un build din src/
// dă aceeași pagină care pornește (kitul prezent, hash-urile la zi), iar `build.js --check` pică dacă oricare dintre ele s-a învechit.
// Modelul hash-urilor: scripts/sync-version.py din chiuta/TurboCursa. Folosit de build.js și split.js.
"use strict";
const crypto = require("crypto");

const BLOCK_RE = /\n<!--fff:kit:start[^>]*-->[\s\S]*?<!--fff:kit:end-->/;
const INFO_RE = /\n<!--fff:info:start-->[\s\S]*?<!--fff:info:end-->/;
const HASH_ATTR_RE = /\sdata-fff-hash="[0-9a-f]*"/;
// tipurile care rulează (sau, pentru cel „sandbox”, sunt copiate în iframe-uri care moștenesc CSP-ul) au nevoie de hash
const HASHED_TYPES = new Set(["", "text/javascript", "application/javascript", "module", "text/x-fff-sandbox"]);

const sha256hex = (buf) => crypto.createHash("sha256").update(buf).digest("hex");
// browserul normalizează sfârșiturile de rând din script înainte de hash
const sha256b64 = (s) => crypto.createHash("sha256").update(s.replace(/\r\n?/g, "\n"), "utf8").digest("base64");

/** Scripturile inline care cer hash, în ordinea documentului. */
function inlineScripts(html) {
  const out = [], re = /<script\b([^>]*)>([\s\S]*?)<\/script>/gi;
  let m;
  while ((m = re.exec(html))) {
    if (/\bsrc\s*=/i.test(m[1]) || !m[2].trim()) continue;
    const t = ((m[1].match(/\btype\s*=\s*["']?([^"'\s>]*)/i) || [0, ""])[1] || "").toLowerCase();
    if (HASHED_TYPES.has(t)) out.push({attrs: m[1], body: m[2]});
  }
  return out;
}
const scriptHashes = (html) => [...new Set(inlineScripts(html).map((s) => `'sha256-${sha256b64(s.body)}'`))];

/** Textul paginii cu corpul scripturilor înlocuit prin spații (aceleași poziții): căutările de marcaj nu prind text din interiorul unui script. */
const outsideScripts = (html) => html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, (m) => {
  const i = m.indexOf(">") + 1, j = m.lastIndexOf("</script");
  return m.slice(0, i) + " ".repeat(j - i) + m.slice(j);
});

/** Prima meta CSP din marcaj: {tag, index, q, content, from, to} (from/to = poziția valorii content în pagină). */
function cspMeta(html) {
  const m = outsideScripts(html).match(/<meta[^>]+http-equiv=["']Content-Security-Policy["'][^>]*>/i);
  if (!m) return null;
  const tag = html.slice(m.index, m.index + m[0].length);
  const cm = tag.match(/content=("([^"]*)"|'([^']*)')/i);
  if (!cm) return null;
  return {tag, index: m.index, end: m.index + tag.length, q: cm[1][0], content: cm[2] !== undefined ? cm[2] : cm[3], cm0: cm[0]};
}
const withContent = (html, p, content) => html.slice(0, p.index) + p.tag.replace(p.cm0, () => `content=${p.q}${content}${p.q}`) + html.slice(p.end);

/** Lista de hash-uri din script-src devine exact mulțimea scripturilor inline (ca `fff-kit/build.mjs fixcsp`). Cu 'unsafe-inline' nu se pune niciun
 *  hash (un hash lângă 'unsafe-inline' face browserul să ignore 'unsafe-inline'), iar cele existente se scot. Pagini fără CSP / fără script-src: neatinse. */
function refreshCsp(html) {
  const p = cspMeta(html);
  if (!p) return html;
  const sm = p.content.match(/(^|;\s*)script-src([^;]*)/);
  if (!sm) return html;
  let nd;
  if (/'unsafe-inline'/.test(sm[2])) nd = "script-src" + sm[2].replace(/\s*'sha(?:256|384|512)-[^']+'/g, "");
  else {
    const kept = sm[2].replace(/\s*'sha256-[^']+'/g, "").trim();
    const hashes = scriptHashes(html);
    nd = `script-src${kept ? " " + kept : ""}${hashes.length ? " " + hashes.join(" ") : ""}`;
  }
  const content = p.content.slice(0, sm.index) + sm[1] + nd + p.content.slice(sm.index + sm[0].length);
  return content === p.content ? html : withContent(html, p, content);
}
/** Hash-uri lipsă / în plus față de scripturile inline (pentru mesajele lui --check). */
function cspProblems(html) {
  const p = cspMeta(html);
  if (!p) return ["pagina nu are meta Content-Security-Policy"];
  const sm = p.content.match(/(^|;\s*)script-src([^;]*)/);
  if (!sm) return ["CSP fără script-src"];
  if (/'unsafe-inline'/.test(sm[2])) return [];
  const have = new Set(sm[2].match(/'sha256-[^']+'/g) || []), want = scriptHashes(html);
  const miss = want.filter((h) => !have.has(h)), extra = [...have].filter((h) => !want.includes(h));
  const out = [];
  if (miss.length) out.push(`${miss.length} script(uri) inline fără hash în script-src (pagina nu pornește): ${miss.map((h) => h.slice(1, 22) + "…").join(", ")}`);
  if (extra.length) out.push(`${extra.length} hash(uri) în script-src fără script inline corespunzător (învechite): ${extra.map((h) => h.slice(1, 22) + "…").join(", ")}`);
  return out;
}

/** Blocul kit așa cum îl scrie `fff-kit/build.mjs apply` (de la „\n<!--fff:kit:start” la „<!--fff:kit:end-->”), sau null. */
function extractKit(html) {
  const starts = (html.match(/<!--fff:kit:start/g) || []).length, ends = (html.match(/<!--fff:kit:end-->/g) || []).length;
  if (starts !== 1 || ends !== 1) return null;
  const m = html.match(BLOCK_RE);
  return m ? m[0] : null;
}
/** Pune blocul kit: înlocuiește unul existent, altfel îl inserează imediat după meta CSP (ca politica să cuprindă și scripturile kitului), apoi după meta charset. */
function placeKit(html, block) {
  if (BLOCK_RE.test(html)) return html.replace(BLOCK_RE, () => block);
  const p = cspMeta(html);
  let i = p ? p.end : -1;
  if (i < 0) { const m = outsideScripts(html).match(/<meta\b[^>]*\bcharset\s*=[^>]*>/i); if (m) i = m.index + m[0].length; }
  if (i < 0) throw new Error("nu știu unde să pun blocul kit: lipsesc meta CSP și meta charset");
  return html.slice(0, i) + block + html.slice(i);
}
/** Scoate blocul kit, blocul fff-info și atributul data-fff-hash (pentru split.js: sursele nu țin nimic din ele). */
const stripShell = (html) => html.replace(BLOCK_RE, "").replace(INFO_RE, "").replace(HASH_ATTR_RE, "");

/* ---- fff-info: câmpurile care se pot recalcula fără analiza statică a hubului ---- */
const decodeEntities = (s) => s.replace(/&(#x?[0-9a-f]+|amp|lt|gt|quot|apos|nbsp);/gi, (m, e) => {
  const l = e.toLowerCase();
  if (l === "amp") return "&"; if (l === "lt") return "<"; if (l === "gt") return ">"; if (l === "quot") return '"'; if (l === "apos") return "'"; if (l === "nbsp") return " ";
  const n = l[1] === "x" ? parseInt(l.slice(2), 16) : parseInt(l.slice(1), 10);
  return Number.isFinite(n) ? String.fromCodePoint(n) : m;
});
function metaContent(html, name) {
  const m = html.match(new RegExp(`<meta\\b[^>]*\\bname=["']${name}["'][^>]*>`, "i"));
  if (!m) return "";
  const c = m[0].match(/\bcontent=("([^"]*)"|'([^']*)')/i);
  return c ? (c[2] !== undefined ? c[2] : c[3]) : "";
}
function titleOf(html) {
  const doc = html.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, "").replace(/<!--[\s\S]*?-->/g, "");
  const m = doc.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  return m ? decodeEntities(m[1].replace(/<[^>]+>/g, "")).trim() : "";
}
function cspSummary(html) {
  const p = cspMeta(html);
  if (!p) return {present: false};
  const dirs = {};
  for (const part of p.content.split(";")) { const t = part.trim(); if (!t) continue; const [n, ...s] = t.split(/\s+/); dirs[n.toLowerCase()] = s; }
  const out = {};
  for (const [k, v] of Object.entries(dirs)) {
    const hashes = v.filter((t) => /^'sha(256|384|512)-/.test(t)).length, rest = v.filter((t) => !/^'sha(256|384|512)-/.test(t));
    out[k] = [...rest, ...(hashes ? [`sha256×${hashes}`] : [])].join(" ") || "''";
  }
  const ss = dirs["script-src"] || dirs["default-src"] || [];
  return {present: true, directives: out,
    scriptInline: ss.includes("'unsafe-inline'") ? "unsafe-inline" : ss.includes("'none'") ? "none" : ss.some((t) => t.startsWith("'sha")) ? "hash" : "nerestricționat",
    connect: (dirs["connect-src"] || dirs["default-src"] || ["(nerestricționat)"]).join(" ")};
}
const RESERVED = new Set(["sizeBytes", "sha256", "schema", "disable", "kitDisabled", "versionFiles"]);   // câmpuri pe care fff.config.json nu le suprascrie
/** Obiectul fff-info: pornește de la app.json (ultimul `info` al hubului: egress, permissions, storageKeys, features… din analiza statică a codului)
 *  și reîmprospătează ce se vede din pagină: nume, versiune, dată, descriere, rezumatul CSP, kitul, plus câmpurile din fff.config.json. */
function infoFor(html, base, cfg, kit) {
  const info = JSON.parse(JSON.stringify(base));
  info.schema = info.schema || 1;
  info.name = titleOf(html);
  info.version = metaContent(html, "application-version");
  info.updated = metaContent(html, "last-updated");
  info.description = decodeEntities(metaContent(html, "description"));
  info.csp = cspSummary(html);
  const mods = ((kit || "").match(/<!--fff:kit:start[^>]*\bmodules=([a-z0-9,]+(?:-[a-z0-9,]+)*)/) || [])[1], ver = ((kit || "").match(/<script id="fff-kit">\/\* fff-kit ([0-9.]+) \*\//) || [])[1];
  if (mods && ver) { info.kit = {version: ver, modules: mods.split(",")}; info.features = Object.assign({}, info.features, {modules: mods.split(",")}); }
  for (const [k, v] of Object.entries(cfg || {})) if (!RESERVED.has(k)) info[k] = v;
  return info;
}
const canonicalize = (s) => s.replace(/data-fff-hash="[0-9a-f]*"/g, 'data-fff-hash=""').replace(/"sha256":"[0-9a-f]*"/g, '"sha256":""');
const escJson = (s) => s.replace(/</g, "\\u003c").replace(/\u2028/g, "\\u2028").replace(/\u2029/g, "\\u2029");
/** Pune blocul fff-info după blocul kit și atributul data-fff-hash pe <html>. sizeBytes apare în fișier (cifrele lui): punct fix; SHA-256 se
 *  calculează pe forma canonică (câmpurile de hash goale), exact ca `fff-kit/build.mjs info` și ca verificatorul din dialogul „Transparență”. */
function stamp(html0, info) {
  let html = html0.replace(INFO_RE, "");
  const setHash = (h, v) => h.replace(/<html\b([^>]*)>/i, (m0, a) => /\bdata-fff-hash=/.test(a)
    ? m0.replace(/data-fff-hash="[0-9a-f]*"/, `data-fff-hash="${v}"`) : `<html${a.replace(/\s*\/$/, "")} data-fff-hash="${v}">`);
  if (!/<html\b[^>]*>/i.test(html)) throw new Error("lipsește <html>");
  html = setHash(html, "");
  const place = (h, obj) => {
    const block = `\n<!--fff:info:start-->\n<script type="application/json" id="fff-info">${escJson(JSON.stringify(obj))}</script>\n<!--fff:info:end-->`;
    const m = h.match(/<!--fff:kit:end-->/);
    let i;
    if (m) i = m.index + m[0].length;
    else { const p = cspMeta(h); i = p ? p.end : h.indexOf("<head>") + 6; }
    return h.slice(0, i) + block + h.slice(i);
  };
  let size = 0, canon = "";
  for (let it = 0; it < 10; it++) {
    info.sizeBytes = size; info.sha256 = "";
    canon = place(html, info);
    const calc = Buffer.byteLength(canon, "utf8") + 128;   // două câmpuri de 64 hex (atribut + JSON) se adaugă la forma canonică
    if (calc === size) break;
    size = calc; canon = "";
  }
  if (!canon) throw new Error("sizeBytes nu converge");
  const hash = sha256hex(Buffer.from(canonicalize(canon), "utf8"));
  info.sha256 = hash;
  const out = place(setHash(html, hash), info);
  if (Buffer.byteLength(out, "utf8") !== info.sizeBytes || sha256hex(Buffer.from(canonicalize(out), "utf8")) !== hash) throw new Error("ștampila de integritate nu este consecventă");
  return {html: out, info};
}
/** Verifică ștampila unei pagini existente: întoarce lista problemelor (goală = ok). */
function stampProblems(html) {
  const out = [], im = html.match(/<script type="application\/json" id="fff-info">([\s\S]*?)<\/script>/);
  if (!im) return ["lipsește blocul fff-info"];
  let info;
  try { info = JSON.parse(im[1]); } catch (e) { return ["fff-info nu este JSON valid"]; }
  const declared = (html.match(/<html\b[^>]*\bdata-fff-hash="([0-9a-f]*)"/i) || [])[1] || "", calc = sha256hex(Buffer.from(canonicalize(html), "utf8"));
  if (declared !== calc) out.push(`SHA-256 din data-fff-hash învechit (declarat ${declared.slice(0, 12) || "∅"}…, calculat ${calc.slice(0, 12)}…)`);
  if (info.sha256 !== calc) out.push(`SHA-256 din fff-info învechit (declarat ${String(info.sha256).slice(0, 12)}…, calculat ${calc.slice(0, 12)}…)`);
  if (info.sizeBytes !== Buffer.byteLength(html, "utf8")) out.push(`sizeBytes din fff-info (${info.sizeBytes}) ≠ dimensiunea fișierului (${Buffer.byteLength(html, "utf8")})`);
  return out;
}

module.exports = {BLOCK_RE, INFO_RE, inlineScripts, scriptHashes, refreshCsp, cspProblems, extractKit, placeKit, stripShell, infoFor, stamp, stampProblems, cspMeta, sha256hex};
