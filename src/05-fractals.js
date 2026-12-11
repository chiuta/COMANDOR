/* ---------- fractals ---------- */
function hash(s){let h=2166136261;for(const c of String(s)){h^=c.codePointAt(0);h=Math.imul(h,16777619);}return h>>>0;}
function rng(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function hsl(h,s,l){const a=s*Math.min(l,1-l),f=n=>{const k=(n+h/30)%12;return Math.round(255*(l-a*Math.max(-1,Math.min(k-3,9-k,1))));};return[f(0),f(8),f(4)];}
const JC=[[-0.8,0.156],[0.285,0.01],[-0.4,0.6],[-0.70176,-0.3842],[0.355,0.355],[-0.75,0.11],[-0.1,0.651],[0.37,0.1]];
function julia(cv,seed,hue){ // Julia set, palette from seed
  const r=rng(seed),c=JC[Math.floor(r()*JC.length)],cx=c[0]+(r()-.5)*.02,cy=c[1]+(r()-.5)*.02;
  if(hue==null)hue=r()*360;const w=cv.width,h=cv.height,g=cv.getContext("2d"),im=g.createImageData(w,h),d=im.data,sc=3/Math.min(w,h)*(.7+r()*.4),N=70;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){let a=(x-w/2)*sc,b=(y-h/2)*sc,i=0;
    while(i<N&&a*a+b*b<4){const q=a*a-b*b+cx;b=2*a*b+cy;a=q;i++;}
    const v=i/N,p=hsl((hue+v*140)%360,.75,i===N?.04:.08+v*.6),o=(y*w+x)*4;d[o]=p[0];d[o+1]=p[1];d[o+2]=p[2];d[o+3]=255;}
  g.putImageData(im,0,0);}
function plasma(n,seed){ // diamond-square heightmap, size 2^n+1
  const r=rng(seed),N=(1<<n)+1,m=new Float32Array(N*N),at=(x,y)=>m[((y+N-1)%(N-1))*N+((x+N-1)%(N-1))];
  let st=N-1,amp=1;m[0]=r();
  while(st>1){const h=st/2;
    for(let y=h;y<N;y+=st)for(let x=h;x<N;x+=st)m[y*N+x]=(at(x-h,y-h)+at(x+h,y-h)+at(x-h,y+h)+at(x+h,y+h))/4+(r()-.5)*amp;
    for(let y=0;y<N;y+=h)for(let x=(y+h)%st;x<N;x+=st)m[y*N+x]=(at(x-h,y)+at(x+h,y)+at(x,y-h)+at(x,y+h))/4+(r()-.5)*amp;
    st=h;amp*=.55;}
  let lo=1e9,hi=-1e9;for(const v of m){if(v<lo)lo=v;if(v>hi)hi=v;}for(let i=0;i<m.length;i++)m[i]=(m[i]-lo)/(hi-lo);return{m,N};}
function terrain(cv,seed){const{m,N}=plasma(7,seed),g=cv.getContext("2d"),w=cv.width,h=cv.height,im=g.createImageData(w,h),d=im.data;
  const H=(x,y)=>m[Math.max(0,Math.min(N-1,Math.floor(y/h*(N-1))))*N+Math.max(0,Math.min(N-1,Math.floor(x/w*(N-1))))],st=Math.max(1,Math.round(w/90));
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const v=H(x,y),sh=v<.3?1+.06*Math.sin(x*.5+y*.3):Math.max(.55,Math.min(1.55,1+(v-H(x-st,y-st))*9));
    const p=v<.3?hsl(210,.45,.18+v*.4):v<.4?hsl(45,.3,.35):v<.72?hsl(100,.32,.16+v*.22):hsl(30,.12,.2+v*.3),o=(y*w+x)*4;
    d[o]=Math.min(255,p[0]*sh);d[o+1]=Math.min(255,p[1]*sh);d[o+2]=Math.min(255,p[2]*sh);d[o+3]=255;}
  g.putImageData(im,0,0);}
function sigil(g,x,y,R,seed,col){ // recursive branching emblem with n-fold symmetry
  const r=rng(seed),n=3+Math.floor(r()*5),ang=.35+r()*.6,sh=.58+r()*.14,dep=4;
  g.save();g.translate(x,y);g.strokeStyle=col;g.lineCap="round";
  const br=(len,d)=>{g.lineWidth=Math.max(.6,d*R/26);g.beginPath();g.moveTo(0,0);g.lineTo(0,-len);g.stroke();if(!d)return;
    g.save();g.translate(0,-len);for(const s of[-1,1]){g.save();g.rotate(s*ang);br(len*sh,d-1);g.restore();}g.restore();};
  for(let i=0;i<n;i++){g.save();g.rotate(i*2*Math.PI/n);br(R*.42,dep);g.restore();}
  g.restore();}
function token(g,x,y,R,tk,sel){const col=tk.k==="hero"?"#3f7fbf":tk.k==="boss"?"#d9a441":"#b5402f";
  g.beginPath();g.arc(x,y,R,0,7);g.fillStyle="#0d0b09";g.fill();g.lineWidth=sel?4:2;g.strokeStyle=sel?"#fff":col;g.stroke();
  const p=tk.k==="hero"&&pOf(tk.n),y2=tk.nh?nhBy(tk.nh):(p&&nhBy(p.nh));sigil(g,x,y,R*.95,hash(y2?y2[0]:tk.n+tk.k),col);
  if(y2){g.beginPath();g.arc(x,y,R*.86,0,7);g.fillStyle="#0d0b09";g.fill();g.drawImage(portrait(y2[0],p?stage(p):1,128),x-R*.8,y-R*.84,R*1.6,R*1.6);}}

