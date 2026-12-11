/* ---------- v0.39: o stare salvată coruptă nu mai oprește pornirea; copia stricată se păstrează ---------- */
const clean39=clean;
clean=function(){if(S&&Object.getPrototypeOf(S)!==Object.prototype)Object.setPrototypeOf(S,Object.prototype);try{clean39();}catch(e){
  try{localStorage.setItem("comandor-stricat",JSON.stringify(S).slice(0,900000));}catch(x){}
  const lang=typeof S.lang==="string"&&LANGS[S.lang]?S.lang:"ro";
  S={lang:lang,tier:1,players:[],dms:[],tables:[],alert:0,dmg:0,act:0,tour:{p:[],rounds:[]},tokens:[],mapSeed:7,tab:"ev",fs:16,hc:false};
  try{clean39();}catch(y){}}};
/* un cod de sincronizare valid ca JSON, dar fără formă (null, număr), nu mai oprește aplicația */
const syncIn39=syncIn;syncIn=function(){try{return syncIn39();}catch(e){smsg=L(["Cod invalid.","Invalid code."]);try{return rMe();}catch(x){}}};
