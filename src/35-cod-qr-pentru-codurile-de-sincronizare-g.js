/* ---------- cod QR pentru codurile de sincronizare (generator propriu: mod octet, corecție L) ---------- */
function qrMake(str){const data=new TextEncoder().encode(str),DC=[19,34,55,80,108,136,156,194,232,274,324,370,428,461,523,589,647,721,795,861,932,1006,1094,1174,1276,1370,1468,1531,1631,1735,1843,1955,2071,2191,2306,2434,2566,2702,2812,2956],
  EC=[7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],NB=[1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25];
  let v=1;for(;v<=40;v++)if(data.length<=DC[v-1]-(v<10?2:3))break;if(v>40)return null;const dc=DC[v-1],ec=EC[v-1],nb=NB[v-1],bits=[],put=(val,n)=>{for(let i=n-1;i>=0;i--)bits.push(val>>>i&1);};
  put(4,4);put(data.length,v<10?8:16);data.forEach(b=>put(b,8));put(0,Math.min(4,dc*8-bits.length));while(bits.length%8)bits.push(0);const cw=[];for(let i=0;i<bits.length;i+=8)cw.push(parseInt(bits.slice(i,i+8).join(""),2));for(let p=0;cw.length<dc;p^=1)cw.push(p?0x11:0xEC);
  const exp=new Uint8Array(512),log=new Uint8Array(256);for(let i=0,x=1;i<255;i++){exp[i]=x;log[x]=i;x<<=1;if(x&256)x^=0x11d;}for(let i=255;i<512;i++)exp[i]=exp[i-255];const mul=(a,b)=>a&&b?exp[log[a]+log[b]]:0;
  let gen=[1];for(let i=0;i<ec;i++){const ng=new Array(gen.length+1).fill(0);gen.forEach((g,k)=>{ng[k]^=g;ng[k+1]^=mul(g,exp[i]);});gen=ng;}
  const rs=blk=>{const r=new Array(ec).fill(0);blk.forEach(b=>{const f=b^r.shift();r.push(0);if(f)for(let k=0;k<ec;k++)r[k]^=mul(gen[k+1],f);});return r;};
  const sh=Math.floor(dc/nb),lg=dc%nb,blocks=[];for(let b=0,o=0;b<nb;b++){const n=sh+(b>=nb-lg?1:0),d=cw.slice(o,o+n);o+=n;blocks.push({d,e:rs(d)});}
  const out=[];for(let i=0;i<=sh;i++)blocks.forEach(b=>{if(i<b.d.length)out.push(b.d[i]);});for(let i=0;i<ec;i++)blocks.forEach(b=>out.push(b.e[i]));
  const n=17+4*v,M=Array.from({length:n},()=>new Uint8Array(n)),F=Array.from({length:n},()=>new Uint8Array(n)),set=(x,y,b)=>{if(x<0||y<0||x>=n||y>=n)return;M[y][x]=b?1:0;F[y][x]=1;};
  for(let i=0;i<n;i++){set(6,i,i%2===0);set(i,6,i%2===0);}
  const finder=(cx,cy)=>{for(let dy=-4;dy<=4;dy++)for(let dx=-4;dx<=4;dx++){const d=Math.max(Math.abs(dx),Math.abs(dy));set(cx+dx,cy+dy,d!==2&&d!==4);}};finder(3,3);finder(n-4,3);finder(3,n-4);
  if(v>1){const k=Math.floor(v/7)+2,step=v===32?26:Math.ceil((v*4+4)/(k*2-2))*2,pos=[6];for(let p=n-7;pos.length<k;p-=step)pos.splice(1,0,p);
    pos.forEach((cy,a)=>pos.forEach((cx,b)=>{if((a===0&&b===0)||(a===0&&b===k-1)||(a===k-1&&b===0))return;for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++)set(cx+dx,cy+dy,Math.max(Math.abs(dx),Math.abs(dy))!==1);}));}
  const fmt=()=>{const d=8;let r=d;for(let i=0;i<10;i++)r=(r<<1)^((r>>>9)*0x537);const b=((d<<10)|r)^0x5412,g=i=>b>>>i&1;for(let i=0;i<=5;i++)set(8,i,g(i));set(8,7,g(6));set(8,8,g(7));set(7,8,g(8));for(let i=9;i<15;i++)set(14-i,8,g(i));
    for(let i=0;i<8;i++)set(n-1-i,8,g(i));for(let i=8;i<15;i++)set(8,n-15+i,g(i));set(8,n-8,1);};fmt();
  if(v>=7){let r=v;for(let i=0;i<12;i++)r=(r<<1)^((r>>>11)*0x1F25);const b=(v<<12)|r;for(let i=0;i<18;i++){const bit=b>>>i&1,a=n-11+i%3,c=Math.floor(i/3);set(a,c,bit);set(c,a,bit);}}
  let i=0;for(let right=n-1;right>=1;right-=2){if(right===6)right=5;for(let vert=0;vert<n;vert++)for(let j=0;j<2;j++){const x=right-j,up=((right+1)&2)===0,y=up?n-1-vert:vert;if(!F[y][x]){let b=0;if(i<out.length*8){b=out[i>>>3]>>>(7-(i&7))&1;}i++;M[y][x]=b^((x+y)%2===0?1:0);}}}
  return{n,M,v};}
function qrDraw(cv,str){const q=qrMake(str);if(!q||q.v>30)return false;const s=Math.max(2,Math.floor(340/(q.n+8))),W=(q.n+8)*s;cv.width=cv.height=W;const g=cv.getContext("2d");g.fillStyle="#fff";g.fillRect(0,0,W,W);g.fillStyle="#000";for(let y=0;y<q.n;y++)for(let x=0;x<q.n;x++)if(q.M[y][x])g.fillRect((x+4)*s,(y+4)*s,s,s);return true;}
let qrStream=null;
async function qrScan(){const box=$("qrbox");if(!box)return;const stop=()=>{if(qrStream){qrStream.getTracks().forEach(t=>t.stop());qrStream=null;}};
  if(!("BarcodeDetector"in window)||!navigator.mediaDevices){smsg=L(["Acest browser nu poate scana coduri QR; lipește codul text.","This browser cannot scan QR codes; paste the text code."]);return rMe();}
  try{stop();qrStream=await navigator.mediaDevices.getUserMedia({video:{facingMode:"environment"}});const v=document.createElement("video");v.setAttribute("playsinline","");v.muted=true;v.srcObject=qrStream;v.style.cssText="width:100%;max-width:340px;border-radius:8px";box.innerHTML="";box.appendChild(v);await v.play();
    const det=new BarcodeDetector({formats:["qr_code"]}),tick=async()=>{if(!qrStream||!document.body.contains(v))return stop();try{const r=await det.detect(v);const hit=r.find(q=>String(q.rawValue).startsWith("CMD1:"));if(hit){stop();$("sx").value=hit.rawValue;return syncIn();}}catch(e){}setTimeout(tick,250);};tick();}
  catch(e){stop();smsg=L(["Camera nu a putut fi pornită.","The camera could not be started."]);rMe();}}

