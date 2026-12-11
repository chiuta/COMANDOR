/* ---------- portrete fractale pentru toate speciile (X, trans-X, post-X) ---------- */
const PTC={},PLAN=[[/Păsări/,"bird"],[/Cetacee/,"fish"],[/Cefalopode/,"ceph"],[/Insecte/,"bug"],[/Colectiv/,"swarm"],[/Non-neuronale/,"plant"],[/E: România/,"land"],[/Tradiții/,"spirit"],[/Ipoteze/,"xeno"],[/^Om$/,"human"]];
function portrait(id,st,sz){sz=sz||128;st=st||0;const key=id+"|"+st+"|"+sz;if(PTC[key])return PTC[key];const x=nhBy(id)||OM,r=rng(hash("pt"+id)),cv=document.createElement("canvas");cv.width=cv.height=sz;
  const g=cv.getContext("2d"),k=sz/100,hue=hash("hue"+id)%360,plan=(PLAN.find(q=>q[0].test(x[4]))||[0,"quad"])[1],R=()=>r();g.scale(k,k);g.lineJoin=g.lineCap="round";
  const tx=document.createElement("canvas");tx.width=tx.height=48;julia(tx,hash("sk"+id),hue);
  const col=(l,a)=>`hsla(${(hue+(st===2?40:0))%360},${st?80:60}%,${l}%,${a==null?1:a})`,p=new Path2D(),E=(cx,cy,rx,ry)=>{p.moveTo(cx+rx,cy);p.ellipse(cx,cy,rx,ry,0,0,7);};
  const rh=rng(hash("halo"+id)),ro=rng(hash("over"+id));const branch=(x0,y0,a,len,d,w,rg)=>{rg=rg||R;const x1=x0+Math.cos(a)*len,y1=y0+Math.sin(a)*len;g.lineWidth=w;g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.stroke();if(d>0){const sp=.35+rg()*.4;branch(x1,y1,a-sp,len*.68,d-1,w*.7,rg);branch(x1,y1,a+sp,len*.68,d-1,w*.7,rg);}};
  if(st===2){g.save();g.translate(50,48);g.strokeStyle=col(70,.55);const n=10+Math.floor(rh()*8);for(let i=0;i<n;i++){g.save();g.rotate(i*2*Math.PI/n);branch(0,-30,-Math.PI/2,9,2,1.2,rh);g.restore();}g.restore();
    const hg=g.createRadialGradient(50,48,10,50,48,48);hg.addColorStop(0,col(75,.5));hg.addColorStop(1,col(60,0));g.fillStyle=hg;g.fillRect(0,0,100,100);}
  let eyes=[[41,44],[59,44]],er=3.2;const deco=[];
  if(plan==="quad"){const hw=19+R()*7,hh=17+R()*6,pointy=R()<.5,ey=24+R()*6,ew=7+R()*3,eh=8+R()*3;E(50,46,hw,hh);E(50,82,24+R()*6,16);
    for(const s of[-1,1]){if(pointy){p.moveTo(50+s*(hw-4),36);p.lineTo(50+s*(hw+4),ey-12);p.lineTo(50+s*(hw-14),30);p.closePath();}else E(50+s*(hw-3),ey+4,ew,eh);}
    if(R()<.4)deco.push(()=>{g.strokeStyle=col(78);for(const s of[-1,1])branch(50+s*10,28,-Math.PI/2+s*.5,9,2,1.6);});deco.push(()=>{g.fillStyle="rgba(0,0,0,.45)";g.beginPath();g.ellipse(50,55,5,3.5,0,0,7);g.fill();});}
  else if(plan==="bird"){E(50,60,14+R()*4,22);E(50,32,11,11);const ws=30+R()*12,wy=52+R()*10;for(const s of[-1,1]){p.moveTo(50+s*10,48);p.quadraticCurveTo(50+s*ws,28,50+s*(ws+6),wy);p.quadraticCurveTo(50+s*ws*.7,62,50+s*12,72);p.closePath();}
    p.moveTo(44,80);p.lineTo(50,96);p.lineTo(56,80);p.closePath();eyes=[[45.5,30],[54.5,30]];er=2.4;deco.push(()=>{g.fillStyle="#e8b23a";g.beginPath();g.moveTo(47,35);g.lineTo(50,43);g.lineTo(53,35);g.closePath();g.fill();});}
  else if(plan==="fish"){E(52,55,32,14+R()*5);p.moveTo(22,55);p.lineTo(5,40);p.lineTo(9,55);p.lineTo(5,70);p.closePath();p.moveTo(45,42);p.quadraticCurveTo(55,24+R()*8,64,43);p.closePath();eyes=[[70,51]];er=3;
    deco.push(()=>{g.strokeStyle=col(80,.7);g.lineWidth=1;for(let i=0;i<4;i++){g.beginPath();g.arc(86+i*2,38-i*7,1.5+i*.6,0,7);g.stroke();}});}
  else if(plan==="ceph"){E(50,36,19+R()*4,23);const n=6+Math.floor(R()*3);deco.unshift(()=>{g.strokeStyle=col(45);for(let i=0;i<n;i++){const a=Math.PI/2+(i-(n-1)/2)*.32;g.lineWidth=4;g.beginPath();g.moveTo(50+(i-(n-1)/2)*5,54);
      g.bezierCurveTo(50+Math.cos(a)*18,70,50+Math.cos(a)*40+(R()-.5)*14,78,50+Math.cos(a)*34,92+(R()-.5)*8);g.stroke();}});eyes=[[42,42],[58,42]];er=3.6;}
  else if(plan==="bug"){E(50,24,8,7);E(50,40,11,10);E(50,68,13+R()*5,22);deco.unshift(()=>{g.strokeStyle=col(40);g.lineWidth=1.8;for(const s of[-1,1]){for(let i=0;i<3;i++){g.beginPath();g.moveTo(50+s*9,38+i*8);g.lineTo(50+s*26,30+i*13);g.lineTo(50+s*32,40+i*14);g.stroke();}branch(50+s*4,18,-Math.PI/2+s*.6,8,1,1);}
      if(R()<.6){g.fillStyle=col(80,.28);for(const s of[-1,1]){g.beginPath();g.ellipse(50+s*22,52,18,9,s*.5,0,7);g.fill();}}});eyes=[[46,23],[54,23]];er=2.2;}
  else if(plan==="swarm"){const n=9+Math.floor(R()*6);eyes=[];for(let i=0;i<n;i++){const a=i*2.4,d=6+i*3,cx=50+Math.cos(a)*d,cy=52+Math.sin(a)*d*.9,s=7-i*.3;E(cx,cy,s,s*.8);eyes.push([cx-1.6,cy-1],[cx+1.6,cy-1]);}er=1;}
  else if(plan==="plant"){eyes=[];const cap=R()<.5;deco.unshift(()=>{g.strokeStyle=col(42);branch(50,96,-Math.PI/2,cap?30:22,cap?1:4,cap?7:4);});if(cap)E(50,40,28+R()*6,15);else{E(50,34,6,6);}}
  else if(plan==="land"){eyes=[];let pts=[[2,80],[98,80]];for(let it=0;it<5;it++){const np=[];for(let i=0;i<pts.length-1;i++){const a=pts[i],b=pts[i+1];np.push(a,[(a[0]+b[0])/2,(a[1]+b[1])/2-(R()-.25)*46/(it+1)]);}np.push(pts[pts.length-1]);pts=np;}
    p.moveTo(2,96);pts.forEach(q=>p.lineTo(q[0],Math.min(90,q[1])));p.lineTo(98,96);p.closePath();deco.unshift(()=>{g.fillStyle=col(82,.85);g.beginPath();g.arc(24+R()*50,22,8,0,7);g.fill();});}
  else if(plan==="spirit"){p.moveTo(50,8);p.bezierCurveTo(78,30,80,66,64,90);p.quadraticCurveTo(50,80,36,90);p.bezierCurveTo(20,66,22,30,50,8);p.closePath();eyes=[[43,46],[57,46]];er=2.6;
    deco.push(()=>{g.strokeStyle=col(85,.8);g.lineWidth=1.4;g.beginPath();g.ellipse(50,10,13,4,0,0,7);g.stroke();});}
  else if(plan==="xeno"){p.moveTo(50,10);p.bezierCurveTo(78,10,76,48,50,64);p.bezierCurveTo(24,48,22,10,50,10);p.closePath();p.moveTo(44,62);p.lineTo(56,62);p.lineTo(60,96);p.lineTo(40,96);p.closePath();eyes=[];
    deco.push(()=>{g.fillStyle="#050505";for(const s of[-1,1]){g.beginPath();g.ellipse(50+s*9,36,6.5,3.8,s*.5,0,7);g.fill();}g.fillStyle="rgba(255,255,255,.7)";for(const s of[-1,1]){g.beginPath();g.arc(50+s*10,35,1,0,7);g.fill();}});}
  else{E(50,32,14,16);p.moveTo(24,96);p.quadraticCurveTo(26,56,50,54);p.quadraticCurveTo(74,56,76,96);p.closePath();eyes=[[44.5,31],[55.5,31]];er=2;}
  g.save();if(plan==="ceph"||plan==="bug"||plan==="plant"||plan==="land")deco.shift()();g.restore();
  g.save();g.clip(p);g.drawImage(tx,0,0,100,100);g.fillStyle=col(st===2?58:46,.55);g.fillRect(0,0,100,100);const sh=g.createRadialGradient(36,28,4,50,55,62);sh.addColorStop(0,"rgba(255,255,255,.38)");sh.addColorStop(1,"rgba(0,0,0,.5)");g.fillStyle=sh;g.fillRect(0,0,100,100);
  if(st>=1){g.strokeStyle=st===2?"rgba(255,244,190,.9)":"rgba(160,230,255,.75)";g.save();g.translate(50,58);const n=3+hash("sg"+id)%4;for(let i=0;i<n;i++){g.save();g.rotate(i*2*Math.PI/n);branch(0,0,-Math.PI/2,13,st+1,1,ro);g.restore();}g.restore();}g.restore();
  g.lineWidth=2;g.strokeStyle=st===2?"rgba(255,236,170,.95)":st===1?"rgba(150,220,255,.9)":"rgba(0,0,0,.85)";g.stroke(p);
  eyes.forEach(e=>{g.fillStyle=st===2?"#fff6c8":"#fff";g.beginPath();g.arc(e[0],e[1],er,0,7);g.fill();g.fillStyle=st===2?"#b8860b":"#111";g.beginPath();g.arc(e[0],e[1]+.3,er*.5,0,7);g.fill();});
  deco.forEach(f=>f());
  if(st===2){g.fillStyle="#ffe9a0";g.strokeStyle="#7a5a10";g.lineWidth=.8;const gy=plan==="fish"?44:plan==="quad"?33:plan==="bird"?24:22;g.beginPath();g.moveTo(50,gy-4);g.lineTo(53,gy);g.lineTo(50,gy+4);g.lineTo(47,gy);g.closePath();g.fill();g.stroke();}
  return PTC[key]=cv;}
