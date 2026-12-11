/* ---------- labirint în WebGL: mers lin, torță, ceață, tavan fractal animat în adâncuri ---------- */
const GLV={gl:null,cv:null,prog:null,tex:{},geo:{},cam:null,raf:0,ok:null};
function glInit(cv){const gl=cv.getContext("webgl",{antialias:true,alpha:false});if(!gl)return false;
  const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(o));return o;},pr=gl.createProgram();
  gl.attachShader(pr,sh(gl.VERTEX_SHADER,"attribute vec3 p;attribute vec3 a;uniform mat4 m;varying vec3 w;varying vec3 q;void main(){w=p;q=a;gl_Position=m*vec4(p,1.);}"));
  gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,`precision mediump float;varying vec3 w;varying vec3 q;uniform sampler2D t;uniform vec3 e;uniform float time;uniform float deep;uniform float hue;uniform float dark;
   vec3 pal(float v){return .5+.5*cos(6.2831*(v+hue+vec3(0.,.33,.67)));}
   void main(){vec4 c;if(q.z>3.5){vec3 tc=q.z>4.2?vec3(.7,.4,1.):vec3(1.,.75,.2);float bars=step(.5,fract(q.x*5.));c=vec4(texture2D(t,q.xy).rgb*.35+tc*(.22+.4*bars),1.);}else if(q.z>2.5){c=texture2D(t,q.xy);if(c.a<.15)discard;}
    else if(q.z>1.5){if(deep>.5){vec2 z=(fract(w.xz*.5)-.5)*3.2;vec2 k=vec2(-.78+.12*sin(time*.21),.16+.12*cos(time*.17));float n=0.;for(int i=0;i<28;i++){if(dot(z,z)>4.)break;z=vec2(z.x*z.x-z.y*z.y,2.*z.x*z.y)+k;n+=1.;}c=vec4(pal(n/28.)*(n<27.5?.9:.05),1.);}else c=vec4(texture2D(t,w.xz).rgb*.35,1.);}
    else if(q.z>.5)c=vec4(texture2D(t,w.xz*.5).rgb*.5+vec3(.1,.085,.07),1.);else c=texture2D(t,q.xy);
    float d=distance(w,e),fl=.86+.09*sin(time*9.)+.05*sin(time*23.7),l=(.12+fl*3.4/(1.+d*d*.2))*(1.-.66*dark);vec3 col=c.rgb*l*vec3(1.,.88,.7);if(q.z>1.5&&q.z<2.5&&deep>.5)col=c.rgb*(.35+l*.5);
    gl_FragColor=vec4(mix(col,vec3(.02,.015,.01),clamp((d-1.5)/(8.5-5.5*dark),0.,1.)),1.);}`));
  gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw new Error("link");gl.useProgram(pr);GLV.gl=gl;GLV.cv=cv;GLV.prog=pr;GLV.tex={};GLV.geo={};GLV.buf=gl.createBuffer();GLV.bb=gl.createBuffer();
  gl.enable(gl.DEPTH_TEST);gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);return true;}
function glTex(key,src){const gl=GLV.gl;if(GLV.tex[key])return GLV.tex[key];const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.REPEAT);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.REPEAT);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.generateMipmap(gl.TEXTURE_2D);return GLV.tex[key]=t;}
function glGeo(key,M){if(GLV.geo[key])return GLV.geo[key];const v=[],Q=(a,b,c,d,k)=>{const uv=[[0,0],[1,0],[1,1],[0,1]],P=[a,b,c,d];[0,1,2,0,2,3].forEach(i=>v.push(P[i][0],P[i][1],P[i][2],uv[i][0],uv[i][1],k));},W=(x,y)=>x<0||y<0||x>=LW||y>=LH||M.g[y*LW+x]>0,K=(x,y)=>{if(x<0||y<0||x>=LW||y>=LH||M.g[y*LW+x]!==2)return 0;return 4+.5*M.doors.find(q=>q.x===x&&q.y===y).c;};
  for(let y=0;y<LH;y++)for(let x=0;x<LW;x++){if(M.g[y*LW+x])continue;Q([x,0,y+1],[x+1,0,y+1],[x+1,0,y],[x,0,y],1);Q([x,1,y],[x+1,1,y],[x+1,1,y+1],[x,1,y+1],2);
    if(W(x,y-1))Q([x,0,y],[x+1,0,y],[x+1,1,y],[x,1,y],K(x,y-1));if(W(x,y+1))Q([x+1,0,y+1],[x,0,y+1],[x,1,y+1],[x+1,1,y+1],K(x,y+1));if(W(x-1,y))Q([x,0,y+1],[x,0,y],[x,1,y],[x,1,y+1],K(x-1,y));if(W(x+1,y))Q([x+1,0,y],[x+1,0,y+1],[x+1,1,y+1],[x+1,1,y],K(x+1,y));}
  return GLV.geo[key]={data:new Float32Array(v),n:v.length/6};}
