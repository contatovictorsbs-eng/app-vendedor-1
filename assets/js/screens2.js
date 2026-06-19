/* ===========================================================
   SBS — screens part 2 (interactive: preços, comissão, forms…)
   =========================================================== */
(function(){
const D = window.DATA;
const S = window.Screens;
const sampleNote = `<div class="note"><i data-lucide="info"></i><span>Conteúdo de exemplo. Os dados oficiais serão integrados ao ERP da SBS.</span></div>`;

/* ---------------- TABELA DE PREÇOS ---------------- */
S.precos = {
  title: "Tabela de Preços",
  render(){
    const f = D.filtros;
    return `
    <div class="search"><i data-lucide="search"></i><input id="px-q" placeholder="Buscar produto..."></div>
    <div class="section-title" style="margin-top:6px">Cultura</div>
    <div class="chips" id="px-cultura">${f.cultura.map((c,i)=>`<button class="chip ${i===0?'on':''}" data-v="${c}">${c}</button>`).join("")}</div>
    <div class="field-2" style="margin-top:14px">
      <div class="field" style="margin:0"><label>Categoria</label><select id="px-cat">${f.categoria.map(c=>`<option>${c}</option>`).join("")}</select></div>
      <div class="field" style="margin:0"><label>Marca</label><select id="px-marca">${f.marca.map(c=>`<option>${c}</option>`).join("")}</select></div>
    </div>
    <div class="row-between" style="margin:18px 4px 10px"><span class="section-title" style="margin:0">Resultados</span><span class="muted" id="px-count" style="font-size:12px;font-weight:700"></span></div>
    <div id="px-list" class="stack"></div>`;
  },
  mount(root){
    const dispLabel = {alta:"Alta", media:"Média", baixa:"Baixa"};
    function draw(){
      const cult = root.querySelector("#px-cultura .chip.on").dataset.v;
      const cat = root.querySelector("#px-cat").value;
      const marca = root.querySelector("#px-marca").value;
      const q = root.querySelector("#px-q").value.toLowerCase();
      const res = D.precos.filter(p=>
        (cult==="Todas"||p.cultura===cult) &&
        (cat==="Todas"||p.categoria===cat) &&
        (marca==="Todas"||p.marca===marca) &&
        (!q || p.produto.toLowerCase().includes(q)));
      root.querySelector("#px-count").textContent = res.length+" itens";
      root.querySelector("#px-list").innerHTML = res.length? res.map(p=>`
        <div class="price">
          <div class="pinfo">
            <div class="pname">${p.produto}</div>
            <div class="pmeta"><span>${p.cultura}</span>·<span>${p.marca}</span>·<span>${p.unidade}</span>
              ${p.campanha?`<span class="badge b-brand"><i data-lucide="megaphone"></i>${p.campanha}</span>`:""}</div>
          </div>
          <div class="pprice"><b>${p.preco}</b><div style="margin-top:5px"><span class="disp ${p.disp}">${dispLabel[p.disp]}</span></div></div>
        </div>`).join("") : `<div class="card" style="text-align:center;color:var(--muted)">Nenhum produto encontrado.</div>`;
      window.lucide&&lucide.createIcons();
    }
    root.querySelector("#px-cultura").addEventListener("click",e=>{
      const b=e.target.closest(".chip"); if(!b)return;
      root.querySelectorAll("#px-cultura .chip").forEach(c=>c.classList.remove("on"));
      b.classList.add("on"); draw();
    });
    root.querySelector("#px-cat").addEventListener("change",draw);
    root.querySelector("#px-marca").addEventListener("change",draw);
    root.querySelector("#px-q").addEventListener("input",draw);
    draw();
  }
};

/* ---------------- CAMPANHAS ---------------- */
S.campanhas = {
  title: "Campanhas Vigentes",
  render(){ return `
    <div class="section-title" style="margin-top:6px">3 campanhas ativas</div>
    ${D.campanhas.map(c=>`
      <div class="camp">
        <div class="camp-top ${c.cor}">
          <div class="row-between"><div class="camp-name">${c.nome}</div>
            <span class="badge ${c.status==='Ativa'?'b-good':'b-muted'}" style="background:rgba(255,255,255,.2);color:#fff">${c.status}</span></div>
          <div class="camp-vig"><i data-lucide="calendar" style="width:13px;height:13px;vertical-align:-2px"></i> ${c.vigencia}</div>
        </div>
        <div class="camp-body">
          <div class="cb-row"><i data-lucide="package"></i><div><div class="cbl">Produtos</div><div class="cbv">${c.produtos}</div></div></div>
          <div class="cb-row"><i data-lucide="gift"></i><div><div class="cbl">Benefício</div><div class="cbv">${c.beneficio}</div></div></div>
          <div class="cb-row"><i data-lucide="trophy"></i><div><div class="cbl">Bonificação</div><div class="cbv">${c.bonus}</div></div></div>
        </div>
      </div>`).join("")}
    ${sampleNote}`;
  }
};

/* ---------------- TREINAMENTOS ---------------- */
S.treinamentos = {
  title: "Treinamentos",
  render(){ return `
    <div class="card" style="background:linear-gradient(150deg,var(--green-800),var(--green-600));color:#fff">
      <div class="row-between"><div><div style="font-weight:800;font-size:16px">Plataforma Green Mobile</div>
        <div style="font-size:12.5px;opacity:.88;margin-top:3px">Sua trilha de capacitação SBS</div></div>
        <span class="kic" style="background:rgba(255,255,255,.18);color:#fff"><i data-lucide="graduation-cap"></i></span></div>
      <div class="progress" style="margin-top:14px;background:rgba(255,255,255,.25)"><span style="width:54%;background:#fff"></span></div>
      <div style="font-size:12px;opacity:.9;margin-top:8px">20 de 35 módulos concluídos · 54%</div>
    </div>
    <div class="section-title">Categorias</div>
    ${D.treinamentos.map(t=>`
      <div class="train">
        <span class="t-ic"><i data-lucide="${t.icon}"></i></span>
        <div class="t-info">
          <div class="t-name">${t.cat}</div>
          <div class="t-meta">${t.done}/${t.itens} módulos · ${t.hr}</div>
          <div class="progress"><span style="width:${Math.round(t.done/t.itens*100)}%"></span></div>
        </div>
        <i data-lucide="chevron-right" style="color:var(--muted);width:20px"></i>
      </div>`).join("")}
    <button class="btn ghost" data-toast="Abrindo a plataforma Green Mobile..." style="margin-top:6px"><i data-lucide="external-link"></i> Abrir plataforma de treinamentos</button>
    <div class="note" style="margin-top:12px"><i data-lucide="info"></i><span>A medição de treinamentos é integrada a uma plataforma externa (Green Mobile / LMS).</span></div>`;
  }
};

/* ---------------- MATERIAIS TÉCNICOS ---------------- */
S.materiais = {
  title: "Materiais Técnicos",
  render(){ return `
    <div class="search"><i data-lucide="search"></i><input placeholder="Buscar catálogos, fichas..."></div>
    <div class="section-title" style="margin-top:6px">Biblioteca</div>
    ${D.materiais.map(m=>`
      <div class="mat" data-toast="Baixando: ${m.nome}">
        <span class="m-ic"><i data-lucide="${m.icon}"></i></span>
        <div class="m-info"><div class="m-name">${m.nome}</div><div class="m-meta">${m.tipo} · ${m.meta}</div></div>
        <span class="m-dl"><i data-lucide="download"></i></span>
      </div>`).join("")}`;
  }
};

/* ---------------- COMISSÃO (simulador) ---------------- */
S.comissao = {
  title: "Simulador de Comissão",
  render(){ return `
    <div class="field">
      <label>Valor do pedido</label>
      <input id="cm-val" inputmode="numeric" value="150.000" >
      <div class="hint">Valor total da nota (R$)</div>
    </div>
    <div class="field">
      <label>Percentual de desconto: <span id="cm-dlabel" style="color:var(--accent)">0%</span></label>
      <input id="cm-desc" class="range" type="range" min="0" max="10" step="0.5" value="0">
      <div class="row-between"><span class="hint" style="margin:0">0%</span><span class="hint" style="margin:0">10% (alçada máx.)</span></div>
    </div>
    <div class="sim-result">
      <div style="font-weight:800;font-size:15px">Comissão prevista</div>
      <div class="sr-grid">
        <div class="sr-box"><div class="sr-l">% de comissão</div><div class="sr-v" id="cm-pct">2,00%</div></div>
        <div class="sr-box"><div class="sr-l">Valor estimado</div><div class="sr-v" id="cm-money">R$ 3.000</div></div>
      </div>
      <div class="sr-big" id="cm-base" style="margin-top:12px"></div>
    </div>
    <div class="card" style="margin-top:14px">
      <div style="font-weight:800;font-size:14px;margin-bottom:8px">Como é calculada</div>
      <ul class="doc-list">
        <li><i data-lucide="check"></i><span>Comissão base de <b>2,0%</b> sobre o valor líquido.</span></li>
        <li><i data-lucide="check"></i><span>Cada 1% de desconto reduz <b>0,15 p.p.</b> da comissão.</span></li>
        <li><i data-lucide="check"></i><span>Comissão mínima garantida de <b>0,5%</b>.</span></li>
      </ul>
    </div>
    <div class="note" style="margin-top:12px"><i data-lucide="info"></i><span>Modelo ilustrativo. As regras reais de comissão serão configuradas pela área comercial.</span></div>`;
  },
  mount(root){
    const parseV = s => parseFloat(String(s).replace(/\./g,"").replace(",","."))||0;
    const fmt = n => n.toLocaleString("pt-BR",{maximumFractionDigits:0});
    function calc(){
      const val = parseV(root.querySelector("#cm-val").value);
      const desc = parseFloat(root.querySelector("#cm-desc").value);
      root.querySelector("#cm-dlabel").textContent = desc.toLocaleString("pt-BR")+"%";
      let pct = Math.max(0.5, 2.0 - desc*0.15);
      const liquido = val*(1-desc/100);
      const money = liquido*pct/100;
      root.querySelector("#cm-pct").textContent = pct.toLocaleString("pt-BR",{minimumFractionDigits:2,maximumFractionDigits:2})+"%";
      root.querySelector("#cm-money").textContent = "R$ "+fmt(money);
      root.querySelector("#cm-base").textContent = `Base líquida: R$ ${fmt(liquido)}  ·  desconto de ${desc.toLocaleString("pt-BR")}%`;
    }
    const inp = root.querySelector("#cm-val");
    inp.addEventListener("input",()=>{ const n=parseV(inp.value); const c=inp.selectionStart; inp.value=n?n.toLocaleString("pt-BR"):""; calc(); });
    root.querySelector("#cm-desc").addEventListener("input",calc);
    calc();
  }
};

/* ---------------- RECLAMAÇÃO DE CLIENTE ---------------- */
S.reclamacao = {
  title: "Reclamação de Cliente",
  render(){ return `
    <div class="card" style="margin-bottom:14px">
      <div style="font-weight:800;font-size:14px;margin-bottom:4px">Fluxo de atendimento</div>
      <div class="flow">
        <span class="fstep">Vendedor</span><i data-lucide="chevron-right"></i>
        <span class="fstep">Assist. Técnica</span><i data-lucide="chevron-right"></i>
        <span class="fstep">Qualidade</span><i data-lucide="chevron-right"></i>
        <span class="fstep">Retorno</span>
      </div>
    </div>
    <form id="rc-form" autocomplete="off">
      <div class="field"><label>Cliente</label><input required placeholder="Nome do cliente / fazenda"></div>
      <div class="field"><label>CPF / CNPJ</label><input inputmode="numeric" placeholder="000.000.000-00"></div>
      <div class="field-2">
        <div class="field"><label>Produto</label><input placeholder="Ex.: SBS 7110"></div>
        <div class="field"><label>Lote</label><input placeholder="Nº do lote"></div>
      </div>
      <div class="field"><label>Município</label><input placeholder="Cidade / UF"></div>
      <div class="field"><label>Descrição da ocorrência</label><textarea required placeholder="Descreva o problema relatado pelo cliente..."></textarea></div>
      <div class="field"><label>Fotos e anexos</label>
        <label class="upload"><i data-lucide="camera"></i><div class="ut">Adicionar fotos / anexos</div><div class="us">JPG, PNG ou PDF até 10 MB</div><input type="file" multiple hidden></label>
      </div>
      <button class="btn" type="submit"><i data-lucide="send"></i> Abrir chamado</button>
    </form>`;
  },
  mount(root){
    root.querySelector("#rc-form").addEventListener("submit",e=>{
      e.preventDefault(); window.SBS.toast("Chamado aberto! Protocolo #RC-"+Math.floor(1000+Math.random()*9000));
      setTimeout(()=>window.SBS.go("home"),900);
    });
  }
};

/* ---------------- FRETE ---------------- */
S.frete = {
  title: "Cálculo de Frete",
  render(){ return `
    <div class="field-2">
      <div class="field"><label>CEP origem</label><input value="47800-000" inputmode="numeric"></div>
      <div class="field"><label>CEP destino</label><input placeholder="00000-000" inputmode="numeric"></div>
    </div>
    <div class="field-2">
      <div class="field"><label>Volume (sacas)</label><input placeholder="Ex.: 300" inputmode="numeric"></div>
      <div class="field"><label>Modalidade</label><select><option>CIF (por conta SBS)</option><option>FOB (por conta cliente)</option></select></div>
    </div>
    <button class="btn" id="fr-calc"><i data-lucide="calculator"></i> Estimar frete</button>
    <div id="fr-out" style="margin-top:14px"></div>
    <div class="note" style="margin-top:14px"><i data-lucide="info"></i><span>Estimativa simulada. A cotação oficial é gerada via chamado para a logística.</span></div>
    <button class="btn outline" data-toast="Abrindo chamado de frete na logística..." style="margin-top:12px"><i data-lucide="headset"></i> Abrir chamado de frete</button>`;
  },
  mount(root){
    root.querySelector("#fr-calc").addEventListener("click",()=>{
      root.querySelector("#fr-out").innerHTML = `
        <div class="sim-result">
          <div style="font-weight:800;font-size:15px">Frete estimado</div>
          <div class="sr-grid"><div class="sr-box"><div class="sr-l">Valor total</div><div class="sr-v">R$ 4.180</div></div>
          <div class="sr-box"><div class="sr-l">Por saca</div><div class="sr-v">R$ 13,93</div></div></div>
          <div class="sr-big" style="margin-top:12px">Prazo estimado: 3 a 5 dias úteis</div>
        </div>`;
      window.lucide&&lucide.createIcons();
    });
  }
};

/* ---------------- CARGAS ---------------- */
S.cargas = {
  title: "Consulta de Carga",
  render(){ return `
    <div class="search"><i data-lucide="search"></i><input id="cg-q" placeholder="Buscar por nº da carga ou cliente"></div>
    <div id="cg-list" class="stack"></div>`;
  },
  mount(root){
    const statusMap = {entregue:["b-good","Entregue"], transito:["b-info","Em trânsito"], producao:["b-warn","Em produção"]};
    function draw(){
      const q=(root.querySelector("#cg-q").value||"").toLowerCase();
      const res=D.cargas.filter(c=>!q||c.id.toLowerCase().includes(q)||c.cliente.toLowerCase().includes(q));
      root.querySelector("#cg-list").innerHTML = res.map(c=>`
        <div class="card" style="margin-bottom:12px">
          <div class="row-between"><div><div style="font-weight:800;font-size:15px">${c.id}</div>
            <div class="muted" style="font-size:12.5px;margin-top:2px">${c.cliente} · ${c.produto}</div></div>
            <span class="badge ${statusMap[c.status][0]}">${statusMap[c.status][1]}</span></div>
          <div class="progress" style="margin:12px 0 4px"><span style="width:${c.prog}%"></span></div>
          <div class="muted" style="font-size:11.5px;font-weight:700">${c.eta}</div>
          <div class="track" style="margin-top:14px">
            ${c.etapas.map((e,i)=>`<div class="tstep ${e[1]!=="—"?'done':''}"><div class="ts-t">${e[0]}</div><div class="ts-d">${e[1]}</div></div>`).join("")}
          </div>
        </div>`).join("") || `<div class="card" style="text-align:center;color:var(--muted)">Nenhuma carga encontrada.</div>`;
      window.lucide&&lucide.createIcons();
    }
    root.querySelector("#cg-q").addEventListener("input",draw);
    draw();
  }
};

/* ---------------- CONFIGURAÇÕES ---------------- */
S.config = {
  title: "Configurações",
  render(){ const u=D.user; return `
    <div class="profile-head">
      <div class="avatar">${u.initials}</div>
      <div><div style="font-weight:800;font-size:17px">${u.name}</div>
        <div class="muted" style="font-size:12.5px">${u.role}</div>
        <div class="muted" style="font-size:12.5px">${u.region}</div></div>
    </div>
    ${window.Theme ? window.Theme.controlsHTML() : ""}
    <div class="section-title" style="margin-top:4px">Preferências</div>
    <div class="set-group">
      <div class="set-row"><span class="s-ic"><i data-lucide="bell"></i></span><div class="s-info"><div class="s-t">Notificações push</div><div class="s-s">Alertas comerciais e cargas</div></div><div class="toggle on" data-toggle></div></div>
      <div class="set-row"><span class="s-ic"><i data-lucide="wifi-off"></i></span><div class="s-info"><div class="s-t">Modo offline</div><div class="s-s">Salvar conteúdo para uso em campo</div></div><div class="toggle on" data-toggle></div></div>
      <div class="set-row"><span class="s-ic"><i data-lucide="fingerprint"></i></span><div class="s-info"><div class="s-t">Login por biometria</div><div class="s-s">Face ID / digital</div></div><div class="toggle" data-toggle></div></div>
    </div>
    <div class="section-title">Conta</div>
    <div class="set-group">
      <div class="set-row" data-toast="Sincronizando dados..."><span class="s-ic"><i data-lucide="refresh-cw"></i></span><div class="s-info"><div class="s-t">Sincronizar dados</div><div class="s-s">Última: hoje 08:12</div></div><i data-lucide="chevron-right" style="color:var(--muted)"></i></div>
      <div class="set-row" data-toast="Abrindo suporte..."><span class="s-ic"><i data-lucide="life-buoy"></i></span><div class="s-info"><div class="s-t">Ajuda e suporte</div></div><i data-lucide="chevron-right" style="color:var(--muted)"></i></div>
      <div class="set-row" data-toast="Saindo..."><span class="s-ic" style="background:var(--danger-bg);color:var(--danger)"><i data-lucide="log-out"></i></span><div class="s-info"><div class="s-t" style="color:var(--danger)">Sair</div></div></div>
    </div>
    <div class="muted" style="text-align:center;font-size:11px;margin-top:8px">SBS Green Seeds · Portal do Vendedor v1.0</div>`;
  },
  mount(root){
    root.querySelectorAll("[data-toggle]").forEach(t=>t.addEventListener("click",()=>t.classList.toggle("on")));
    window.Theme && window.Theme.mountControls(root);
  }
};

})();
