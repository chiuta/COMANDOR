/* ---------- state ---------- */
let S={lang:"ro",tier:1,players:[],dms:[],tables:[],alert:0,dmg:0,act:0,tour:{p:[],rounds:[]},tokens:[],mapSeed:7,tab:"ev",fs:16,hc:false};
try{const s=localStorage.getItem("comandor");if(s)S=Object.assign(S,JSON.parse(s));}catch(e){}
/* tipuri de bază ale stării: o stare coruptă (localStorage, copie, cod de sincronizare) nu trebuie să blocheze aplicația */
function coerceS(){for(const k of ["players","dms","tables","tokens"])if(!Array.isArray(S[k]))S[k]=[];for(const k of ["tour","pr","cust","sp"])if(S[k]!=null&&(typeof S[k]!=="object"||Array.isArray(S[k])))delete S[k];if(!S.tour)S.tour={p:[],rounds:[]};}
function save(){try{localStorage.setItem("comandor",JSON.stringify(S));}catch(e){}}

