const {chromium}=require("playwright");
(async()=>{const b=await chromium.launch({args:["--use-gl=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"]});const p=await b.newPage({locale:"ro-RO",viewport:{width:900,height:1000}});const errs=[];p.on("pageerror",e=>errs.push(e.message));p.on("console",m=>{if(m.type()==="error")errs.push(m.text())});p.on("dialog",d=>d.accept());
await p.goto("file://"+require("path").resolve(__dirname,"../COMANDOR.html"));await p.evaluate(()=>{if(typeof prSkip==="function")prSkip();});
await p.evaluate(()=>{for(let i=1;i<=9;i++)S.players.push({n:"J"+i,c:"",nh:"",path:"t"});S.dms=[{n:"A",y:5},{n:"B",y:1}];rEv();assign();rndAll();go("me");S.my=1;syncOut("tab")});
console.log(await p.evaluate(()=>{const q=document.getElementById("qrc");return "qr shown "+(q.style.display==="block")+" size "+q.width+" code len "+document.getElementById("sx").value.length}));
await p.locator("#qrc").screenshot({path:"/tmp/qr.png"});
await p.evaluate(()=>{syncOut("full")});console.log(await p.evaluate(()=>"full: qr "+document.getElementById("qrc").style.display+" len "+document.getElementById("sx").value.length+" msg "+smsg.slice(-60)));
await p.evaluate(()=>go("lb"));await p.selectOption("#xc","runar");await p.click("#s-lb >> text=Pornește >> nth=-1");
for(const bt of ["hex","oct","pen","tess"]){await p.evaluate(bt=>{const E=S.ex[0];S.board=bt;E.au=5000;E.army=recList(0,E).slice(0,3).map(id=>[id,Math.ceil(200/cStat(nhBy(id)).hp),0]);S.lab["0-0"]={v:3,dep:5};delete S.lab["0-0-5"];rLb();const st=labSt(0),jb=st.s.m.length-1;st.s.m[jb][0]=st.s.x+DX[st.s.d];st.s.m[jb][1]=st.s.y+DY[st.s.d];labDraw();batStart();},bt);
  const info=await p.evaluate(()=>{const o={bt:labB.bt,fog:labB.fog,vis:bVis().size,units0:bAlive(0).length,au0:S.ex[0].au};batRecruit();o.unitsAfter=bAlive(0).length;o.paid=o.au0-S.ex[0].au;batRecruit();o.once=labB.log[0].slice(0,30);
    const u=labB.u[labB.cur],r=[...bReach(u).keys()].filter(k=>k!==u.x+","+u.y)[0];if(r){const[x,y]=r.split(",").map(Number);batClick(x,y);}return JSON.stringify(o)});
  console.log(info);await p.waitForTimeout(450);await p.locator("#bcv").screenshot({path:"/tmp/bd_"+bt+".png"});
  await p.evaluate(()=>{batBtn("a");if(labB)labB=null;localStorage.removeItem("comandor-bat");S.tables[0].chf=0;if(labSt(0).dep===0)labSt(0).top.dep=1;});}
// free look + hex map + water
await p.evaluate(()=>{S.board="auto";S.lab["0-0"]={v:3,dep:3};rLb()});await p.waitForTimeout(300);
const bb=await p.locator("#lgl").boundingBox();await p.mouse.move(bb.x+300,bb.y+200);await p.mouse.down();await p.mouse.move(bb.x+420,bb.y+120,{steps:5});await p.mouse.up();await p.waitForTimeout(300);
console.log(await p.evaluate(()=>"look "+JSON.stringify(GLV.look)+" pos "+labSt(0).s.x+","+labSt(0).s.y));await p.locator("#lgl").screenshot({path:"/tmp/look.png"});
await p.evaluate(()=>{heroes();S.hexmap=true;go("fi")});await p.waitForTimeout(300);await p.click("#map",{position:{x:60,y:60}});await p.click("#map",{position:{x:400,y:300}});
console.log(await p.evaluate(()=>"hexmap token0 "+JSON.stringify([S.tokens[0].x,S.tokens[0].y])+" loop "+(mapT!==0)));await p.locator("#map").screenshot({path:"/tmp/hexmap.png"});
console.log("errors:",JSON.stringify(errs.slice(0,5)));await b.close();})();
