/* ---------- drepturile speciilor după epilog ---------- */
const ST={v:["Vecin: are glas, poate spune „stop”","Neighbour: has a voice, can say “stop”"],o:["Oaspete: liber, dar fără glas în oraș","Guest: free, but with no voice in the city"],u:["Unealtă: lesa a schimbat doar mâna","Tool: the leash only changed hands"],c:["Căzut în luptă","Fallen in battle"],n:["Nehotărât","Undecided"]};
function epiMaj(){const c={d:0,n:0,k:0};S.tables.forEach(x=>{if(c[x.epi]!=null)c[x.epi]++;});const o=Object.keys(c).sort((a,b)=>c[b]-c[a]);return c[o[0]]>0&&c[o[0]]>c[o[1]]?o[0]:"";}
function rights(){const m=epiMaj(),rows=[];
  S.players.forEach(p=>{const x=nhBy(p.nh);if(x)rows.push([x,L(["erou","hero"])+" · "+esc(p.n)+" · "+(p.path==="u"?"uplift":"trans-X"),m?"v":"n"]);});
  S.tables.forEach((tb,i)=>Object.keys(tb.coh||{}).forEach(a=>tb.coh[a].forEach(c=>{const x=nhBy(c.id);if(!x)return;
    rows.push([x,L(["soldat urcat","uplifted soldier"])+" · "+t("table")+" "+(i+1)+" · "+t("act")+" "+(+a+1),c.st==="k"?"c":!m?"n":c.st==="f"?(m==="k"?"o":"v"):(m==="k"?"u":"v")]);})));
  return{m,rows};}
function rightsHtml(){const r=rights();if(!r.rows.length)return"";
  const why={d:["Cristal distrus: nimeni nu mai inițiază un uplift; toți cei rămași în viață sunt liberi.","Crystal destroyed: no one initiates an uplift again; all survivors are free."],n:["Cristal dat celor urcați: ei inițiază, ei beneficiază, ei pot spune „stop”.","Crystal given to the uplifted: they initiate, they benefit, they can say “stop”."],k:["Cristal păstrat de Thalmara: orașul inițiază și beneficiază; cei încă legați rămân unelte, cei eliberați sunt doar oaspeți.","Crystal kept by Thalmara: the city initiates and benefits; those still leashed remain tools, the freed are only guests."],"":["Mesele nu au încă o majoritate la epilog.","The tables have no epilogue majority yet."]}[r.m];
  return`<h3>${L(["Registrul drepturilor","The register of rights"])}</h3><p>${L(why)}</p><table>${r.rows.map(q=>`<tr><td>${q[0][1]} ${esc(nm(q[0]))}</td><td class="mut">${q[1]}</td><td>${L(ST[q[2]])}</td></tr>`).join("")}</table>`;}
