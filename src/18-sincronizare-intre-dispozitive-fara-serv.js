/* ---------- sincronizare între dispozitive (fără server: coduri text copiate între telefoane) ---------- */
function clean(){const num=(v,a,b)=>Math.max(a,Math.min(b,Math.round(+v)||0)),str=v=>String(v==null?"":v).slice(0,40),arr=v=>Array.isArray(v)?v.filter(q=>q&&typeof q==="object"):[];
  S.tier=num(S.tier,0,2);S.act=num(S.act,0,2);S.alert=num(S.alert,0,10);S.dmg=Math.max(0,+S.dmg||0);S.pts=S.pts===20?20:10;S.lang=LANGS[S.lang]?S.lang:"ro";S.crystal=!!S.crystal;S.mapSeed=num(S.mapSeed,0,1e9);
  const okB=b=>b&&Array.isArray(b.tr)&&b.tr.every(k=>TR[k])&&Array.isArray(b.eth)&&b.eth.length===4&&b.eth.every(v=>[-2,-1,0,1,2].includes(v))&&ORI[b.or]&&ASC[b.asc];
  S.players=arr(S.players).map(p=>{const q={n:str(p.n),c:str(p.c),nh:nhBy(p.nh)?p.nh:"",path:p.path==="u"?"u":"t",free:!!p.free};if(Array.isArray(p.gc)&&p.gc.length===2&&p.gc.every(Number.isFinite))q.gc=[Math.max(-2,Math.min(2,p.gc[0])),Math.max(-2,Math.min(2,p.gc[1]))];if(okB(p.b))q.b={tr:p.b.tr.slice(),eth:p.b.eth.slice(),or:p.b.or,asc:p.b.asc};return q;});
  S.dms=arr(S.dms).map(d=>({n:str(d.n),y:num(d.y,0,99)}));
  S.tables=arr(S.tables).map(tb=>{const coh={};[0,1,2].forEach(a=>{const c=tb.coh&&tb.coh[a];if(Array.isArray(c))coh[a]=c.filter(e=>e&&nhBy(e.id)).map(e=>Object.assign({id:e.id,st:e.st==="f"||e.st==="k"?e.st:""},e.v==="d"||e.v==="n"||e.v==="k"?{v:e.v}:{}));});
    return{dm:tb.dm&&typeof tb.dm==="object"?{n:str(tb.dm.n),y:num(tb.dm.y,0,99)}:null,pl:arr(tb.pl).map(p=>({n:str(p.n),c:str(p.c)})),obj:[0,1,2].map(j=>!!(tb.obj&&tb.obj[j])),
     ini:arr(tb.ini).map(e=>({n:str(e.n),v:num(e.v,0,99)})),epi:EPI[tb.epi]?tb.epi:"",al:num(tb.al,0,10),dg:Math.max(0,+tb.dg||0),chf:num(tb.chf,0,9),vb:!!tb.vb,ll:!!tb.ll,ai:[0,1,2].map(a=>!!(tb.ai&&tb.ai[a])),coh};});
  const tp=[...new Set((S.tour&&Array.isArray(S.tour.p)?S.tour.p:[]).map(str))];
  S.tour={p:tp,rounds:(S.tour&&Array.isArray(S.tour.rounds)?S.tour.rounds:[]).filter(Array.isArray).map(r=>r.filter(m=>m&&tp.includes(m.a)&&(m.b==null||tp.includes(m.b))).map(m=>m.b==null?{a:m.a,b:null}:{a:m.a,b:m.b,r:["a","b","d"].includes(m.r)?m.r:""}))};
  S.tokens=arr(S.tokens).map(k=>{const q={n:str(k.n),k:["hero","foe","boss"].includes(k.k)?k.k:"foe",x:num(k.x,0,GW-1),y:num(k.y,0,GH-1)};if(nhBy(k.nh))q.nh=k.nh;return q;});
  S.my=num(S.my,0,S.tables.length);S.mseed=num(S.mseed,1,1e9)||1;S.snd=!!S.snd;S.fog=!!S.fog;S.bfog=S.bfog!==false;S.hexmap=!!S.hexmap;S.board=BDT[S.board]?S.board:"auto";{const c=S.cust&&typeof S.cust==="object"?S.cust:{},row=(q,n,len)=>Array.from({length:n},(_,k)=>String((Array.isArray(q)?q[k]:"")||"").slice(0,len));S.cust={a:[0,1,2].map(k=>row((c.a||[])[k],3,400)),m:[0,1,2,3,4,5].map(k=>row((c.m||[])[k],4,160))};}S.sp=S.sp&&typeof S.sp==="object"?{on:!!S.sp.on,diff:num(S.sp.diff,0,3),me:str(S.sp.me),log:(Array.isArray(S.sp.log)?S.sp.log:[]).slice(0,12).map(q=>String(q).slice(0,200))}:{on:false,diff:1,me:"",log:[]};S.labT=S.labT==null?null:num(S.labT,0,Math.max(0,S.tables.length-1));
  {const lb={};Object.keys(S.lab&&typeof S.lab==="object"?S.lab:{}).forEach(k=>{const v=S.lab[k];if(!v||typeof v!=="object")return;
    if(/^\d{1,2}-[0-2]$/.test(k))lb[k]={v:num(v.v,0,999),dep:num(v.dep==null?1:v.dep,0,DMAX),site:num(v.site,0,5),out:v.out?1:0,wx:v.wx==null?undefined:num(v.wx,0,WW-1),wy:v.wy==null?undefined:num(v.wy,0,WH-1),ws:/^[01]+$/.test(v.ws)&&String(v.ws).length===WW*WH?v.ws:undefined};
    else if(/^\d{1,2}-[0-2]-[1-9]\d{0,3}$/.test(k))lb[k]={x:num(v.x,0,LW-1),y:num(v.y,0,LH-1),d:num(v.d,0,3),seen:/^[01]*$/.test(v.seen)&&String(v.seen).length===LW*LH?v.seen:"",
      m:(Array.isArray(v.m)?v.m:[]).slice(0,12).filter(Array.isArray).map(q=>[num(q[0],0,LW-1),num(q[1],0,LH-1),num(q[2],0,9999),q[3]?1:0]),o:/^[01]{0,6}$/.test(v.o)?v.o:"",
      dr:/^[01]{0,4}$/.test(v.dr)?v.dr:"",ky:/^[01]{0,4}$/.test(v.ky)?v.ky:"",sc:/^[01]{0,4}$/.test(v.sc)?v.sc:"",bl:/^[01]{0,4}$/.test(v.bl)?v.bl:"",it:/^[01]{0,6}$/.test(v.it)?v.it:"",rx:v.rx==null?undefined:num(v.rx,0,999),cd:num(v.cd,0,200),fz:num(v.fz,0,50),lit:v.lit?1:0};});S.lab=lb;
   const ex={};Object.keys(S.ex&&typeof S.ex==="object"?S.ex:{}).forEach(k=>{const v=S.ex[k];if(!/^\d{1,2}$/.test(k)||!v||typeof v!=="object"||!ROLES[v.cls])return;const sp=q=>(Array.isArray(q)?q:[]).map(Number).filter(n=>Number.isInteger(n)&&n>=0&&n<SPL.length).slice(0,24);
    ex[k]={...exX(v,num),h:str(v.h),cls:v.cls,lvl:num(v.lvl,1,99),xp:num(v.xp,0,1e7),hp:num(v.hp,1,9999),mhp:num(v.mhp,1,9999),sp:num(v.sp,0,999),msp:num(v.msp,0,999),au:num(v.au,0,1e8),bank:num(v.bank,0,1e8),w:num(v.w,0,5),ar:num(v.ar,0,5),pot:num(v.pot,0,99),sul:sp(v.sul),kn:[...new Set(sp(v.kn))],F:num(v.F,3,20),M:num(v.M,3,20),N:num(v.N,3,20),st:num(v.st,0,1e7),bw:num(v.bw,0,1e6),am:num(v.am,0,999),wg:num(v.wg,0,99),art:[0,1,2].map(q=>num((v.art||[])[q],0,99)),
     army:(Array.isArray(v.army)?v.army:[]).filter(q=>Array.isArray(q)&&nhBy(q[0])).slice(0,ARMY).map(q=>[q[0],num(q[1],1,99999),num(q[2],0,2)]),fr:(Array.isArray(v.fr)?v.fr:[]).filter(q=>nhBy(q)&&q!=="om").slice(0,12),
     buy:Object.fromEntries(Object.entries(v.buy&&typeof v.buy==="object"?v.buy:{}).filter(q=>nhBy(q[0])).slice(0,40).map(q=>[q[0],num(q[1],0,999)]))};});S.ex=ex;}if(!TABS.includes(S.tab))S.tab="ev";S.fs=num(S.fs,12,26)||16;S.hc=!!S.hc;}
