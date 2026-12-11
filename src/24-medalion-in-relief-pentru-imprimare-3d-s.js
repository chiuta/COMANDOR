/* ---------- medalion în relief pentru imprimare 3D (STL binar, 40 × 40 mm) ---------- */
function stlBlob(id){const N=80,src=portrait(id,2,128),c=document.createElement("canvas");c.width=c.height=N;const g=c.getContext("2d");g.drawImage(src,0,0,N,N);const d=g.getImageData(0,0,N,N).data,mm=40/(N-1);
  const H=(i,j)=>{const o=(j*N+i)*4,a=d[o+3]/255,l=(d[o]+d[o+1]+d[o+2])/765,rim=i<3||j<3||i>N-4||j>N-4;return rim?4:2+a*(.8+l*1.6);},tris=[],T=(a,b,q)=>tris.push(a,b,q),V=(i,j,z)=>[i*mm,(N-1-j)*mm,z];
  for(let j=0;j<N-1;j++)for(let i=0;i<N-1;i++){const a=V(i,j,H(i,j)),b=V(i+1,j,H(i+1,j)),q=V(i+1,j+1,H(i+1,j+1)),e=V(i,j+1,H(i,j+1));T(a,e,b);T(b,e,q);
    const a0=V(i,j,0),b0=V(i+1,j,0),q0=V(i+1,j+1,0),e0=V(i,j+1,0);T(a0,b0,e0);T(b0,q0,e0);}
  for(let i=0;i<N-1;i++){let a=V(i,0,H(i,0)),b=V(i+1,0,H(i+1,0)),a0=V(i,0,0),b0=V(i+1,0,0);T(a,b,a0);T(b,b0,a0);a=V(i,N-1,H(i,N-1));b=V(i+1,N-1,H(i+1,N-1));a0=V(i,N-1,0);b0=V(i+1,N-1,0);T(a,a0,b);T(b,a0,b0);
    a=V(0,i,H(0,i));b=V(0,i+1,H(0,i+1));a0=V(0,i,0);b0=V(0,i+1,0);T(a,a0,b);T(b,a0,b0);a=V(N-1,i,H(N-1,i));b=V(N-1,i+1,H(N-1,i+1));a0=V(N-1,i,0);b0=V(N-1,i+1,0);T(a,b,a0);T(b,b0,a0);}
  const n=tris.length/3,buf=new ArrayBuffer(84+n*50),dv=new DataView(buf);dv.setUint32(80,n,true);let o=84;for(let t=0;t<n;t++){o+=12;for(let v=0;v<3;v++){const q=tris[t*3+v];dv.setFloat32(o,q[0],true);dv.setFloat32(o+4,q[1],true);dv.setFloat32(o+8,q[2],true);o+=12;}o+=2;}
  return new Blob([buf],{type:"model/stl"});}
function stlSave(id){const a=document.createElement("a");a.href=URL.createObjectURL(stlBlob(id));a.download="comandor-"+String(id).replace(/[^\w-]/g,"")+".stl";document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),5000);}
