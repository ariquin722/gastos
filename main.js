if("serviceWorker" in navigator)navigator.serviceWorker.register("sw.js").catch(()=>{});
theme();applyRec();render();lensLoop(80);addEventListener("resize",()=>lensLoop(80));
if(!S.welcomed){if(Object.keys(S.gastos).length||Object.keys(S.metas).length||S.def){S.welcomed=1;save();showNews()}else{S.seenV=VER;save();welcome(0)}}else showNews();