const enc=o=>"CMD1:"+btoa(unescape(encodeURIComponent(JSON.stringify(o))));
function dec(s){s=String(s).replace(/\s+/g,"");if(!s.startsWith("CMD1:"))throw new Error("format");return JSON.parse(decodeURIComponent(escape(atob(s.slice(5)))));}
const tbRep=tb=>({obj:tb.obj,epi:tb.epi||"",al:tb.al||0,dg:tb.dg||0,chf:tb.chf||0,coh:tb.coh||{}});
let smsg="";
function syncOut(k){let o;
  if(k==="full")o={k,S:Object.assign({},S,{tab:"ev",my:0})};
  else if(k==="tab"){if(!(S.my>0)){smsg=L(["Alege întâi masa acestui dispozitiv.","First choose this device's table."]);return rMe();}o=Object.assign({k,i:S.my-1,cr:!!S.crystal,mk:(S.marks||[]).filter(m=>m.t===S.my-1),nt:(S.notes||[]).filter(n=>n.t===S.my-1)},tbRep(S.tables[S.my-1]));}
  else o={k:"glob",alert:S.alert,dmg:S.dmg,act:S.act,cr:!!S.crystal,tables:S.tables.map(tbRep)};
  const s=enc(o);smsg=L(["Cod generat","Code generated"])+" ("+s.length+" "+L(["caractere","characters"])+"). "+L(["Copiază-l și trimite-l pe celălalt dispozitiv.","Copy it and send it to the other device."]);
  rMe();$("sx").value=s;$("sx").select();{const qc=$("qrc");if(qc){const ok=qrDraw(qc,s);qc.style.display=ok?"block":"none";if(!ok)smsg+=" "+L(["Codul e prea lung pentru un cod QR; trimite-l ca text.","The code is too long for a QR code; send it as text."]);}}try{navigator.clipboard&&navigator.clipboard.writeText(s).catch(()=>{});}catch(e){}}
