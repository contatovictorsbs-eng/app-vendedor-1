/* ===========================================================
   SBS — Aparência (personalização)
   Pure-JS replacement for the design-tool "Tweaks" panel.
   Persists to localStorage and applies via CSS vars + attrs.
   Exposed as window.Theme.
   =========================================================== */
(function(){
const KEY = "sbs.theme.v1";

const DEFAULTS = {
  brand: "#174D2F",
  accent: "#6FA331",
  radius: 22,
  homeLayout: "grid",
  font: "Plus Jakarta Sans",
};

const BRANDS  = ["#174D2F","#0F3A22","#1B5E5A","#2E3A1F"];
const ACCENTS = ["#6FA331","#86b94e","#3DA35D","#C8A21E"];

const FONTS = {
  "Plus Jakarta Sans": '"Plus Jakarta Sans", system-ui, -apple-system, sans-serif',
  "DM Sans":           '"DM Sans", system-ui, -apple-system, sans-serif',
  "Manrope":           '"Manrope", system-ui, -apple-system, sans-serif',
};

/* Alternative fonts (DM Sans / Manrope) are loaded on demand. Plus Jakarta
   Sans is self-hosted, so the default works fully offline. */
let altFontsLoaded = false;
function loadAltFonts(){
  if(altFontsLoaded) return;
  altFontsLoaded = true;
  const l = document.createElement("link");
  l.rel = "stylesheet";
  l.href = "https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700;800&family=Manrope:wght@400;500;700;800&display=swap";
  document.head.appendChild(l);
}

function read(){
  try{ return Object.assign({}, DEFAULTS, JSON.parse(localStorage.getItem(KEY)||"{}")); }
  catch(_){ return Object.assign({}, DEFAULTS); }
}
function write(t){
  try{ localStorage.setItem(KEY, JSON.stringify(t)); }catch(_){}
}

let state = read();

function apply(t){
  const r = document.documentElement.style;
  r.setProperty("--brand", t.brand);
  r.setProperty("--accent", t.accent);
  r.setProperty("--radius", t.radius + "px");
  r.setProperty("--radius-sm", Math.max(8, t.radius - 8) + "px");
  r.setProperty("--font", FONTS[t.font] || FONTS["Plus Jakarta Sans"]);
  if(t.font !== "Plus Jakarta Sans") loadAltFonts();
  const dev = document.getElementById("device");
  if(dev) dev.setAttribute("data-home", t.homeLayout);
  const meta = document.querySelector('meta[name="theme-color"]');
  if(meta) meta.content = t.brand;
}

function set(patch){
  state = Object.assign({}, state, patch);
  write(state);
  apply(state);
}

/* ---- Aparência block for the Configurações screen ---- */
function controlsHTML(){
  const t = state;
  const sw = (val, opt) => `<button class="ap-sw ${opt===val?'on':''}" style="background:${opt}" data-color="${opt}" aria-label="${opt}"><span class="ap-check"><i data-lucide="check"></i></span></button>`;
  return `
  <div class="section-title" style="margin-top:4px">Aparência</div>
  <div class="appearance" id="ap">
    <div class="ap-group" data-set="brand">
      <div class="ap-label"><span>Cor do cabeçalho</span></div>
      <div class="ap-swatches">${BRANDS.map(c=>sw(t.brand,c)).join("")}</div>
    </div>
    <div class="ap-group" data-set="accent">
      <div class="ap-label"><span>Cor de destaque</span></div>
      <div class="ap-swatches">${ACCENTS.map(c=>sw(t.accent,c)).join("")}</div>
    </div>
    <div class="ap-group">
      <div class="ap-label"><span>Fonte</span></div>
      <select class="ap-select" id="ap-font">
        ${Object.keys(FONTS).map(f=>`<option ${f===t.font?'selected':''}>${f}</option>`).join("")}
      </select>
    </div>
    <div class="ap-group">
      <div class="ap-label"><span>Atalhos da Home</span></div>
      <div class="ap-seg" id="ap-layout">
        <button class="${t.homeLayout==='grid'?'on':''}" data-layout="grid"><i data-lucide="layout-grid"></i>Grade</button>
        <button class="${t.homeLayout==='list'?'on':''}" data-layout="list"><i data-lucide="list"></i>Lista</button>
      </div>
    </div>
    <div class="ap-group">
      <div class="ap-label"><span>Arredondamento</span><span class="ap-val" id="ap-radius-val">${t.radius}px</span></div>
      <input type="range" class="ap-range" id="ap-radius" min="8" max="30" step="2" value="${t.radius}">
    </div>
    <button class="ap-reset" id="ap-reset"><i data-lucide="rotate-ccw" style="width:13px;height:13px;vertical-align:-2px"></i> Restaurar padrão</button>
  </div>`;
}

function mountControls(root){
  // color swatches
  root.querySelectorAll("#ap .ap-group[data-set]").forEach(group=>{
    const prop = group.dataset.set;
    group.addEventListener("click", e=>{
      const b = e.target.closest(".ap-sw"); if(!b) return;
      group.querySelectorAll(".ap-sw").forEach(s=>s.classList.remove("on"));
      b.classList.add("on");
      set({ [prop]: b.dataset.color });
    });
  });
  // font
  const fontSel = root.querySelector("#ap-font");
  fontSel && fontSel.addEventListener("change", ()=> set({ font: fontSel.value }));
  // layout
  const seg = root.querySelector("#ap-layout");
  seg && seg.addEventListener("click", e=>{
    const b = e.target.closest("button"); if(!b) return;
    seg.querySelectorAll("button").forEach(x=>x.classList.remove("on"));
    b.classList.add("on");
    set({ homeLayout: b.dataset.layout });
  });
  // radius
  const range = root.querySelector("#ap-radius");
  const rval  = root.querySelector("#ap-radius-val");
  range && range.addEventListener("input", ()=>{
    const v = Number(range.value);
    rval.textContent = v + "px";
    set({ radius: v });
  });
  // reset
  const reset = root.querySelector("#ap-reset");
  reset && reset.addEventListener("click", ()=>{
    state = Object.assign({}, DEFAULTS);
    write(state); apply(state);
    window.SBS && window.SBS.go("config");
    window.SBS && window.SBS.toast("Aparência restaurada");
  });
}

window.Theme = { apply: ()=>apply(state), get: ()=>state, controlsHTML, mountControls };

// apply persisted theme immediately (before first render)
apply(state);
})();