const emoTex={};function emoCv(ic){if(!emoTex[ic]){const c=document.createElement("canvas");c.width=c.height=64;const g=c.getContext("2d");g.font="50px serif";g.textAlign="center";g.textBaseline="middle";g.fillText(ic,32,36);emoTex[ic]=c;}return emoTex[ic];}
function glFrame(now){GLV.raf=0;const gl=GLV.gl,cv=GLV.cv;if(!gl||!document.body.contains(cv)||S.tab!=="lb")return;const i=labT(),st=i>=0?labSt(i):null;if(!st||!st.s)return;const{s,L:M,dep,top}=st,C=GLV.cam,key=[S.mseed,i,S.act,top.v,dep].join("-");
  const tx=s.x+.5,tz=s.y+.5,ty=s.d*Math.PI/2;if(!C||C.key!==key)GLV.cam={key,x:tx,z:tz,a:ty};else{const k=Math.min(1,(now-(C.t||now))/1000*9);C.x+=(tx-C.x)*k;C.z+=(tz-C.z)*k;let da=ty-C.a;while(da>Math.PI)da-=2*Math.PI;while(da<-Math.PI)da+=2*Math.PI;C.a+=da*k;}
  const c=GLV.cam;c.t=now;const LK=GLV.look||{y:0,p:0},co=Math.cos(c.a+LK.y),si=Math.sin(c.a+LK.y),cp=Math.cos(LK.p),sp=Math.sin(LK.p),f=1/Math.tan(.66),as=cv.width/cv.height,n=.05,fa=14,ex=c.x-si*-.0,ez=c.z,
   V=[co,sp*si,-cp*si,0, 0,cp,sp,0, si,-sp*co,cp*co,0, -(co*ex+si*ez),-(sp*si*ex+cp*.5-sp*co*ez),-(-cp*si*ex+sp*.5+cp*co*ez),1],P=[f/as,0,0,0, 0,f,0,0, 0,0,(fa+n)/(n-fa),-1, 0,0,2*fa*n/(n-fa),0],m=new Float32Array(16);
  for(let r=0;r<4;r++)for(let q=0;q<4;q++){let a=0;for(let k=0;k<4;k++)a+=P[k*4+r]*V[q*4+k];m[q*4+r]=a;}
  gl.viewport(0,0,cv.width,cv.height);gl.clearColor(.02,.015,.01,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);const pr=GLV.prog,U=nme=>gl.getUniformLocation(pr,nme);
  gl.uniformMatrix4fv(U("m"),false,m);gl.uniform3f(U("e"),ex,.5,ez);gl.uniform1f(U("time"),now/1000);gl.uniform1f(U("deep"),dep>=2?1:0);gl.uniform1f(U("hue"),(dep*.13)%1);gl.uniform1f(U("dark"),labDark());
  const bind=(buf,data,dyn)=>{gl.bindBuffer(gl.ARRAY_BUFFER,buf);if(data)gl.bufferData(gl.ARRAY_BUFFER,data,dyn?gl.DYNAMIC_DRAW:gl.STATIC_DRAW);const p=gl.getAttribLocation(pr,"p"),a=gl.getAttribLocation(pr,"a");gl.enableVertexAttribArray(p);gl.enableVertexAttribArray(a);gl.vertexAttribPointer(p,3,gl.FLOAT,false,24,0);gl.vertexAttribPointer(a,3,gl.FLOAT,false,24,12);};
  const gk=key+"|"+(s.dr||"")+"|"+(s.sc||""),geo=glGeo(gk,M);if(GLV.geoKey!==gk){bind(GLV.buf,geo.data);GLV.geoKey=gk;}else bind(GLV.buf);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,glTex("w"+key,M.tex));gl.uniform1i(U("t"),0);gl.drawArrays(gl.TRIANGLES,0,geo.n);
  const es=labEnts(i,M,s,dep).filter(e=>!(e.x===s.x&&e.y===s.y)).map(e=>({e,d:(e.x+.5-ex)**2+(e.y+.5-ez)**2})).filter(q=>q.d<64).sort((a,b)=>b.d-a.d);
  es.forEach(({e})=>{const big=e.mon||e.k!=null,h=big?.82:.5,w=h,cx=e.x+.5,cz=e.y+.5,rx=co*w/2,rz=si*w/2,y0=big?.04:.06,P4=[[cx-rx,y0,cz-rz],[cx+rx,y0,cz+rz],[cx+rx,y0+h,cz+rz],[cx-rx,y0+h,cz-rz]],uv=[[0,0],[1,0],[1,1],[0,1]],d=[];
    [0,1,2,0,2,3].forEach(k=>d.push(P4[k][0],P4[k][1],P4[k][2],uv[k][0],uv[k][1],3));bind(GLV.bb,new Float32Array(d),true);
    const tk=e.pid?"p"+e.pid+e.pst:"e"+e.icon;gl.bindTexture(gl.TEXTURE_2D,glTex(tk,e.pid?portrait(e.pid,e.pst,128):emoCv(e.icon)));gl.drawArrays(gl.TRIANGLES,0,6);});
  GLV.raf=requestAnimationFrame(glFrame);}
function glStart(){const cv=$("lgl");if(!cv)return false;try{if(GLV.cv!==cv){if(!glInit(cv))return false;}}catch(e){GLV.gl=null;return false;}if(!GLV.raf)GLV.raf=requestAnimationFrame(glFrame);return true;}
function nPts(id){const e=$("npt");if(!e)return;e.innerHTML="";["X","trans-X","post-X"].forEach((n,k)=>{const f=document.createElement("figure");f.style.margin="0";f.style.textAlign="center";const c=document.createElement("canvas");c.width=c.height=128;c.style.cssText="width:104px;height:104px;background:#0d0b09;border:1px solid var(--line);border-radius:8px";c.getContext("2d").drawImage(portrait(id,k,128),0,0);const cap=document.createElement("figcaption");cap.className="mut";cap.textContent=n;f.appendChild(c);f.appendChild(cap);e.appendChild(f);});}

