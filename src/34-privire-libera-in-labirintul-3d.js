/* ---------- privire liberă în labirintul 3D ---------- */
function lookBind(cv){let st=null;cv.onpointerdown=e=>{st={x:e.clientX,y:e.clientY,y0:(GLV.look||{y:0}).y,p0:(GLV.look||{p:0}).p,drag:false};};
  cv.onpointermove=e=>{if(!st)return;const dx=e.clientX-st.x,dy=e.clientY-st.y;if(!st.drag&&Math.hypot(dx,dy)<9)return;st.drag=true;GLV.look={y:Math.max(-1.3,Math.min(1.3,st.y0+dx*.006)),p:Math.max(-.9,Math.min(.9,st.p0+dy*.006))};};
  const end=()=>{if(st&&st.drag)GLV.noClick=performance.now();st=null;};cv.onpointerup=end;cv.onpointerleave=end;cv.onpointercancel=end;}

