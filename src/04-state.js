/* ---------- state ---------- */
let S={lang:"ro",tier:1,players:[],dms:[],tables:[],alert:0,dmg:0,act:0,tour:{p:[],rounds:[]},tokens:[],mapSeed:7,tab:"ev",fs:16,hc:false};
try{const s=localStorage.getItem("comandor");if(s)S=Object.assign(S,JSON.parse(s));}catch(e){}
function save(){try{localStorage.setItem("comandor",JSON.stringify(S));}catch(e){}}

