const {chromium}=require("playwright");
(async()=>{const b=await chromium.launch({args:["--use-gl=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"]});const p=await b.newPage({locale:"ro-RO",viewport:{width:900,height:1100}});const errs=[];p.on("pageerror",e=>errs.push(e.message));p.on("console",m=>{if(m.type()==="error")errs.push(m.text())});p.on("dialog",d=>d.accept());
await p.goto("file://"+require("path").resolve(__dirname,"../COMANDOR.html"));await p.evaluate(()=>{if(typeof prSkip==="function")prSkip();});
await p.evaluate(()=>{for(let i=1;i<=9;i++)S.players.push({n:"J"+i,c:"",nh:"",path:"t"});S.dms=[{n:"A",y:5},{n:"B",y:1}];rEv();assign();rndAll();go("lb")});
await p.selectOption("#xc","runar");await p.click("#s-lb >> text=Pornește >> nth=-1");
console.log(await p.evaluate(()=>{let bad=0;for(let s=1;s<400;s++){const tr=hexTer(s*7919,[]);if(tr.length!==BW*BH)bad++;const seen=new Set(["0,0"]),q=[[0,0]];for(let h=0;h<q.length;h++)for(const[nx,ny]of hnb(q[h][0],q[h][1])){const k=nx+","+ny;if(tr[ny*BW+nx]!==4&&!seen.has(k)){seen.add(k);q.push([nx,ny]);}}
   for(let y=0;y<BH;y++){if(!seen.has((BW-1)+","+y)||!seen.has("0,"+y)||!seen.has("1,"+y))bad++;}for(let y=0;y<BH;y++)for(let x=0;x<BW;x++)if(tr[y*BW+x]!==4&&!seen.has(x+","+y))bad++;}
 const d=[hdist(0,0,0,0),hdist(0,0,1,0),hdist(0,0,2,1),hdist(1,0,2,0),hdist(1,0,2,1),hdist(0,0,8,6),hnb(1,1).length,hnb(0,0).length].join();
 const pk=[hexPick(...hexC(3,2).map((v,k)=>v/(k?HEXH:HEXW))),hexPick(...hexC(4,5).map((v,k)=>v/(k?HEXH:HEXW)))].join("|");return "terrain bad "+bad+" | dist "+d+" | pick "+pk}));
await p.evaluate(()=>{const E=S.ex[0];E.kn=[0,6];E.sp=E.msp=30;E.army=recList(0,E).slice(0,5).map(id=>[id,Math.ceil(260/cStat(nhBy(id)).hp),0]);labSt(0).top.dep=5;rLb();const st=labSt(0),jb=st.s.m.length-1;st.s.m[jb][0]=st.s.x+DX[st.s.d];st.s.m[jb][1]=st.s.y+DY[st.s.d];labDraw();batStart()});
for(let n=0;n<5;n++){const t=await p.evaluate(()=>{if(!labB)return null;const u=labB.u[labB.cur],r=[...bReach(u).keys()].map(k=>k.split(",").map(Number)).sort((a,b)=>b[0]-a[0])[0];const c=hexC(r[0],r[1]);return[c[0]/HEXW,c[1]/HEXH]});if(!t)break;const bb=await p.locator("#bcv").boundingBox();await p.mouse.click(bb.x+t[0]*bb.width,bb.y+t[1]*bb.height);}
await p.waitForTimeout(500);await p.screenshot({path:"/tmp/hex1.png",fullPage:true});
console.log(await p.evaluate(()=>{const o={round:labB&&labB.round,moved:labB&&labB.u.filter(u=>!u.side&&u.x>0).length};if(labB){batBtn("s");batBtn("a");}o.over=!labB;o.army=JSON.stringify(S.ex[0].army);return JSON.stringify(o)}));
console.log("errors:",JSON.stringify(errs.slice(0,5)));await b.close();})();
