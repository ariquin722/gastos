document.addEventListener("click",e=>{
 if(e.target.id==="modal"){const sh=e.target.querySelector(".sheet");if(sh&&!sh.dataset.nd&&!dirty())closeAnim();return}
 const t=e.target.closest("button,[data-go],[data-edit],[data-cedit],[data-redit],[data-tedit]");if(!t)return;const d=t.dataset;
 if(d.m){if(d.m==="x"){if(M&&M.back){const f=M.back;M={};f();return}closeAnim();return}if(d.m==="a"){const a=parseFloat($("amt").value.replace(",","."));if(!a)return;const dv=$("dt").value,t=dv&&dv!==dstr(Date.now())?new Date(dv+"T12:00").getTime():Date.now(),k=mk(new Date(t)),p0=ctrl(k),id=t+Math.random().toString(36).slice(2,6);if(ty==="g"&&pl>1){const per=Math.floor(a/pl*100)/100,base=new Date(t);for(let q=0;q<pl;q++){const dd=new Date(base.getFullYear(),base.getMonth()+q,1),ld=new Date(dd.getFullYear(),dd.getMonth()+1,0).getDate();dd.setDate(Math.min(base.getDate(),ld));dd.setHours(12);put(mk(dd),{id:id+"-"+q,a:q===pl-1?Math.round((a-per*(pl-1))*100)/100:per,c:cat,i:0,x:ex?1:0,n:$("note").value.trim(),tg:$("tag").value.trim().toLowerCase().replace(/^#/,""),t:dd.getTime(),pl:{g:id,i:q+1,n:pl}})}}else put(k,{id,a:Math.round(a*100)/100,c:ty==="g"?cat:"",i:ty==="i"?1:0,x:ty==="g"&&ex?1:0,n:$("note").value.trim(),tg:$("tag").value.trim().toLowerCase().replace(/^#/,""),t});save();after(k,pl>1&&ty==="g"?id+"-0":id,p0);if(last)last.grp=pl>1&&ty==="g"?id:null;if(pl>1&&ty==="g")toast("Repartido en "+pl+" meses",1)}
  if(d.m==="s"){M.sv();if(M.then){const f=M.then;M={};f();return}}if(d.m==="d")M.del();closeAnim();render();return}
 if(d.ty){ty=d.ty;openAdd()}else if(d.cat){cat=d.cat;openAdd()}
 else if(d.q){const v=(parseFloat($("amt").value.replace(",","."))||0)+ +d.q;$("amt").value=String(Math.round(v*100)/100).replace(".",",")}
 else if(d.tab){if(Date.now()-dragEnd<500)return;tab=d.tab;det=null;render();scrollTo(0,0)}
 else if(d.th){S.th=d.th;theme();save();render()}
 else if(d.ac){S.ac=d.ac;theme();save();render()}
 else if(d.cur){S.cur=d.cur;save();render()}
 else if(d.go){det=d.go;render();scrollTo(0,0)}
 else if(d.edit){if(Date.now()-swEnd<450)return;const[k,i]=d.edit.split("|");editEntry(k,+i)}
 else if(d.cedit)editCat(d.cedit)
 else if(d.redit)editRec(d.redit)
 else if(d.kk!==undefined){const a=$("amt");let v=a.value;if(d.kk==="b")v=v.slice(0,-1);else if(d.kk===","){if(!v.includes(","))v=(v||"0")+","}else{const p=v.split(",");if(p.length<2?p[0].length<7:p[1].length<2)v+=d.kk}a.value=v}
 else if(d.more!==undefined){openMore()}
 else if(d.del){const[k,i]=d.del.split("|");delEntry(k,+i)}
 else if(d.act==="undoDel"){if(lastDel){const{k,g,trip}=lastDel;put(k,g);if(trip)S.trips.push(trip);save();lastDel=null;$("toast").className="";render()}}
 else if(d.act==="rm"){if(Date.now()-swt<400)return;setSw("rm",S.rm?0:1,t)}
 else if(d.tg!==undefined&&$("tag")){$("tag").value=d.tg}
 else if(d.yr){ry+=+d.yr;render()}
 else if(d.gadd)aportar(d.gadd)
 else if(d.gedit)editGoal(d.gedit)
 else if(d.act==="undo"){if(last){S.gastos[last.k]=list(last.k).filter(x=>x.id!==last.id);if(last.grp)Object.keys(S.gastos).forEach(kk=>{S.gastos[kk]=S.gastos[kk].filter(x=>!x.pl||x.pl.g!==last.grp)});save();last=null;$("toast").className="";render()}}
 else if(d.act==="seen"){S.seen=prevKey(now);save();render()}
 else if(d.act==="ex"){if(Date.now()-swt<400)return;setSw("ex",!ex,t)}
 else if(d.mv){mv=d.mv;render()}
 else if(d.vy){vy+=+d.vy;render()}
 else if(d.tedit)editTrip(d.tedit)
 else if(d.act==="settings"){prevTab=tab==="aj"?prevTab:tab;tab="aj";det=null;render();scrollTo(0,0)}
 else if(d.act==="closeSet"){tab=prevTab||"hoy";render();scrollTo(0,0)}
 else if(d.act==="newcatq"){stashAdd();editCat(null,1)}
 else if(d.act==="catmore")catPicker()
 else if(d.act==="pickback")openAdd()
 else if(d.pick){cat=d.pick;openAdd()}
 else if(d.act==="start")editStart()
 else if(d.act==="adjust")editAdjust()
 else if(d.act==="news")showNews(1)
 else if(d.pl){pl=+d.pl;openAdd()}
 else if(d.act==="budget")editBudget()
 else if(d.act==="pot")editPot()
 else if(d.act==="newtrip")editTrip()
 else if(d.w){if(d.w==="next")welcome(wi+1);else{if(d.w==="done"&&$("wm")){const n=parseFloat(($("wm").value||"").replace(",","."));if(n>0)S.def=n}S.welcomed=1;S.seenV=VER;DECK=null;save();close();render()}}
 else if(d.wedit)editWish(d.wedit)
 else if(d.wbuy)buyWish(d.wbuy)
 else if(d.act==="newwish")editWish()
 else if(d.act==="lg"){if(Date.now()-swt<400)return;setSw("lg",S.nolg?1:0,t)}
 else if(d.act==="welcome"){DECK=null;welcome(0)}
 else if(d.act==="newgoal")editGoal()
 else if(d.act==="add")openAdd()
 else if(d.act==="newcat")editCat()
 else if(d.act==="newrec")editRec()
 else if(d.act==="back"){det=null;render()}
 else if(d.act==="meta")editMeta(d.k)
 else if(d.act==="defmeta")editMeta()
});
document.addEventListener("input",e=>{if(e.target.id==="q"){q=e.target.value;$("res").innerHTML=res()}});
document.addEventListener("change",e=>{if(e.target.id==="qc"){qc=e.target.value;$("res").innerHTML=res()}});
