const {chromium}=require("playwright");
(async()=>{const b=await chromium.launch({args:["--autoplay-policy=no-user-gesture-required"]});const p=await b.newPage({locale:"ro-RO",viewport:{width:390,height:800}});const errs=[];p.on("pageerror",e=>errs.push(e.message));p.on("dialog",d=>d.accept());
await p.goto("file://"+require("path").resolve(__dirname,"../COMANDOR.html"));await p.evaluate(()=>{if(typeof prSkip==="function")prSkip();});await p.fill("#spn","Alexio");await p.click("#s-ev >> text=Pornește >> nth=0");
await p.click("#musb");await p.waitForTimeout(3500);
console.log(await p.evaluate(()=>{const m=MUS;if(!m)return"no MUS";m.an.getByteFrequencyData(m.fd);const e=[...m.fd].reduce((a,v)=>a+v,0);const c=document.getElementById("hero").getContext("2d");const px=[[450,40],[450,80],[100,140]].map(q=>[...c.getImageData(q[0],q[1],1,1).data].slice(0,3).join("."));return JSON.stringify({step:m.step,energy:e,px,state:AC.state,mus:S.mus});}));
await p.screenshot({path:"/tmp/hz.png",clip:{x:0,y:0,width:390,height:150}});
await p.evaluate(()=>{S.alert=8;});await p.waitForTimeout(1500);await p.evaluate(()=>{S.alert=0;S.dmg=hpMax();});await p.waitForTimeout(1500);await p.screenshot({path:"/tmp/hz2.png",clip:{x:0,y:0,width:390,height:150}});
await p.click("#musb");await p.waitForTimeout(400);console.log(await p.evaluate(()=>"stopped:"+(!MUS)+" mus:"+S.mus));
console.log("errors:",JSON.stringify(errs.slice(0,4)));await b.close();})();
