/* ---------- minis & map ---------- */
const GW=24,GH=16,CS=40;let sel=-1,ter=null;
function rFi(){$("s-fi").innerHTML=`<div class="card noprint"><h2>${t("map")}</h2>
  <div class="row"><input id="kn" placeholder="${t("name")}" maxlength="20"><select id="kk"><option value="hero">${t("hero")}</option><option value="foe">${t("foe")}</option><option value="boss">${t("boss")}</option></select>
  <button class="pri" ${HND.c("addK()")}>${t("add")}</button><button ${HND.c("heroes()")}>${t("fromEv")}</button>
  <button ${HND.c("S.mapSeed=Math.floor(Math.random()*1e9);ter=null;save();draw()")}>${t("newmap")}</button><button ${HND.c("S.fog=!S.fog;save();draw()")}>🌫 ${L(["Ceață de război","Fog of war"])}</button><button ${HND.c("S.hexmap=!S.hexmap;save();draw()")}>⬡ ${L(["Pătrate / hexagoane","Squares / hexagons"])}</button><button ${HND.c("S.tokens=[];sel=-1;save();rFi()")}>${t("clear")}</button></div>
  <canvas id="map" width="${GW*CS}" height="${GH*CS}"></canvas><p class="mut">${t("mapHelp")}</p></div>
  <div class="card"><h2>${t("minis")}</h2><div class="row noprint"><button ${HND.c("pr('fi')")}>${t("print")}</button></div><div class="deck" id="pm"></div></div>`;
  const cv=$("map");if(!mapT)mapLoop();cv.onclick=clickMap;cv.ondblclick=e=>{const i=at(e);if(i>=0){S.tokens.splice(i,1);sel=-1;save();rFi();}};draw();
  const pm=$("pm");S.tokens.forEach(k=>{const d=document.createElement("div");d.className="pc";const c=document.createElement("canvas");c.width=130;c.height=260;
    const g=c.getContext("2d");g.fillStyle="#fff";g.fillRect(0,0,130,260);
    g.save();g.translate(65,130);g.rotate(Math.PI);g.translate(-65,-130);token(g,65,195,52,k);g.restore();token(g,65,195,52,k);
    g.strokeStyle="#888";g.setLineDash([5,4]);g.beginPath();g.moveTo(0,130);g.lineTo(130,130);g.stroke();
    d.appendChild(c);const b=document.createElement("b");b.textContent=k.n;d.appendChild(b);pm.appendChild(d);});}
function free(){for(let y=0;y<GH;y++)for(let x=0;x<GW;x++)if(!S.tokens.some(k=>k.x===x&&k.y===y))return{x,y};return{x:0,y:0};}
function addK(){const n=$("kn").value.trim()||t($("kk").value);S.tokens.push(Object.assign({n,k:$("kk").value},free()));save();rFi();}
function heroes(){S.players.forEach(p=>{if(!S.tokens.some(k=>k.n===p.n))S.tokens.push(Object.assign({n:p.n,k:"hero"},free()));});
  if(!S.tokens.some(k=>k.k==="boss"))S.tokens.push({n:"Varkas",k:"boss",x:GW-3,y:Math.floor(GH/2)});save();rFi();}
function cell(e){const cv=$("map"),r=cv.getBoundingClientRect(),px=(e.clientX-r.left)/r.width*GW*CS,py=(e.clientY-r.top)/r.height*GH*CS;if(!S.hexmap)return{x:Math.min(GW-1,Math.floor(px/CS)),y:Math.min(GH-1,Math.floor(py/CS))};let b={x:0,y:0},bd=1e9;for(let y=0;y<MROWS;y++)for(let x=0;x<GW;x++){const c=mapC(x,y),d=(c[0]-px)**2+(c[1]-py)**2;if(d<bd){bd=d;b={x,y};}}return b;}
function at(e){const c=cell(e);return S.tokens.findIndex(k=>k.x===c.x&&k.y===c.y);}
function clickMap(e){const i=at(e),c=cell(e);if(i>=0)sel=sel===i?-1:i;else if(sel>=0){S.tokens[sel].x=c.x;S.tokens[sel].y=c.y;sel=-1;save();}draw();}
function draw(){const cv=$("map");if(!cv)return;const g=cv.getContext("2d");
  if(!ter){ter=document.createElement("canvas");ter.width=GW*CS/2;ter.height=GH*CS/2;terrain(ter,S.mapSeed);}
  g.imageSmoothingEnabled=true;g.drawImage(ter,0,0,cv.width,cv.height);
  mapWater(g);mapGrid(g);
  const hs=S.tokens.filter(k=>k.k==="hero"),vis=(x,y)=>!S.fog||hs.some(k=>(k.x-x)**2+(k.y-y)**2<=20.5);
  if(S.fog){g.fillStyle="rgba(8,7,6,.9)";for(let y=0;y<GH;y++)for(let x=0;x<GW;x++)if(!vis(x,y))g.fillRect(x*CS,y*CS,CS,CS);}
  S.tokens.forEach((k,i)=>{if(!vis(k.x,k.y)&&k.k!=="hero")return;const[x,y]=mapC(k.x,k.y);token(g,x,y,S.hexmap?MR*.8:CS*.44,k,i===sel);
    g.font="bold 11px sans-serif";const w=g.measureText(k.n).width+6;g.fillStyle="rgba(0,0,0,.85)";g.fillRect(x-w/2,y+CS*.44-2,w,13);g.fillStyle="#fff";g.textAlign="center";g.fillText(k.n,x,y+CS*.44+8);g.textAlign="start";});}

