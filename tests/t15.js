const {chromium}=require("playwright");
(async()=>{const b=await chromium.launch();const p=await b.newPage({locale:"ro-RO",viewport:{width:900,height:1000}});const errs=[];p.on("pageerror",e=>errs.push(e.message));p.on("dialog",d=>d.accept());
await p.goto("file://"+require("path").resolve(__dirname,"../COMANDOR.html"));await p.evaluate(()=>{if(typeof prSkip==="function")prSkip();});
await p.fill("#spn","Alexio");await p.fill("#spc","14");await p.selectOption("#spd","2");await p.click("#s-ev >> text=Pornește >> nth=0");
console.log(await p.evaluate(()=>JSON.stringify({tab:S.tab,players:S.players.length,ai:S.players.filter(q=>isAI(q.n)).length,tables:S.tables.map(t=>t.pl.length),my:S.my,species:S.players.every(q=>q.nh),sp:S.sp.diff})));
console.log(await p.evaluate(()=>{const out=[];for(let d=0;d<4;d++){let obj=0,al=0,dm=0,N=40;for(let r=0;r<N;r++){S.sp.diff=d;S.alert=0;S.dmg=0;S.tables.forEach(tb=>{tb.obj=[false,false,false];tb.ai=[false,false,false];tb.al=0;tb.dg=0;tb.coh={};tb.epi="";});
   for(let a=0;a<3;a++){S.act=a;aiAct();}obj+=objDone();al+=S.alert;dm+=S.dmg/hpMax();}out.push(DIFF[d][1]+": obj "+(obj/N).toFixed(1)+"/"+(S.tables.length-1)*3+", alerts "+(al/N).toFixed(1)+", boss dmg "+Math.round(100*dm/N)+"%");}
 aiAct();const g=/already|deja/.test(S.sp.log[0]);S.act=0;S.sp.diff=2;return out.join(" | ")+" || repeat guarded: "+g+", mine untouched: "+(S.tables[S.my-1].ai||[]).every(q=>!q)}));
console.log(await p.evaluate(()=>{const out=[];for(let d=0;d<4;d++){let w=0,l=0;for(let n=0;n<1500;n++){DU={opp:"x",d,wp:0,wa:0,n:1,match:null,over:false,msg:""};duDeal();
   while(DU.hp.length&&DU.ha.length){const a=duAI(),k=Math.floor(Math.random()*DU.hp.length),cp=DU.hp.splice(k,1)[0],ca=DU.ha.splice(a,1)[0],r=cWin(cp,ca);DU.seen.push(cp,ca);DU.pot.push(cp,ca);if(r>0){DU.cp+=DU.pot.length;DU.pot=[];}else if(r<0){DU.ca+=DU.pot.length;DU.pot=[];}duDraw();}
   if(DU.ca>DU.cp)w++;else if(DU.ca<DU.cp)l++;}out.push(DIFF[d][1]+" AI wins "+Math.round(w/15)+"% loses "+Math.round(l/15)+"%");}DU=null;
 const chk=[cWin([0,1],[1,6]),cWin([1,1],[2,6]),cWin([3,1],[0,6]),cWin([0,6],[2,1]),cWin([0,3],[0,3]),cWin([1,6],[0,1])].join();return out.join(" | ")+" || rules "+chk}));
await p.evaluate(()=>{go("tu");tourAI();pair()});
console.log(await p.evaluate(()=>JSON.stringify(S.tour.rounds[0].map(m=>[isAI(m.a)?"ai":"me",m.b==null?"-":isAI(m.b)?"ai":"me",m.r||"?"]))));
await p.click("#s-tu >> text=Joacă >> nth=0");
for(let n=0;n<40;n++){const c=p.locator("#duel .dcard:not([disabled])").first();if(!(await c.count()))break;await c.click();}
console.log(await p.evaluate(()=>JSON.stringify({over:DU&&DU.over,score:DU&&[DU.wp,DU.wa],msg:DU&&DU.msg,recorded:S.tour.rounds[0].find(m=>m.a===S.sp.me||m.b===S.sp.me).r,meIs:S.tour.rounds[0].find(m=>m.a===S.sp.me||m.b===S.sp.me).a===S.sp.me?"a":"b"})));
await p.evaluate(()=>{DU=null;duNew();duPlay(0)});await p.locator("#duel").screenshot({path:"/tmp/d2.png"});
await p.evaluate(()=>go("me"));await p.screenshot({path:"/tmp/d3.png"});
await p.reload();console.log(await p.evaluate(()=>{for(const l of Object.keys(LANGS)){S.lang=l;for(const k of TABS)go(k);}S.lang="ro";return "reload ok sp "+S.sp.on+" hpmul "+spK()}));
console.log("errors:",JSON.stringify(errs));await b.close();})();