function syncIn(){let o;try{o=dec($("sx").value);}catch(e){smsg=L(["Cod invalid.","Invalid code."]);return rMe();}
  const bad=()=>{smsg=L(["Codul nu se potrivește cu acest eveniment (alt număr de mese). Importă întâi evenimentul complet.","The code does not match this event (different table count). Import the full event first."]);rMe();};
  if(o.k==="full"&&o.S&&typeof o.S==="object"){if(!confirm(L(["Înlocuiești tot evenimentul de pe acest dispozitiv?","Replace the whole event on this device?"])))return;
    const keep={lang:S.lang,fs:S.fs,hc:S.hc};S=Object.assign(S,o.S,keep,{my:0,tab:"me"});clean();custApply();smsg=L(["Eveniment importat. Alege acum masa acestui dispozitiv.","Event imported. Now choose this device's table."]);}
  else if(o.k==="tab"){const tb=S.tables[o.i];if(!tb)return bad();const al=Math.max(0,Math.min(10,+o.al||0)),dg=Math.max(0,+o.dg||0);
    S.alert=S.alert+al-(tb.al||0);S.dmg=S.dmg+dg-(tb.dg||0);Object.assign(tb,{obj:o.obj,epi:o.epi,al,dg,chf:o.chf,coh:o.coh});marksIn(o.i,o.mk);notesIn(o.i,o.nt);S.crystal=S.crystal||!!o.cr;clean();S.dmg=Math.min(hpMax(),S.dmg);
    smsg=L(["Raport primit de la masa","Report received from table"])+" "+(o.i+1)+".";}
  else if(o.k==="glob"&&Array.isArray(o.tables)){if(o.tables.length!==S.tables.length)return bad();const my=S.my-1;let da=0,dd=0;
    if(my>=0){da=(S.tables[my].al||0)-(+(o.tables[my]||{}).al||0);dd=(S.tables[my].dg||0)-(+(o.tables[my]||{}).dg||0);}
    o.tables.forEach((r,j)=>{r=r||{};if(j!==my)Object.assign(S.tables[j],{obj:r.obj,epi:r.epi,al:r.al,dg:r.dg,chf:r.chf,coh:r.coh});});
    S.alert=(+o.alert||0)+da;S.dmg=(+o.dmg||0)+dd;S.act=o.act;S.crystal=S.crystal||!!o.cr;clean();S.dmg=Math.min(hpMax(),S.dmg);
    smsg=L(["Stare comună actualizată; datele mesei tale au rămas ale tale.","Shared state updated; your own table's data stayed yours."]);}
  else smsg=L(["Cod invalid.","Invalid code."]);
  save();render();}
