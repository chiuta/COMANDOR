/* ---------- harta de figurine: hexagoane și apă animată ---------- */
const MR=CS*GW/(1.5*(GW-1)+2),MH=Math.sqrt(3)*MR,MROWS=Math.floor((GH*CS-MH/2)/MH);let terH=null,mapT=0;
const mapC=(x,y)=>S.hexmap?[MR*(1.5*x+1),MH*(Math.min(y,MROWS-1)+.5+(x&1)*.5)]:[x*CS+CS/2,y*CS+CS/2];
function mapLoop(){mapT=0;if(S.tab!=="fi"||!$("map"))return;draw();mapT=setTimeout(()=>requestAnimationFrame(mapLoop),130);}
function mapWater(g){if(!terH||terH.s!==S.mapSeed)terH={s:S.mapSeed,p:plasma(7,S.mapSeed)};const{m,N}=terH.p,t=performance.now()/600;g.strokeStyle="rgba(190,225,255,.33)";g.lineWidth=1.2;
  for(let y=0;y<GH;y++)for(let x=0;x<GW;x++){const v=m[Math.floor((y+.5)/GH*(N-1))*N+Math.floor((x+.5)/GW*(N-1))];if(v>=.3)continue;const cx=x*CS,cy=y*CS;g.beginPath();for(let k=0;k<2;k++){const yy=cy+CS*(.35+k*.35);g.moveTo(cx+4,yy+Math.sin(t+x*.9+y*.6+k)*3);g.quadraticCurveTo(cx+CS/2,yy+Math.sin(t+x*.9+y*.6+k+1.6)*5,cx+CS-4,yy+Math.sin(t+x*.9+y*.6+k+3.1)*3);}g.stroke();}}
function mapGrid(g){g.strokeStyle="rgba(255,255,255,.22)";g.lineWidth=1;g.beginPath();if(S.hexmap){for(let y=0;y<MROWS;y++)for(let x=0;x<GW;x++){const[cx,cy]=mapC(x,y);for(let k=0;k<=6;k++){const px=cx+Math.cos(k*Math.PI/3)*MR,py=cy+Math.sin(k*Math.PI/3)*MR;k?g.lineTo(px,py):g.moveTo(px,py);}}}
  else{for(let x=0;x<=GW;x++){g.moveTo(x*CS,0);g.lineTo(x*CS,GH*CS);}for(let y=0;y<=GH;y++){g.moveTo(0,y*CS);g.lineTo(GW*CS,y*CS);}}g.stroke();}
