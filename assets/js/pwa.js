/* ===========================================================
   SBS — PWA glue: service-worker registration + install banner
   =========================================================== */
(function(){
/* ---- register service worker (offline / installable) ---- */
if("serviceWorker" in navigator && navigator.serviceWorker){
  window.addEventListener("load", ()=>{
    navigator.serviceWorker.register("./sw.js").catch(err=>{
      console.warn("SW registration failed:", err);
    });
  });
}

/* ---- install (Add to Home Screen) ---- */
const bar  = document.getElementById("installbar");
if(bar){
  const goBtn = bar.querySelector(".ib-go");
  const xBtn  = bar.querySelector(".ib-x");
  const DISMISS_KEY = "sbs.install.dismissed";
  let deferred = null;

  function hide(){ bar.classList.remove("show"); }
  function show(){
    if(localStorage.getItem(DISMISS_KEY)) return;
    bar.classList.add("show");
  }

  window.addEventListener("beforeinstallprompt", e=>{
    e.preventDefault();
    deferred = e;
    show();
  });

  goBtn && goBtn.addEventListener("click", async ()=>{
    hide();
    if(!deferred) return;
    deferred.prompt();
    try{ await deferred.userChoice; }catch(_){}
    deferred = null;
  });

  xBtn && xBtn.addEventListener("click", ()=>{
    hide();
    try{ localStorage.setItem(DISMISS_KEY, "1"); }catch(_){}
  });

  window.addEventListener("appinstalled", ()=>{
    hide();
    window.SBS && window.SBS.toast("App instalado!");
  });
}
})();
