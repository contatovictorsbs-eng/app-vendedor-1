/* ===========================================================
   SBS — app shell: router, drawer, bottom nav, toast
   =========================================================== */
(function(){
const D = window.DATA, S = window.Screens;
const screenEl = document.getElementById("screen");
const titleEl  = document.getElementById("ab-title");
const backBtn  = document.getElementById("ab-back");
const menuBtn  = document.getElementById("ab-menu");
const drawer   = document.getElementById("drawer");
const scrim    = document.getElementById("scrim");
const toastEl  = document.getElementById("toast");
const bottomBtns = document.querySelectorAll(".bottomnav button");

let current = "home";
const noBottom = false;

function go(id){
  if(!S[id]) id = "home";
  const sc = S[id];
  current = id;
  // appbar
  titleEl.textContent = sc.title;
  titleEl.classList.toggle("left", !!sc.appbarLeft);
  const isHome = id==="home";
  backBtn.style.display = isHome ? "none" : "grid";
  menuBtn.style.display = isHome ? "grid" : "none";
  // render
  screenEl.innerHTML = sc.render();
  screenEl.scrollTop = 0;
  window.lucide && lucide.createIcons();
  sc.mount && sc.mount(screenEl);
  // bottom nav active
  const map = {home:"home", dashboard:"dashboard", precos:"precos"};
  bottomBtns.forEach(b=>b.classList.toggle("active", b.dataset.tab===map[id]));
  // drawer active
  drawer.querySelectorAll(".menu-item").forEach(m=>m.classList.toggle("active", m.dataset.go===id));
  closeDrawer();
}
window.SBS = { go, toast };

/* ----- delegated navigation ----- */
screenEl.addEventListener("click",e=>{
  const goEl = e.target.closest("[data-go]");
  if(goEl){ go(goEl.dataset.go); return; }
  const tEl = e.target.closest("[data-toast]");
  if(tEl){ toast(tEl.dataset.toast); }
});

backBtn.addEventListener("click",()=>go("home"));

/* ----- drawer ----- */
function openDrawer(){ drawer.classList.add("open"); scrim.classList.add("show"); }
function closeDrawer(){ drawer.classList.remove("open"); scrim.classList.remove("show"); }
menuBtn.addEventListener("click",openDrawer);
scrim.addEventListener("click",closeDrawer);
drawer.addEventListener("click",e=>{ const m=e.target.closest(".menu-item"); if(m) go(m.dataset.go); });

/* ----- bottom nav ----- */
bottomBtns.forEach(b=>b.addEventListener("click",()=>{
  if(b.dataset.tab==="menu") openDrawer(); else go(b.dataset.tab);
}));

/* ----- toast ----- */
let toastT;
function toast(msg){
  toastEl.innerHTML = `<i data-lucide="check-circle-2"></i><span>${msg}</span>`;
  window.lucide && lucide.createIcons();
  toastEl.classList.add("show");
  clearTimeout(toastT);
  toastT = setTimeout(()=>toastEl.classList.remove("show"), 2400);
}

/* ----- build drawer menu ----- */
drawer.querySelector(".drawer-list").innerHTML = D.menu.map(m=>
  `<div class="menu-item" data-go="${m.id}"><i data-lucide="${m.icon}"></i><span>${m.label}</span></div>`).join("");
drawer.querySelector(".dh-name").textContent = D.user.name;
drawer.querySelector(".dh-role").textContent = D.user.role+" · "+D.user.region;
drawer.querySelector(".dh-user .avatar").textContent = D.user.initials;

/* ----- live clock in status bar ----- */
function clock(){
  const d=new Date();
  document.getElementById("sb-time").textContent =
    d.toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"});
}
clock(); setInterval(clock,30000);

window.lucide && lucide.createIcons();
go("home");
})();