function syncHtml(){return`<details class="card" ${smsg?"open":""}><summary><b>${L(["Sincronizare între dispozitive","Sync between devices"])}</b> <span class="mut">· ${L(["acest dispozitiv","this device"])}: ${S.my>0?t("table")+" "+S.my:t("lead")}</span></summary>
  <p class="mut">${L(["Fără server: dispozitivele schimbă coduri text (mesagerie, e-mail, AirDrop). 1) Masa de comandă copiază „Evenimentul complet” și fiecare DM îl importă o singură dată. 2) Fiecare DM își alege masa și, după fiecare act, trimite „Raportul mesei”. 3) Masa de comandă importă rapoartele și trimite înapoi „Starea comună”. Importul repetat al aceluiași cod nu dublează nimic.","No server: devices exchange text codes (messaging, e-mail, AirDrop). 1) The command table copies the “Full event” and each DM imports it once. 2) Each DM picks their table and, after every act, sends the “Table report”. 3) The command table imports the reports and sends back the “Shared state”. Importing the same code twice doubles nothing."])}</p>
  <div class="row"><label>${L(["Acest dispozitiv","This device"])} <select ${HND.ch("S.my=+this.value;save();rMe()")}><option value="0">${t("lead")}</option>${S.tables.map((x,i)=>`<option value="${i+1}" ${S.my===i+1?"selected":""}>${t("table")} ${i+1}</option>`).join("")}</select></label>
  <button class="sm" ${HND.c("syncOut('full')")}>${L(["Evenimentul complet","Full event"])}</button><button class="sm" ${HND.c("syncOut('tab')")}>${L(["Raportul mesei","Table report"])}</button><button class="sm" ${HND.c("syncOut('glob')")}>${L(["Starea comună","Shared state"])}</button></div>
  <textarea id="sx" rows="3" style="width:100%;font:.8rem monospace;background:var(--pan2);color:var(--ink);border:1px solid var(--line);border-radius:6px" placeholder="CMD1:…" aria-label="cod"></textarea>
  <canvas id="qrc" style="display:none;max-width:100%;margin:.4rem 0;border-radius:6px"></canvas><div id="qrbox"></div>
  <div class="row"><button class="pri" ${HND.c("syncIn()")}>${L(["Importă codul lipit","Import the pasted code"])}</button><button ${HND.c("qrScan()")}>📷 ${L(["Scanează codul QR","Scan the QR code"])}</button><span class="warn">${esc(smsg)}</span></div></details>`;}
function alT(i){const tb=S.tables[i];if(S.alert<10){tb.al=(tb.al||0)+1;}al(1);}

