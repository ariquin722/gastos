const list=k=>S.gastos[k]||[];
const metaOf=k=>S.metas[k]||S.def||0;
const spent=k=>list(k).filter(g=>!g.i).reduce((a,g)=>a+g.a,0);
const inc=k=>list(k).filter(g=>g.i).reduce((a,g)=>a+g.a,0);
const extra=k=>list(k).filter(g=>!g.i&&g.x).reduce((a,g)=>a+g.a,0),ctrl=k=>spent(k)-extra(k);
const byCat=k=>{const o={};list(k).filter(g=>!g.i).forEach(g=>{const c=S.cats[g.c]?g.c:"otros";o[c]=(o[c]||0)+g.a});return Object.entries(o).filter(e=>e[1]>0).sort((a,b)=>b[1]-a[1])};

function put(k,g){(S.gastos[k]=S.gastos[k]||[]).push(g);S.gastos[k].sort((a,b)=>b.t-a.t)}
function applyRec(){const d=new Date();S.rec.forEach(r=>{if(d.getDate()>=r.d&&!list(now).some(g=>g.rid===r.id))put(now,{a:r.a,c:r.i?"":r.c,i:r.i?1:0,n:r.n,rid:r.id,t:new Date(d.getFullYear(),d.getMonth(),r.d,12).getTime()})});save()}
const catOpts=()=>Object.entries(S.cats).map(([k,v])=>[k,v[0]+" "+v[1]]);
const prevKey=k=>{const[y,m]=k.split("-").map(Number);return mk(new Date(y,m-2,1))};
function allTags(){const o={};Object.values(S.gastos).flat().forEach(g=>{if(g.tg)o[g.tg]=(o[g.tg]||0)+1});return Object.keys(o).sort((a,b)=>o[b]-o[a])}
const potOf=y=>S.pot[y]||S.potDef||0,tripSp=y=>S.trips.filter(t=>t.f.slice(0,4)==y).reduce((a,t)=>a+t.a,0);
const dropTrip=id=>Object.keys(S.gastos).forEach(k=>{S.gastos[k]=S.gastos[k].filter(g=>g.tr!==id)});
function syncTrip(t){dropTrip(t.id);const d=new Date(t.f+"T12:00");put(mk(d),{id:"tr"+t.id,tr:t.id,a:t.a,c:S.cats.viajes?"viajes":"otros",i:0,x:1,n:"Viaje a "+t.n,t:d.getTime()})}
function delEntry(k,i){const g=list(k)[i];if(!g)return;let trip=null;if(g.tr){trip=S.trips.find(t=>t.id===g.tr)||null;S.trips=S.trips.filter(t=>t.id!==g.tr)}S.gastos[k].splice(i,1);lastDel={k,g,trip};save();render();toast("Movimiento borrado",2)}
function repSum(){return Object.values(S.cats).reduce((a,c)=>a+(c[3]||0),0)}
const catC=(k,c)=>list(k).filter(g=>!g.i&&!g.x&&(S.cats[g.c]?g.c:"otros")===c).reduce((a,g)=>a+g.a,0);
const counted=k=>!S.start||k>=S.start;
function accRaw(){let a=0;Object.keys(S.gastos).forEach(k=>{if(counted(k)&&inc(k)>0)a+=inc(k)-spent(k)});return a}
