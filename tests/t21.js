const {chromium}=require("playwright");
(async()=>{const b=await chromium.launch();const p=await b.newPage({locale:"ro-RO",viewport:{width:900,height:1000}});const errs=[];p.on("pageerror",e=>errs.push(e.message));p.on("console",m=>{if(m.type()==="error")errs.push(m.text())});p.on("dialog",d=>d.accept());
await p.goto("file://"+require("path").resolve(__dirname,"../COMANDOR.html"));await p.evaluate(()=>{if(typeof prSkip==="function")prSkip();});
await p.evaluate(()=>{for(let i=1;i<=9;i++)S.players.push({n:"J"+i,c:"",nh:"",path:"t"});S.dms=[{n:"A",y:5},{n:"B",y:1}];rEv();assign();rndAll();go("lb")});
await p.selectOption("#xc","runar");await p.click("#s-lb >> text=Pornește >> nth=-1");
console.log(await p.evaluate(()=>Object.keys(BDT).filter(k=>k!=="hex").map(k=>{const bd=bdMake(k),nb={};bd.cells.forEach(c=>nb[c.nb.length]=(nb[c.nb.length]||0)+1);const conn=bd.D[0].every(d=>d<99),sym=bd.cells.every((c,i)=>c.nb.every(j=>bd.cells[j].nb.includes(i))),dup=bd.cells.some(c=>new Set(c.nb).size!==c.nb.length);
  let tbad=0;for(let s=1;s<60;s++){const tr=bdTer(bd,s*7717),seen=new Set([bd.ord[0]]),q=[bd.ord[0]];for(let h=0;h<q.length;h++)for(const j of bd.cells[q[h]].nb)if(tr[j]!==4&&!seen.has(j)){seen.add(j);q.push(j);}if(tr.some((t,i)=>t!==4&&!seen.has(i)))tbad++;}
  return k+": "+bd.cells.length+" cells, neighbours "+JSON.stringify(nb)+(conn?"":" DISCONNECTED")+(sym?"":" ASYM")+(dup?" DUP":"")+" terBad "+tbad}).join("\n")));
const res=await p.evaluate(()=>{const E=S.ex[0],out=[];const _r=rLb,_d=batDraw;rLb=function(){};batDraw=function(){};batSave=function(){};sfx=function(){};labDraw=function(){};
 for(const k of Object.keys(BDT)){S.board=k;let w=0,l=0,stuck=0,rounds=0;for(let rep=0;rep<12;rep++){E.army=recList(0,E).slice(0,5).map(id=>[id,Math.max(1,Math.round((60+rep*30)/cStat(nhBy(id)).hp)),0]);E.hp=E.mhp;const dep=2+rep%7;S.lab["0-0"]={v:rep,dep};delete S.lab["0-0-"+dep];const st=labSt(0),jb=st.s.m.length-1;st.s.m[jb][0]=st.s.x+DX[st.s.d];st.s.m[jb][1]=st.s.y+DY[st.s.d];
    batStart();if(!labB){stuck++;continue;}if(labB.bt!==k)stuck++;labB.auto=true;batNext();if(labB){stuck++;rounds+=labB.round;labB=null;}else if(labSt(0).dep===dep)w++;else l++;S.tables[0].chf=0;}out.push(k+" w"+w+" l"+l+" stuck"+stuck);}
 S.board="auto";const auto=[];for(let dep=2;dep<=9;dep++){E.army=[[recList(0,E)[0],5,0]];S.lab["0-0"]={v:1,dep};delete S.lab["0-0-"+dep];const st=labSt(0),jb=st.s.m.length-1;st.s.m[jb][0]=st.s.x+DX[st.s.d];st.s.m[jb][1]=st.s.y+DY[st.s.d];batStart();auto.push(dep+":"+(labB&&labB.bt));labB=null;}
 return out.join(" | ")+" || auto "+auto.join(" ")});
console.log(res);
console.log("errors:",JSON.stringify(errs.slice(0,5)));await b.close();})();
