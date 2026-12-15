const KEY="gastos_v1",$=id=>document.getElementById(id);
const D={comida:["🍔","Comida","",0],ocio:["🎬","Ocio","",0],juegos:["🎮","Videojuegos","",0],viajes:["✈️","Viajes","",0],transporte:["🚗","Transporte","",0],compras:["🛍️","Compras","",0],otros:["📦","Otros","",0]};
const SH=["#166534","#1f9d6b","#4ade80","#86efac","#64748b","#94a3b8","#cbd5e1"];
let S={metas:{},gastos:{}};
try{const r=localStorage.getItem(KEY);if(r)S=JSON.parse(r)}catch(e){}
S.metas=S.metas||{};S.gastos=S.gastos||{};S.cats=S.cats||D;S.goals=S.goals||[];S.wish=S.wish||[];S.trips=S.trips||[];S.pot=S.pot||{};S.ac=S.ac||"verde";S.rec=S.rec||[];S.cur=S.cur||"€";S.th=S.th||"auto";
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const mk=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0");
const now=mk(new Date());
let tab="hoy",det=null,cat="comida",ty="g",q="",qc="",M={};
const eur=n=>n.toLocaleString("es-ES",{minimumFractionDigits:2,maximumFractionDigits:2})+" "+S.cur;
const nombre=(k,y)=>{const[a,m]=k.split("-");return new Date(a,m-1,1).toLocaleDateString("es-ES",{month:"long",...(y?{year:"numeric"}:{})})};
const gc=c=>S.cats[c]||S.cats.otros||D.otros;
const col=c=>"color-mix(in srgb,var(--ac) "+[100,78,60,46,34,25,18][Math.max(0,Object.keys(S.cats).indexOf(c))%7]+"%,transparent)";
let ry=new Date().getFullYear(),last=null;
const P={verde:["#30d158","#0e2019","#1b4d3b","#4fe3a6"],azul:["#0a84ff","#0e1830","#1b3d7a","#7db4ff"],morado:["#bf5af2","#1a1230","#41297a","#b79cff"],rosa:["#ff375f","#2a0f1d","#7a2150","#ff8fc4"],naranja:["#ff9f0a","#2a1b08","#7a4a10","#ffc766"]};
function theme(){const r=document.documentElement,c=P[S.ac]||P.verde;r.setAttribute("data-theme",S.th==="auto"?"":S.th);r.classList.toggle("rm",!!S.rm);r.style.setProperty("--ac",c[0]);r.style.setProperty("--h1",c[1]);r.style.setProperty("--h2",c[2]);r.style.setProperty("--acl",c[3])}
let wi=0;
let mv="m",vy=new Date().getFullYear(),ex=0;
let LG={w:0,h:0,n:0};let mo=0,swEnd=0,lastDel=null;
let swt=0;
let dragEnd=0;
let ly=0;
let prevTab="hoy";
