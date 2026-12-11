const {chromium}=require("playwright");
(async()=>{const b=await chromium.launch({args:["--use-gl=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"]});const p=await b.newPage({locale:"ro-RO",viewport:{width:1000,height:900}});const errs=[];p.on("pageerror",e=>errs.push(e.message));p.on("console",m=>{if(m.type()==="error")errs.push(m.text())});p.on("dialog",d=>d.accept());
await p.goto("file://"+require("path").resolve(__dirname,"../COMANDOR.html"));await p.evaluate(()=>{if(typeof prSkip==="function")prSkip();});
console.log(await p.evaluate(async()=>{const t0=performance.now();let n=0,empty=0;for(const x of [OM].concat(NH))for(let s=0;s<3;s++){const c=portrait(x[0],s,64);n++;const d=c.getContext("2d").getImageData(0,0,64,64).data;let a=0;for(let i=3;i<d.length;i+=4)if(d[i]>20)a++;if(a<150)empty++;}
 const bl=stlBlob("pisici"),buf=await bl.arrayBuffer(),tri=new DataView(buf).getUint32(80,true);let zmin=9,zmax=-9,nan=0;const dv=new DataView(buf);for(let t=0;t<tri;t++)for(let v=0;v<3;v++){const z=dv.getFloat32(84+t*50+12+v*12+8,true);if(!isFinite(z))nan++;zmin=Math.min(zmin,z);zmax=Math.max(zmax,z);}
 return "portraits "+n+" empty "+empty+" in "+Math.round(performance.now()-t0)+"ms | stl bytes "+buf.byteLength+" tris "+tri+" sizeok "+(buf.byteLength===84+tri*50)+" z "+zmin.toFixed(1)+".."+zmax.toFixed(1)+" nan "+nan}));
// contact sheet
await p.evaluate(()=>{const ids=["cimpanzei","pisici","corbi","delfini","caracatite","furnici-dorylus","murmurații","arum","marea-neagra","domovoi","draugr","om"].filter(nhBy);const cats={};NH.forEach(x=>{if(!cats[x[4]])cats[x[4]]=x[0];});const all=[...new Set(ids.concat(Object.values(cats)))];
 const c=document.createElement("canvas");c.id="sheet";c.width=all.length*100;c.height=300;const g=c.getContext("2d");g.fillStyle="#14110f";g.fillRect(0,0,c.width,300);all.forEach((id,i)=>{for(let s=0;s<3;s++)g.drawImage(portrait(id,s,128),i*100+2,s*100+2,96,96);});document.body.prepend(c);});
await p.locator("#sheet").screenshot({path:"/tmp/sheet.png"});await p.evaluate(()=>document.getElementById("sheet").remove());
await p.evaluate(()=>{for(let i=1;i<=9;i++)S.players.push({n:"J"+i,c:"",nh:"",path:"t"});S.dms=[{n:"A",y:5},{n:"B",y:1}];rEv();assign();rndAll();go("lb")});
await p.selectOption("#xc","runar");await p.click("text=Pornește >> nth=-1");await p.waitForTimeout(400);
console.log(await p.evaluate(()=>{const gl=GLV.gl;if(!gl)return "no webgl";const px=new Uint8Array(4*64*48);gl.readPixels(288,216,64,48,gl.RGBA,gl.UNSIGNED_BYTE,px);let lit=0;for(let i=0;i<px.length;i+=4)if(px[i]+px[i+1]+px[i+2]>30)lit++;return "webgl ok, lit px "+lit+"/3072, lv0 hidden "+(document.getElementById("lv0").style.display==="none")+", err "+gl.getError()}));
await p.keyboard.press("ArrowUp");await p.waitForTimeout(500);await p.locator("#lgl").screenshot({path:"/tmp/gl1.png"});
await p.evaluate(()=>{labSt(0).top.dep=3;rLb();const st=labSt(0);st.s.m[0][0]=st.s.x+2*DX[st.s.d];st.s.m[0][1]=st.s.y+2*DY[st.s.d];if(st.L.g[st.s.m[0][1]*LW+st.s.m[0][0]]){st.s.m[0][0]=st.s.x+DX[st.s.d];st.s.m[0][1]=st.s.y+DY[st.s.d];}labDraw()});
await p.waitForTimeout(600);await p.locator("#lgl").screenshot({path:"/tmp/gl2.png"});
await p.evaluate(()=>{heroes();go("fi")});await p.locator("#map").screenshot({path:"/tmp/tok.png"});
await p.evaluate(()=>{nsel="caracatite";go("nh")});await p.locator("#nd").screenshot({path:"/tmp/nd2.png"});
console.log("errors:",JSON.stringify(errs.slice(0,5)));await b.close();})();
