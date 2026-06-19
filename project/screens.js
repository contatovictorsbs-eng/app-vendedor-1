/* ===========================================================
   SBS — screen renderers.  window.Screens[id] = {title, render, mount?}
   =========================================================== */
(function(){
const D = window.DATA;
const S = window.Screens = {};
const esc = s => String(s);

/* ---------------- HOME ---------------- */
S.home = {
  title: "SBS Green Seeds",
  appbarLeft: true,
  render(){
    const u = D.user;
    return `
    <div class="hero">
      <div class="greet">Olá, bom dia 👋</div>
      <div class="uname">${u.first}</div>
      <div class="urole">${u.role} · ${u.region}</div>
      <div class="hero-stats">
        <div class="hero-stat"><div class="hs-v">65%</div><div class="hs-l">da meta da safra</div></div>
        <div class="hero-stat"><div class="hs-v">128</div><div class="hs-l">clientes ativos</div></div>
        <div class="hero-stat"><div class="hs-v">5</div><div class="hs-l">cargas a caminho</div></div>
      </div>
    </div>

    <div class="section-title">Atalhos</div>
    <div class="shortcuts">
      ${D.shortcuts.map(s=>`
        <button class="sc" data-go="${s.id}">
          <span class="sc-ic"><i data-lucide="${s.icon}"></i>${s.tag?`<span class="dot">${s.tag.match(/\\d+/)?s.tag.match(/\\d+/)[0]:"•"}</span>`:""}</span>
          <span class="sc-l">${s.label}</span>
        </button>`).join("")}
    </div>

    <div class="section-title">Resumo de hoje</div>
    <div class="card stack" style="gap:2px;padding:6px 4px">
      ${D.alerts.slice(0,2).map(a=>`
        <div class="alert ${a.type}" style="box-shadow:none">
          <span class="a-ic"><i data-lucide="${a.icon}"></i></span>
          <div><div class="a-t">${a.title}</div><div class="a-x">${a.text}</div></div>
        </div>`).join("")}
      <a class="link" style="padding:10px 14px 6px" data-go="dashboard">Ver dashboard completo →</a>
    </div>`;
  }
};

/* ---------------- DASHBOARD ---------------- */
S.dashboard = {
  title: "Dashboard",
  render(){
    return `
    <div class="section-title">Indicadores · ${D.user.safra}</div>
    <div class="kpi-grid">
      ${D.kpis.map(k=>`
        <div class="kpi ${k.tone==='brand'?'brand':''}">
          <div class="row-between">
            <span class="kic"><i data-lucide="${k.icon}"></i></span>
            ${k.delta?`<span class="delta ${k.up?'up':'down'}"><i data-lucide="${k.up?'arrow-up-right':'arrow-down-right'}"></i>${k.delta}</span>`:""}
          </div>
          <div><div class="kv">${k.value}</div><div class="kl">${k.label}</div></div>
          <div class="ksub">${k.sub}</div>
        </div>`).join("")}
    </div>

    <div class="section-title">Atingimento da meta</div>
    <div class="card">
      <div class="metarow">
        <div class="ring" style="--p:${D.metaPct}"><div class="ring-in"><b>${D.metaPct}%</b><span>da meta</span></div></div>
        <div class="stack" style="gap:9px;flex:1">
          <div><div class="muted" style="font-size:12px;font-weight:700">Faturado</div><div style="font-size:18px;font-weight:800">R$ 3,12 mi</div></div>
          <div><div class="muted" style="font-size:12px;font-weight:700">Gap para meta</div><div style="font-size:18px;font-weight:800;color:var(--danger)">R$ 0,94 mi</div></div>
        </div>
      </div>
    </div>

    <div class="section-title">Funil de pedidos</div>
    <div class="card funnel">
      ${D.funnel.map(f=>`
        <div class="fn">
          <div class="fn-bar" style="width:${30+f.value*1.5}%">${f.value}</div>
          <div class="fn-meta">${f.stage} · ${f.money}</div>
        </div>`).join("")}
    </div>

    <div class="section-title">Ranking comercial</div>
    <div class="card" style="padding:6px 14px">
      ${D.ranking.map(r=>`
        <div class="rank ${r.you?'you':''}">
          <span class="rpos">${r.pos}º</span>
          <div class="rinfo"><div class="rname">${r.name}</div><div class="rreg">${r.region}</div></div>
          <div><div class="rval">${r.value}</div><div class="progress" style="width:64px;margin-top:5px"><span style="width:${r.pct}%"></span></div></div>
        </div>`).join("")}
    </div>

    <div class="section-title">Alertas comerciais</div>
    ${D.alerts.map(a=>`
      <div class="alert ${a.type}">
        <span class="a-ic"><i data-lucide="${a.icon}"></i></span>
        <div style="flex:1"><div class="a-t">${a.title}</div><div class="a-x">${a.text}</div><div class="a-time">${a.time}</div></div>
      </div>`).join("")}
    `;
  }
};

/* ---------------- helper for doc screens ---------------- */
function docBlock(icon, title, body, list){
  return `<div class="doc-block">
    <div class="db-head"><span class="db-ic"><i data-lucide="${icon}"></i></span><h4>${title}</h4></div>
    ${body?`<p>${body}</p>`:""}
    ${list?`<ul class="doc-list">${list.map(l=>`<li><i data-lucide="check"></i><span>${l}</span></li>`).join("")}</ul>`:""}
  </div>`;
}
const sampleNote = `<div class="note"><i data-lucide="info"></i><span>Conteúdo de exemplo. Os textos oficiais serão inseridos pela área comercial.</span></div>`;

/* ---------------- POLÍTICA COMERCIAL ---------------- */
S.comercial = {
  title: "Política Comercial",
  render(){ return `<div class="doc">
    ${docBlock("scroll-text","Regras comerciais","Diretrizes para emissão de pedidos, prazos e condições aplicáveis à força de vendas SBS Green Seeds.",
      ["Pedido mínimo de R$ 5.000 por nota","Validade da proposta: 7 dias corridos","Reserva de estoque após aprovação de crédito"])}
    ${docBlock("badge-percent","Alçadas de desconto",null,
      ["Vendedor: até 3%","Coordenador: até 6%","Gerente regional: até 10%","Diretoria: acima de 10%"])}
    ${docBlock("truck","Frete CIF","Frete por conta da SBS. Aplicável conforme campanha vigente e volume mínimo de pedido.",
      ["Pedidos acima de 300 sacas","Regiões atendidas pela malha própria"])}
    ${docBlock("map-pin","Frete FOB","Frete por conta do cliente, com retirada no CD ou transportadora indicada.",
      ["Liberação imediata após faturamento","Cliente define transportadora"])}
    ${docBlock("git-branch","Fluxo de pedidos",null,
      ["Cotação → Proposta → Aprovação de crédito","Faturamento → Separação → Expedição"])}
    ${docBlock("file-check","Processo de faturamento","Faturamento em até 48h após aprovação de crédito e confirmação de estoque.")}
    ${sampleNote}
  </div>`; }
};

/* ---------------- POLÍTICA DE CRÉDITO ---------------- */
S.credito = {
  title: "Política de Crédito",
  render(){ return `<div class="doc">
    ${docBlock("user","Documentação — Pessoa Física",null,
      ["RG e CPF","Comprovante de residência","Comprovante de renda / DAP","Matrícula do imóvel rural"])}
    ${docBlock("building-2","Documentação — Pessoa Jurídica",null,
      ["Contrato social e CNPJ","Faturamento dos últimos 12 meses","Balanço patrimonial","Referências comerciais e bancárias"])}
    ${docBlock("shield-check","Garantias",null,
      ["Penhor agrícola da safra","Aval dos sócios","Hipoteca (acima do limite definido)","CPR — Cédula de Produto Rural"])}
    ${docBlock("users","Avalistas",null,
      ["Mínimo de 1 avalista para PF","Sócios como avalistas para PJ","Análise de score e restrições"])}
    ${docBlock("clipboard-check","Critérios de aprovação",null,
      ["Análise do Serasa / SCR Bacen","Limite proporcional ao histórico","Validade do limite: safra vigente"])}
    ${sampleNote}
  </div>`; }
};

/* ---------------- CONDIÇÕES DE PAGAMENTO ---------------- */
S.pagamento = {
  title: "Condições de Pagamento",
  render(){ return `<div class="doc">
    ${docBlock("banknote","À vista","Pagamento na emissão do pedido com desconto financeiro adicional conforme tabela.",
      ["Desconto de até 3% à vista","PIX, TED ou boleto D+0"])}
    ${docBlock("calendar-clock","Parcelado","Condições parceladas mediante aprovação de crédito.",
      ["30/60/90 dias","Até 6x com entrada","Juros conforme tabela vigente"])}
    ${docBlock("sprout","Entrega futura / Barter","Pagamento atrelado à colheita ou troca por produto (barter).",
      ["Vencimento na safra (ex.: pós-colheita)","Troca-produto via parceiros","Trava de preço na contratação"])}
    ${docBlock("scale","Regras financeiras",null,
      ["Multa de 2% + juros de 1% a.m. em atraso","Reajuste por variação cambial quando aplicável","Bloqueio de novos pedidos com título vencido"])}
    ${sampleNote}
  </div>`; }
};

/* ---------------- registra módulos extras ---------------- */
window.__screensCore = true;
})();
