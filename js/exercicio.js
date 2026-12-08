/* ==========================================================================
   BRASILEIRÃO RESPONSIVO — MOTOR DO EXERCÍCIO
   ========================================================================== */

const CONFIG = {
  urlApi: "https://script.google.com/macros/s/AKfycbxQk1LY7iRHGzTEE_gVWfEEbC4tzGcr3pP4iFvSxeRnCYYlq45a1LLQ5zvL2O4YlobW/exec",
  turmas: [
    { valor: "DETS-I-1A-26CT/S", rotulo: "Turma A — DETS-I-1A-26CT/S" },
    { valor: "DETS-I-1B-26CT/S", rotulo: "Turma B — DETS-I-1B-26CT/S" }
  ],
  professor: "Felipe Augusto Stevanim Gregate",
  disciplina: "Linguagem de Marcação (LIMA)",
  antiCola: false,
  usosVarPorEtapa: 3,
  breakpoints: { tablet: 768, desktop: 1024 }
};

(function () {
  "use strict";

  const CHAVE_ESTADO = "br_mq_estado";
  const CHANNEL_NAME = "br_mq_comms";
  const SITE_BASE = window.location.href.replace(/[^/]*$/, "") + "site/";

  const NARRADOR_GOLS = [
    "Que golaço de media query! A torcida vai à loucura!",
    "Abriu o placar no breakpoint! Responsivo do início ao fim!",
    "Tá na rede! Layout encaixado no ângulo!",
    "Pintura de CSS! O celular e o desktop aplaudem de pé!",
    "Golaço de placa! Nenhuma barra horizontal sobrou em campo!"
  ];

  const Estado = {
    aluno: { nome: "", turma: "", time: "flamengo" },
    iniciada: false,
    finalizada: false,
    tempoSegundos: 0,
    etapaAtual: 1,
    modo: "prelecao", // "prelecao" | "campo"
    arquivoAtivo: "html",
    respostas: {},
    codigo8: "",
    quizRespondido: {},
    notasEtapas: {},
    checksEtapa8: [],
    varUsosPorEtapa: {},
    varResultadoPorEtapa: {},
    tentativasTotal: 0,
    somLigado: false,
    strikes: 0,
    saidasNavegador: 0,
    simLargura: 375,
    simAltura: 667
  };

  let slotSelecionado = null;
  let filtroCat = "todas";
  let termoBusca = "";
  let intervaloCrono = null;
  let canal = null;
  let janelaNovaAba = null;
  let ultimaPosicaoTabela = 20;
  let audioCtx = null;

  try {
    if (typeof BroadcastChannel !== "undefined") {
      canal = new BroadcastChannel(CHANNEL_NAME);
      canal.onmessage = (evt) => {
        if (evt.data && evt.data.tipo === "PREVIA_PRONTA") sincronizarNovaAba();
      };
    }
  } catch (e) {}

  window.addEventListener("message", (evt) => {
    if (evt.data && evt.data.tipo === "PREVIA_PRONTA") sincronizarNovaAba();
  });

  /* ==========================================================================
     INICIALIZAÇÃO & PERSISTÊNCIA
     ========================================================================== */
  window.addEventListener("DOMContentLoaded", () => {
    carregarEstado();
    popularSelectTurmas();
    popularGradeTimes();
    configurarEventos();
    configurarAntiCola();

    if (!Estado.iniciada) {
      document.getElementById("modal-identificacao").classList.remove("oculto");
    } else {
      aplicarCoresTime(Estado.aluno.time);
      atualizarHUD();
      iniciarCronometro();
      renderizarTudo();
    }
  });

  function carregarEstado() {
    try {
      const raw = localStorage.getItem(CHAVE_ESTADO);
      if (!raw) return;
      const d = JSON.parse(raw);
      Object.assign(Estado, d);
      if (!Estado.aluno || !TIMES[Estado.aluno.time]) {
        Estado.aluno = Object.assign({ nome: "", turma: "", time: "flamengo" }, Estado.aluno || {});
        if (!TIMES[Estado.aluno.time]) Estado.aluno.time = "flamengo";
      }
      ultimaPosicaoTabela = calcularPosicao(calcularNotaTotal());
    } catch (e) {}
  }

  function salvarEstado() {
    try {
      localStorage.setItem(CHAVE_ESTADO, JSON.stringify(Estado));
    } catch (e) {}
  }

  /* ==========================================================================
     TIME DO CORAÇÃO & GAMIFICAÇÃO
     ========================================================================== */
  function popularSelectTurmas() {
    const sel = document.getElementById("select-turma-aluno");
    sel.innerHTML = '<option value="">Selecione sua turma...</option>';
    CONFIG.turmas.forEach((t) => {
      const opt = document.createElement("option");
      opt.value = t.valor;
      opt.textContent = t.rotulo;
      sel.appendChild(opt);
    });
  }

  function popularGradeTimes() {
    const grade = document.getElementById("grade-times");
    grade.innerHTML = "";
    Object.keys(TIMES).forEach((id) => {
      const t = TIMES[id];
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "time-card-btn" + (Estado.aluno.time === id ? " selecionado" : "");
      btn.dataset.time = id;
      btn.title = `Escolher ${t.nome}`;
      btn.innerHTML = `<img src="site/img/escudos/${id}.svg" alt="${t.nome}"><span>${t.sigla}</span>`;
      btn.onclick = () => {
        Estado.aluno.time = id;
        grade.querySelectorAll(".time-card-btn").forEach((b) => b.classList.toggle("selecionado", b.dataset.time === id));
      };
      grade.appendChild(btn);
    });
  }

  function aplicarCoresTime(timeId) {
    const t = TIMES[timeId] || TIMES.flamengo;
    document.documentElement.style.setProperty("--time-c1", t.c1);
    document.documentElement.style.setProperty("--time-c2", t.c2 === "#000000" ? "#ffd60a" : t.c2);
  }

  function calcularNotaTotal() {
    let soma = 0;
    ETAPAS.forEach((e) => { soma += Number(Estado.notasEtapas[e.id] || 0); });
    return Math.min(100, Math.round(soma));
  }

  function calcularPosicao(nota) {
    return 20 - Math.round((Math.min(100, Math.max(0, nota)) / 100) * 19);
  }

  function infoZona(pos) {
    if (pos === 1) return { texto: "1º — 🏆 Campeão!", cor: "#ffd60a" };
    if (pos <= 4) return { texto: `${pos}º — 🟢 G4 Libertadores`, cor: "#4ade80" };
    if (pos <= 6) return { texto: `${pos}º — 🔵 Pré-Libertadores`, cor: "#60a5fa" };
    if (pos <= 12) return { texto: `${pos}º — 🟠 Sul-Americana`, cor: "#fb923c" };
    if (pos <= 16) return { texto: `${pos}º — ⚪ Meio de tabela`, cor: "#cbd5e1" };
    return { texto: `${pos}º — 🔴 Z4 😬`, cor: "#f87171" };
  }

  function atualizarHUD() {
    const t = TIMES[Estado.aluno.time] || TIMES.flamengo;
    document.getElementById("aluno-nome-display").textContent = Estado.aluno.nome || "Não identificado";
    document.getElementById("aluno-time-display").textContent = `${t.nome} • ${Estado.aluno.turma || ""}`;
    document.getElementById("hud-time-escudo").src = `site/img/escudos/${Estado.aluno.time || "flamengo"}.svg`;

    const nota = calcularNotaTotal();
    document.getElementById("placar-pontos").textContent = `${nota} / 100 pts`;

    const pos = calcularPosicao(nota);
    const zona = infoZona(pos);
    const badge = document.getElementById("tabela-badge");
    const posEl = document.getElementById("posicao-tabela");
    posEl.textContent = `📊 ${zona.texto}`;
    posEl.style.color = zona.cor;
    if (pos < ultimaPosicaoTabela) {
      badge.classList.add("subiu");
      setTimeout(() => badge.classList.remove("subiu"), 1200);
    }
    ultimaPosicaoTabela = pos;

    document.getElementById("tempo-cronometro").textContent = formatarTempo(Estado.tempoSegundos);
    document.getElementById("btn-som").textContent = Estado.somLigado ? "🔊" : "🔇";
  }

  /* ==========================================================================
     RENDERIZAÇÃO PRINCIPAL
     ========================================================================== */
  function renderizarTudo() {
    renderizarAbasEtapas();
    renderizarModoAtual();
    renderizarEditor();
    renderizarBanco();
    atualizarHUD();
    if (!document.getElementById("simulador-overlay").classList.contains("oculto")) {
      atualizarSimulador();
    }
    sincronizarNovaAba();
  }

  function renderizarAbasEtapas() {
    const cont = document.getElementById("seletor-etapas");
    cont.innerHTML = "";
    ETAPAS.forEach((et) => {
      const btn = document.createElement("button");
      btn.type = "button";
      const nota = Number(Estado.notasEtapas[et.id] || 0);
      let cls = "btn-etapa-tab";
      if (et.id === Estado.etapaAtual) cls += " ativa";
      if (nota >= et.pontos) cls += " concluida";
      else if (nota > 0) cls += " parcial";
      btn.className = cls;
      btn.title = `Rodada ${et.rotulo}: ${et.titulo} (${et.pontos} pts)`;
      btn.innerHTML = `
        <span class="etapa-bola"></span>
        <span>${et.bonus ? "Bônus" : "R" + et.rotulo}</span>
        <span class="etapa-pontos-tab">${et.bonus ? "+5" : et.pontos + "pt"}</span>
      `;
      btn.onclick = () => {
        Estado.etapaAtual = et.id;
        slotSelecionado = null;
        filtroCat = "todas";
        const etObj = ETAPAS.find((e) => e.id === et.id);
        if (etObj && etObj.slots.length) {
          const temHtml = etObj.slots.some((s) => s.tipo === "html");
          const temCss = etObj.slots.some((s) => s.tipo === "css");
          if (temCss && !temHtml) Estado.arquivoAtivo = "css";
          else if (temHtml && !temCss) Estado.arquivoAtivo = "html";
        } else if (etObj && etObj.digitada) {
          Estado.arquivoAtivo = "css";
        }
        salvarEstado();
        renderizarTudo();
      };
      cont.appendChild(btn);
    });
  }

  function renderizarModoAtual() {
    const isPre = Estado.modo === "prelecao";
    document.getElementById("tab-prelecao").classList.toggle("ativa", isPre);
    document.getElementById("tab-campo").classList.toggle("ativa", !isPre);
    document.getElementById("painel-prelecao").classList.toggle("oculto", !isPre);
    document.getElementById("painel-campo").classList.toggle("oculto", isPre);
    document.getElementById("rodape-campo").classList.toggle("oculto", isPre);

    const labsCont = document.getElementById("aula-labs-container");
    if (isPre) {
      renderizarPrelecao();
    } else {
      if (window.Laboratorio) window.Laboratorio.destruir(labsCont);
      renderizarEmCampo();
    }
  }

  function renderizarPrelecao() {
    const et = ETAPAS.find((e) => e.id === Estado.etapaAtual);
    const aula = AULAS[Estado.etapaAtual];
    if (!et || !aula) return;

    document.getElementById("aula-badge").textContent = et.bonus ? "Prorrogação (Bônus)" : `Preleção • Rodada ${et.rotulo}`;
    document.getElementById("aula-titulo").textContent = aula.titulo;
    document.getElementById("aula-texto").innerHTML = aula.texto;
    document.getElementById("aula-codigo-lang").textContent = (aula.lang || "css").toUpperCase();
    document.getElementById("aula-codigo-pre").textContent = aula.codigo;

    // Laboratórios
    const labsCont = document.getElementById("aula-labs-container");
    if (window.Laboratorio) {
      window.Laboratorio.destruir(labsCont);
      labsCont.innerHTML = "";
      (aula.labs || []).forEach((labId) => {
        const existe = window.Laboratorio.lista.some((l) => l.id === labId);
        if (!existe) return;
        const box = document.createElement("div");
        labsCont.appendChild(box);
        window.Laboratorio.montar(labId, box);
      });
    }

    // Mini-quiz
    const quiz = aula.quiz;
    const respondido = !!Estado.quizRespondido[et.id];
    document.getElementById("quiz-pergunta").textContent = quiz.pergunta;
    const qOpcoes = document.getElementById("quiz-opcoes");
    const qFeed = document.getElementById("quiz-feedback");
    qOpcoes.innerHTML = "";
    qFeed.textContent = respondido ? "✅ Boa! Agora você já pode entrar Em campo." : "";
    qFeed.style.color = "#4ade80";

    quiz.opcoes.forEach((op, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quiz-opt" + (respondido && idx === quiz.correta ? " certa" : "");
      btn.textContent = op;
      btn.onclick = () => {
        if (idx === quiz.correta) {
          Estado.quizRespondido[et.id] = true;
          salvarEstado();
          btn.classList.add("certa");
          qFeed.textContent = "✅ Boa! Agora você já pode entrar Em campo.";
          qFeed.style.color = "#4ade80";
          atualizarBotaoCampo();
        } else {
          btn.classList.add("errada");
          qFeed.textContent = "Quase! Releia a Preleção acima e tente outra opção.";
          qFeed.style.color = "#fca5a5";
        }
      };
      qOpcoes.appendChild(btn);
    });

    atualizarBotaoCampo();
  }

  function atualizarBotaoCampo() {
    const respondido = !!Estado.quizRespondido[Estado.etapaAtual];
    const btn = document.getElementById("btn-ir-campo");
    btn.disabled = false;
    btn.textContent = respondido ? "Ir para Em campo ⚽ →" : "Responda o quiz acima para liberar ⚽";
    btn.style.opacity = respondido ? "1" : "0.65";
  }

  function renderizarEmCampo() {
    const et = ETAPAS.find((e) => e.id === Estado.etapaAtual);
    if (!et) return;

    document.getElementById("etapa-badge").textContent = et.bonus
      ? `Prorrogação • +${et.pontos} pts (bônus)`
      : `Rodada ${et.rotulo} de 8 • ${et.pontos} pts`;
    document.getElementById("etapa-titulo").textContent = et.titulo;
    document.getElementById("etapa-enunciado").innerHTML = et.enunciado;
    document.getElementById("etapa-passos").innerHTML = et.passos.map((p) => `<li>${p}</li>`).join("");
    document.getElementById("etapa-dicas").innerHTML = et.dicas.map((d) => `<li>${d}</li>`).join("");

    // Etapa 8 digitada
    const box8 = document.getElementById("etapa8-box");
    const btnVar = document.getElementById("btn-var");
    if (et.digitada) {
      box8.classList.remove("oculto");
      btnVar.classList.add("oculto");
      const ta = document.getElementById("etapa8-textarea");
      ta.value = Estado.codigo8 || "";
      atualizarNumerosEtapa8();
      renderizarChecksEtapa8();
    } else {
      box8.classList.add("oculto");
      btnVar.classList.remove("oculto");
      const usados = Number(Estado.varUsosPorEtapa[et.id] || 0);
      const rest = Math.max(0, CONFIG.usosVarPorEtapa - usados);
      btnVar.textContent = `📺 Chamar o VAR (${rest})`;
      btnVar.disabled = rest <= 0 || Estado.notasEtapas[et.id] === undefined;
    }

    const resEl = document.getElementById("etapa-score-resultado");
    const nota = Estado.notasEtapas[et.id];
    if (nota !== undefined) {
      resEl.textContent = `Pontuação: ${nota.toFixed(1).replace(/\.0$/, "")} / ${et.pontos} pts`;
      resEl.style.color = nota >= et.pontos ? "#4ade80" : "#ffd60a";
    } else {
      resEl.textContent = "Ainda não validada";
      resEl.style.color = "#cbd5e1";
    }
  }

  /* ==========================================================================
     EDITOR DE CÓDIGO & REALCE @media
     ========================================================================== */
  function renderizarEditor() {
    document.querySelectorAll(".aba-editor-item").forEach((b) => {
      b.classList.toggle("ativa", b.dataset.arquivo === Estado.arquivoAtivo);
    });
    document.getElementById("legenda-media").classList.toggle("oculto", Estado.arquivoAtivo !== "css");
    const etAtualObj = ETAPAS.find((e) => e.id === Estado.etapaAtual);
    document.getElementById("editor-etapa-status").textContent = etAtualObj ? `Rodada ${etAtualObj.rotulo}: ${etAtualObj.titulo}` : "";

    const vp = document.getElementById("viewport-codigo");
    vp.innerHTML = "";

    const parsed = Estado.arquivoAtivo === "html" ? HTML_P : CSS_P;
    let numLinha = 1;
    let faixaAtiva = null; // "tablet" | "desktop" | "bonus" | null

    parsed.linhas.forEach((l) => {
      if (l.estagio > Estado.etapaAtual) return;

      // Verifica se abre ou fecha bloco @media
      let abreFaixa = null;
      let fechaFaixa = false;
      l.partes.forEach((p) => {
        if (p.k === "s" && MEDIA_FAIXAS[p.id]) abreFaixa = MEDIA_FAIXAS[p.id];
        if (p.k === "m") fechaFaixa = true;
      });
      if (abreFaixa) faixaAtiva = abreFaixa;

      const linhaDiv = document.createElement("div");
      const temSlotAtual = l.partes.some((p) => p.k === "s" && SLOT_POR_ID[p.id] && SLOT_POR_ID[p.id].etapa === Estado.etapaAtual);
      const ehTravada = (l.estagio > 0 && l.estagio < Estado.etapaAtual && !temSlotAtual) ||
        (l.estagio === 0 && !l.partes.some((p) => p.k === "s" && SLOT_POR_ID[p.id].etapa >= Estado.etapaAtual));

      let cls = "linha-codigo";
      if (faixaAtiva) cls += ` mq-${faixaAtiva}`;
      if (ehTravada && !l.partes.some((p) => p.k === "T")) cls += " travada";
      linhaDiv.className = cls;

      const nSpan = document.createElement("span");
      nSpan.className = "linha-numero";
      nSpan.textContent = numLinha++;
      linhaDiv.appendChild(nSpan);

      const cSpan = document.createElement("span");
      cSpan.className = "linha-conteudo";
      cSpan.style.paddingLeft = `${l.ind * 16}px`;

      l.partes.forEach((p) => {
        if (p.k === "t") {
          const sp = document.createElement("span");
          sp.textContent = p.v;
          if (p.v.startsWith("<!--") || p.v.startsWith("/*")) sp.className = "token-comentario";
          else if (Estado.arquivoAtivo === "html" && (p.v.startsWith("<") || p.v.endsWith(">"))) sp.className = "token-tag";
          else if (Estado.arquivoAtivo === "css" && (p.v.includes("{") || p.v.includes("}"))) sp.className = "token-sel";
          cSpan.appendChild(sp);
        } else if (p.k === "G") {
          const sp = document.createElement("span");
          sp.className = "bloco-gerado";
          sp.textContent = `/* … ${p.ph} … */`;
          cSpan.appendChild(sp);
        } else if (p.k === "T") {
          const sp = document.createElement("span");
          sp.style.color = "#4ade80";
          sp.style.whiteSpace = "pre-wrap";
          sp.textContent = Estado.codigo8 && Estado.codigo8.trim() ? Estado.codigo8 : "/* [Seu código da Etapa 8 aparecerá aqui] */";
          cSpan.appendChild(sp);
        } else if (p.k === "c") {
          const sp = document.createElement("span");
          sp.className = "tag-fechamento-auto";
          const bid = Estado.respostas[p.id];
          const bl = BLOCO_POR_ID[bid];
          sp.textContent = bl ? extrairTagFechamento(bl.texto) : "</...>";
          cSpan.appendChild(sp);
        } else if (p.k === "m") {
          const sp = document.createElement("span");
          sp.className = "tag-fechamento-auto";
          const bid = Estado.respostas[p.id];
          sp.textContent = bid ? "} /* fecha @media */" : "}";
          cSpan.appendChild(sp);
        } else if (p.k === "s") {
          cSpan.appendChild(criarSlotEl(p));
        }
      });

      linhaDiv.appendChild(cSpan);
      vp.appendChild(linhaDiv);

      if (fechaFaixa) faixaAtiva = null;
    });
  }

  function criarSlotEl(parte) {
    const slMeta = SLOT_POR_ID[parte.id];
    const travado = slMeta && slMeta.etapa < Estado.etapaAtual;
    const bid = Estado.respostas[parte.id];
    const bl = BLOCO_POR_ID[bid];

    if (travado) {
      const sp = document.createElement("span");
      sp.className = "slot-encaixe " + (bl ? "preenchido" : "vazio");
      sp.style.cursor = "default";
      sp.textContent = bl ? bl.texto : `[ ${parte.ph} — R${slMeta.etapa} ]`;
      return sp;
    }

    const slot = document.createElement("div");
    slot.dataset.slotId = parte.id;
    if (bl) {
      slot.className = "slot-encaixe preenchido";
      const txtSpan = document.createElement("span");
      txtSpan.textContent = bl.texto;
      slot.appendChild(txtSpan);

      const xBtn = document.createElement("span");
      xBtn.className = "slot-fechar-btn";
      xBtn.innerHTML = "&times;";
      xBtn.title = "Remover bloco";
      xBtn.onclick = (e) => {
        e.stopPropagation();
        delete Estado.respostas[parte.id];
        if (Estado.varResultadoPorEtapa[Estado.etapaAtual]) {
          delete Estado.varResultadoPorEtapa[Estado.etapaAtual][parte.id];
        }
        salvarEstado();
        renderizarTudo();
      };
      slot.appendChild(xBtn);
    } else {
      slot.className = "slot-encaixe vazio";
      slot.textContent = parte.ph ? `[ ${parte.ph} ]` : "[ Encaixe aqui ]";
    }

    // Marcação do VAR (se chamada)
    const varMapa = Estado.varResultadoPorEtapa[Estado.etapaAtual];
    if (varMapa && varMapa[parte.id] !== undefined) {
      slot.classList.add(varMapa[parte.id] ? "var-certo" : "var-errado");
    }

    if (slotSelecionado === parte.id) slot.classList.add("selecionado");

    slot.onclick = () => {
      slotSelecionado = slotSelecionado === parte.id ? null : parte.id;
      renderizarEditor();
    };
    slot.ondragover = (e) => { e.preventDefault(); slot.style.borderColor = "#4ade80"; };
    slot.ondragleave = () => { slot.style.borderColor = ""; };
    slot.ondrop = (e) => {
      e.preventDefault();
      slot.style.borderColor = "";
      const droppedId = e.dataTransfer.getData("text/plain");
      if (droppedId) encaixarBloco(parte.id, droppedId);
    };
    return slot;
  }

  function encaixarBloco(slotId, blocoId) {
    Estado.respostas[slotId] = blocoId;
    slotSelecionado = null;
    if (Estado.varResultadoPorEtapa[Estado.etapaAtual]) {
      delete Estado.varResultadoPorEtapa[Estado.etapaAtual][slotId];
    }
    salvarEstado();
    renderizarTudo();
  }

  /* ==========================================================================
     BANCO DE BLOCOS (ORDEM ALFABÉTICA, POR ETAPA + BUSCA)
     ========================================================================== */
  function renderizarBanco() {
    const catsEl = document.getElementById("abas-categorias");
    catsEl.innerHTML = "";
    const catsLista = Estado.arquivoAtivo === "html" ? CATEGORIAS.html : CATEGORIAS.css;

    const btnTodas = document.createElement("button");
    btnTodas.type = "button";
    btnTodas.className = "btn-cat-chip" + (filtroCat === "todas" ? " ativo" : "");
    btnTodas.textContent = "Todas";
    btnTodas.onclick = () => { filtroCat = "todas"; renderizarBanco(); };
    catsEl.appendChild(btnTodas);

    // Só mostra categorias que têm blocos nesta etapa + arquivo
    const blocosDaEtapa = BLOCOS.filter((b) => b.tipo === Estado.arquivoAtivo && b.etapas.includes(Estado.etapaAtual));
    catsLista.forEach((cat) => {
      if (!blocosDaEtapa.some((b) => b.cat === cat.id)) return;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn-cat-chip" + (filtroCat === cat.id ? " ativo" : "");
      btn.textContent = cat.nome;
      btn.onclick = () => { filtroCat = cat.id; renderizarBanco(); };
      catsEl.appendChild(btn);
    });

    let filtrados = blocosDaEtapa.slice();
    if (filtroCat !== "todas") filtrados = filtrados.filter((b) => b.cat === filtroCat);
    if (termoBusca.trim()) {
      const t = termoBusca.trim().toLowerCase();
      filtrados = filtrados.filter((b) => b.texto.toLowerCase().includes(t));
    }

    // Ordem alfabética para não entregar a resposta pela posição
    filtrados.sort((a, b) => a.texto.localeCompare(b.texto, "pt-BR"));

    document.getElementById("contador-blocos").textContent = `${filtrados.length} disponíveis`;
    const listaEl = document.getElementById("lista-blocos-disponiveis");
    listaEl.innerHTML = "";

    if (!filtrados.length) {
      listaEl.innerHTML = '<p style="font-size:12px;color:#94a3b8;padding:8px;">Nenhum bloco para esta aba/filtro nesta rodada. Veja a outra aba (HTML/CSS) ou limpe o filtro.</p>';
      return;
    }

    filtrados.forEach((bl) => {
      const div = document.createElement("div");
      div.className = "bloco-item" + (bl.tipo === "css" ? " css-bloco" : "");
      div.draggable = true;
      div.title = "Arraste para uma lacuna ou clique para encaixar";
      const sp = document.createElement("span");
      sp.textContent = bl.texto;
      const ic = document.createElement("span");
      ic.className = "bloco-item-icone";
      ic.textContent = "⋮⋮";
      div.appendChild(sp);
      div.appendChild(ic);

      div.ondragstart = (e) => { e.dataTransfer.setData("text/plain", bl.id); };
      div.onclick = () => {
        if (slotSelecionado) {
          encaixarBloco(slotSelecionado, bl.id);
          return;
        }
        // Primeiro slot vazio da etapa atual e do arquivo atual
        const et = ETAPAS.find((e) => e.id === Estado.etapaAtual);
        if (!et) return;
        const vazio = et.slots.find((s) => s.tipo === Estado.arquivoAtivo && !Estado.respostas[s.id]);
        if (vazio) encaixarBloco(vazio.id, bl.id);
      };
      listaEl.appendChild(div);
    });
  }

  /* ==========================================================================
     VALIDAÇÃO & VAR & ETAPA 8 DIGITADA
     ========================================================================== */
  async function validarEtapaAtual() {
    const et = ETAPAS.find((e) => e.id === Estado.etapaAtual);
    if (!et) return;
    Estado.tentativasTotal++;

    if (et.digitada) {
      await validarEtapa8(et);
      return;
    }

    const res = avaliarSlots(et.id, Estado.respostas, GAB);
    const pts = Math.round(pontosEtapa(et.id, res.acertos, res.total) * 10) / 10;
    Estado.notasEtapas[et.id] = pts;
    salvarEstado();

    const el = document.getElementById("etapa-score-resultado");
    if (res.acertos === res.total) {
      el.textContent = `⚽ GOOOOL! ${pts} / ${et.pontos} pts (${res.acertos}/${res.total})`;
      el.style.color = "#4ade80";
      tocarSom("gol");
      mostrarGol();
    } else {
      el.textContent = `🥅 Bola na trave! ${pts} / ${et.pontos} pts (${res.acertos}/${res.total}). Chame o VAR!`;
      el.style.color = "#ffd60a";
      tocarSom("apito");
    }

    renderizarAbasEtapas();
    renderizarEmCampo();
    atualizarHUD();
  }

  function chamarVar() {
    const et = ETAPAS.find((e) => e.id === Estado.etapaAtual);
    if (!et || et.digitada) return;
    const usados = Number(Estado.varUsosPorEtapa[et.id] || 0);
    if (usados >= CONFIG.usosVarPorEtapa) return;

    const res = avaliarSlots(et.id, Estado.respostas, GAB);
    Estado.varUsosPorEtapa[et.id] = usados + 1;
    Estado.varResultadoPorEtapa[et.id] = res.porSlot;
    salvarEstado();
    tocarSom("apito");
    renderizarEmCampo();
    renderizarEditor();
  }

  function atualizarNumerosEtapa8() {
    const ta = document.getElementById("etapa8-textarea");
    const linhas = (ta.value || "").split("\n").length;
    const nums = [];
    for (let i = 1; i <= Math.max(5, linhas); i++) nums.push(i);
    document.getElementById("etapa8-nums").textContent = nums.join("\n");
  }

  function diagnosticarSintaxeEtapa8(cod) {
    const msgs = [];
    const abre = (cod.match(/\{/g) || []).length;
    const fecha = (cod.match(/\}/g) || []).length;
    if (abre !== fecha) msgs.push("Confira as chaves: a quantidade de '{' e '}' não está igual.");
    if (/min-width\s*:\s*\d+\s*[);]/i.test(cod)) msgs.push("Faltou a unidade 'px' depois do número em min-width.");
    if (/@media\s+[^(\n{]+/i.test(cod) && !/@media\s*(?:screen\s+and\s+)?\(/i.test(cod)) msgs.push("A condição do @media precisa estar entre parênteses: (min-width: 768px).");
    if (/max-width\s*:\s*768/i.test(cod)) msgs.push("Você usou max-width ('até'). Para 'a partir de 768px', use min-width.");
    return msgs;
  }

  function testarLarguraNoIframe(htmlDoc, largura) {
    return new Promise((resolve) => {
      const ifr = document.createElement("iframe");
      ifr.style.cssText = `position:fixed;left:-9999px;top:0;width:${largura}px;height:600px;border:0;visibility:hidden;`;
      document.body.appendChild(ifr);
      ifr.onload = () => {
        try {
          const w = ifr.contentWindow;
          const doc = ifr.contentDocument || w.document;
          const art = doc.querySelector(".artilharia");
          const jogos = doc.querySelector(".jogos");
          const artCols = art ? w.getComputedStyle(art).gridTemplateColumns.trim().split(/\s+/).length : 0;
          const jogosCols = jogos ? w.getComputedStyle(jogos).gridTemplateColumns.trim().split(/\s+/).length : 0;
          resolve({ artCols, jogosCols });
        } catch (e) {
          resolve({ artCols: 0, jogosCols: 0 });
        } finally {
          document.body.removeChild(ifr);
        }
      };
      ifr.srcdoc = htmlDoc;
    });
  }

  async function validarEtapa8(et) {
    const cod = (Estado.codigo8 || "").trim();
    const checks = [];
    const errosSintaxe = diagnosticarSintaxeEtapa8(cod);

    if (!cod) {
      checks.push({ ok: false, msg: "🧤 Defendeu! Você ainda não escreveu sua media query." });
    } else if (errosSintaxe.length) {
      errosSintaxe.forEach((m) => checks.push({ ok: false, msg: "🧤 " + m }));
    } else {
      const { html, css } = montar(Estado.respostas, cod);
      const docCompleto = prepararDocPreview(html, css);
      const r375 = await testarLarguraNoIframe(docCompleto, 375);
      const r800 = await testarLarguraNoIframe(docCompleto, 800);
      const r1280 = await testarLarguraNoIframe(docCompleto, 1280);

      // Base sem o codigo8 para confirmar que o resto do site não quebrou
      const base = montar(Estado.respostas, "");
      const docBase = prepararDocPreview(base.html, base.css);
      const b375 = await testarLarguraNoIframe(docBase, 375);
      const b800 = await testarLarguraNoIframe(docBase, 800);
      const b1280 = await testarLarguraNoIframe(docBase, 1280);

      const ok375 = r375.artCols === 1;
      const ok800 = r800.artCols === 3;
      const ok1280 = r1280.artCols === 3;
      const okIntacto = r375.jogosCols === b375.jogosCols && r800.jogosCols === b800.jogosCols && r1280.jogosCols === b1280.jogosCols;

      checks.push({
        ok: ok375,
        msg: ok375 ? "⚽ Gol! (375px: 1 coluna)" : `🧤 Defendeu! Em 375px ficou com ${r375.artCols} colunas (não deixe a regra fora do @media!).`
      });
      checks.push({
        ok: ok800,
        msg: ok800 ? "⚽ Gol! (800px: 3 colunas)" : `🧤 Defendeu! Em 800px ficou com ${r800.artCols} coluna(s) — confira a condição do @media.`
      });
      checks.push({
        ok: ok1280,
        msg: ok1280 ? "⚽ Gol! (1280px: 3 colunas)" : `🧤 Defendeu! Em 1280px ficou com ${r1280.artCols} coluna(s).`
      });
      checks.push({
        ok: okIntacto,
        msg: okIntacto ? "⚽ Gol! O resto do site continua intacto." : "🧤 Atenção: seu CSS alterou outras seções além da .artilharia."
      });
    }

    Estado.checksEtapa8 = checks;
    const acertos = checks.filter((c) => c.ok).length;
    const total = Math.max(4, checks.length);
    const pts = Math.round((acertos / total) * et.pontos * 10) / 10;
    Estado.notasEtapas[et.id] = pts;
    salvarEstado();

    renderizarChecksEtapa8();
    const resEl = document.getElementById("etapa-score-resultado");
    if (acertos === 4 && checks.length === 4) {
      resEl.textContent = `⚽ GOOOOL! ${pts} / ${et.pontos} pts`;
      resEl.style.color = "#4ade80";
      tocarSom("gol");
      mostrarGol();
    } else {
      resEl.textContent = `🥅 Bola na trave! ${pts} / ${et.pontos} pts`;
      resEl.style.color = "#ffd60a";
      tocarSom("apito");
    }
    renderizarAbasEtapas();
    atualizarHUD();
  }

  function renderizarChecksEtapa8() {
    const cont = document.getElementById("etapa8-checks");
    cont.innerHTML = (Estado.checksEtapa8 || [])
      .map((c) => `<div class="check-item ${c.ok ? "check-ok" : "check-err"}">${c.msg}</div>`)
      .join("");
  }

  /* ==========================================================================
     SIMULADOR DE TELAS & PRÉVIA
     ========================================================================== */
  function prepararDocPreview(html, css) {
    let doc = html;
    if (/<link[^>]*rel=["']stylesheet["'][^>]*href=["']style\.css["'][^>]*>/i.test(doc) ||
        /<link[^>]*href=["']style\.css["'][^>]*rel=["']stylesheet["'][^>]*>/i.test(doc)) {
      doc = doc.replace(/<link[^>]*href=["']style\.css["'][^>]*>/i, `<style>\n${css}\n</style>`);
    }
    if (!doc.includes("<base ")) {
      doc = doc.replace(/<head>/i, `<head>\n  <base href="${SITE_BASE}">`);
    }
    return doc;
  }

  function atualizarSimulador() {
    const { html, css } = montar(Estado.respostas, Estado.codigo8);
    const docHtml = prepararDocPreview(html, css);

    const slider = document.getElementById("sim-slider");
    slider.value = Estado.simLargura;
    document.getElementById("sim-largura-display").textContent = `Largura: ${Estado.simLargura}px`;

    document.querySelectorAll(".btn-aparelho").forEach((b) => {
      b.classList.toggle("ativo", Number(b.dataset.largura) === Estado.simLargura && Number(b.dataset.altura) === Estado.simAltura);
    });

    const wrap = document.getElementById("sim-viewport-wrap");
    const scaleBox = document.getElementById("sim-scale-box");
    const iframe = document.getElementById("sim-iframe");

    // Largura REAL do iframe = largura simulada (essencial para media queries)
    iframe.style.width = Estado.simLargura + "px";
    iframe.style.height = Estado.simAltura + "px";

    const availW = Math.max(320, wrap.clientWidth - 32);
    const scale = Estado.simLargura > availW ? availW / Estado.simLargura : 1;
    scaleBox.style.transform = `scale(${scale})`;
    scaleBox.style.width = Estado.simLargura + "px";
    scaleBox.style.height = Math.round(Estado.simAltura * scale) + "px";
    document.getElementById("sim-zoom").textContent = scale < 1 ? `(zoom ${Math.round(scale * 100)}%)` : "";

    iframe.onload = () => atualizarListaMediaQueries(css, iframe);
    if (iframe.dataset.ultimoDoc !== docHtml) {
      iframe.dataset.ultimoDoc = docHtml;
      iframe.srcdoc = docHtml;
    } else {
      atualizarListaMediaQueries(css, iframe);
    }
  }

  function atualizarListaMediaQueries(css, iframe) {
    const lista = document.getElementById("sim-mq-lista");
    lista.innerHTML = "";
    const conds = [];
    const re = /@media\s+([^{]+)\{/g;
    let m;
    while ((m = re.exec(css))) {
      const c = m[1].trim();
      if (c && !conds.includes(c)) conds.push(c);
    }

    if (!conds.length) {
      lista.innerHTML = '<li style="opacity:.7">Nenhuma @media montada ainda. Avance para a Rodada 3!</li>';
      return;
    }

    conds.forEach((cond) => {
      let ativa = false;
      try {
        if (iframe && iframe.contentWindow && iframe.contentWindow.matchMedia) {
          ativa = iframe.contentWindow.matchMedia(cond).matches;
        }
      } catch (e) {}
      const li = document.createElement("li");
      li.className = ativa ? "ativa" : "";
      li.textContent = `${ativa ? "🟢" : "⚪"} @media ${cond}`;
      lista.appendChild(li);
    });
  }

  function abrirNovaAba() {
    sincronizarNovaAba();
    janelaNovaAba = window.open("site/previa.html", "BrasileiraoPrevia");
    setTimeout(sincronizarNovaAba, 400);
    setTimeout(sincronizarNovaAba, 1100);
  }

  function sincronizarNovaAba() {
    const { html, css } = montar(Estado.respostas, Estado.codigo8);
    const dados = {
      tipo: "ATUALIZAR_PREVIA",
      html: prepararDocPreview(html, css),
      aluno: Estado.aluno,
      ts: Date.now()
    };
    if (canal) { try { canal.postMessage(dados); } catch (e) {} }
    if (janelaNovaAba && !janelaNovaAba.closed) { try { janelaNovaAba.postMessage(dados, "*"); } catch (e) {} }
    try { localStorage.setItem("br_mq_previa_sync", JSON.stringify(dados)); } catch (e) {}
  }

  /* ==========================================================================
     ANIMAÇÕES, SONS & CONFETE
     ========================================================================== */
  function tocarSom(tipo) {
    if (!Estado.somLigado) return;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtx) audioCtx = new Ctx();
      const now = audioCtx.currentTime;
      if (tipo === "apito") {
        const osc = audioCtx.createOscillator();
        const g = audioCtx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(2400, now);
        osc.frequency.setValueAtTime(2600, now + 0.08);
        g.gain.setValueAtTime(0.08, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
        osc.connect(g).connect(audioCtx.destination);
        osc.start(now); osc.stop(now + 0.23);
      } else if (tipo === "gol") {
        [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
          const osc = audioCtx.createOscillator();
          const g = audioCtx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(freq, now + i * 0.07);
          g.gain.setValueAtTime(0.08, now + i * 0.07);
          g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.07 + 0.35);
          osc.connect(g).connect(audioCtx.destination);
          osc.start(now + i * 0.07); osc.stop(now + i * 0.07 + 0.36);
        });
      }
    } catch (e) {}
  }

  function mostrarGol() {
    const ov = document.getElementById("gol-overlay");
    document.getElementById("gol-narrador").textContent = NARRADOR_GOLS[Math.floor(Math.random() * NARRADOR_GOLS.length)];
    ov.classList.remove("oculto");
    soltarConfete(45);
    setTimeout(() => ov.classList.add("oculto"), 2400);
  }

  function soltarConfete(qtd) {
    const canvas = document.getElementById("confete-canvas");
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const t = TIMES[Estado.aluno.time] || TIMES.flamengo;
    const cores = [t.c1, t.c2, "#ffd60a", "#22c55e"];
    const pecas = Array.from({ length: qtd }, () => ({
      x: Math.random() * canvas.width,
      y: -20 - Math.random() * 150,
      w: 8 + Math.random() * 6,
      h: 6 + Math.random() * 6,
      vy: 3 + Math.random() * 4,
      vx: -2 + Math.random() * 4,
      cor: cores[Math.floor(Math.random() * cores.length)]
    }));
    let frames = 0;
    function anim() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      pecas.forEach((p) => {
        p.x += p.vx; p.y += p.vy;
        ctx.fillStyle = p.cor;
        ctx.fillRect(p.x, p.y, p.w, p.h);
      });
      if (++frames < 110) requestAnimationFrame(anim);
      else ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    anim();
  }

  /* ==========================================================================
     CRONÔMETRO & ANTI-COLA OPCIONAL
     ========================================================================== */
  function iniciarCronometro() {
    if (intervaloCrono) clearInterval(intervaloCrono);
    intervaloCrono = setInterval(() => {
      if (!Estado.finalizada) {
        Estado.tempoSegundos++;
        document.getElementById("tempo-cronometro").textContent = formatarTempo(Estado.tempoSegundos);
        if (Estado.tempoSegundos % 10 === 0) salvarEstado();
      }
    }, 1000);
  }

  function formatarTempo(seg) {
    const h = String(Math.floor(seg / 3600)).padStart(2, "0");
    const m = String(Math.floor((seg % 3600) / 60)).padStart(2, "0");
    const s = String(seg % 60).padStart(2, "0");
    return `${h}:${m}:${s}`;
  }

  function configurarAntiCola() {
    if (!CONFIG.antiCola) return;
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "hidden" && Estado.iniciada && !Estado.finalizada) {
        Estado.strikes++;
        Estado.saidasNavegador++;
        salvarEstado();
        document.getElementById("strike-modal-desc").textContent =
          `Você saiu da aba do exercício (saídas registradas: ${Estado.strikes}). O exercício continua liberado.`;
        document.getElementById("modal-strike").classList.remove("oculto");
      }
    });
  }

  /* ==========================================================================
     ENTREGA & COMPROVANTE
     ========================================================================== */
  function entregarExercicio() {
    const nota = calcularNotaTotal();
    const msgConf = Estado.finalizada
      ? "Deseja reenviar sua pontuação atualizada?"
      : `Pronto para entregar o Brasileirão Responsivo?\n\nNota atual: ${nota} / 100 pts.`;
    if (!confirm(msgConf)) return;

    Estado.finalizada = true;
    salvarEstado();

    const varsTotal = Object.keys(Estado.varUsosPorEtapa).reduce((s, k) => s + Number(Estado.varUsosPorEtapa[k] || 0), 0);
    const etapasObj = {
      E1: Number(Estado.notasEtapas[1] || 0),
      E2: Number(Estado.notasEtapas[2] || 0),
      E3: Number(Estado.notasEtapas[3] || 0),
      E4: Number(Estado.notasEtapas[4] || 0),
      E5: Number(Estado.notasEtapas[5] || 0),
      E6: Number(Estado.notasEtapas[6] || 0),
      E7: Number(Estado.notasEtapas[7] || 0),
      E8: Number(Estado.notasEtapas[8] || 0),
      Bonus: Number(Estado.notasEtapas[9] || 0)
    };
    const tObj = TIMES[Estado.aluno.time] || TIMES.flamengo;

    const payload = {
      dataHora: new Date().toLocaleString("pt-BR"),
      nome: Estado.aluno.nome,
      turma: Estado.aluno.turma,
      time: tObj.nome,
      nota,
      tempoTotal: formatarTempo(Estado.tempoSegundos),
      etapas: etapasObj,
      vars: varsTotal,
      tentativas: Estado.tentativasTotal,
      codigoEtapa8: Estado.codigo8 || "",
      strikes: Estado.strikes,
      antiCola: CONFIG.antiCola
    };

    const statusEl = document.getElementById("comp-status-envio");
    if (CONFIG.urlApi && CONFIG.urlApi.startsWith("http")) {
      statusEl.textContent = "⏳ Enviando resultado para a planilha do professor...";
      fetch(CONFIG.urlApi, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain" },
        body: JSON.stringify(payload)
      })
        .then(() => { statusEl.textContent = "✅ Enviado ao servidor do professor! Salve seu comprovante abaixo."; })
        .catch(() => { statusEl.textContent = "⚠️ Sem conexão no momento. Baixe o comprovante abaixo e entregue ao professor."; });
    } else {
      statusEl.textContent = "ℹ️ Envio automático ainda não configurado. Baixe o comprovante abaixo.";
    }

    exibirComprovante(payload);
  }

  function exibirComprovante(payload) {
    const nota = payload.nota;
    const pos = calcularPosicao(nota);
    const zona = infoZona(pos);

    document.getElementById("final-titulo").textContent = pos === 1 ? "🏆 É CAMPEÃO!" : "⚽ Temporada Encerrada!";
    document.getElementById("final-subtitulo").textContent = pos <= 4 ? "Classificado para a Libertadores!" : zona.texto;
    document.getElementById("final-posicao-texto").textContent = `${payload.time} terminou em ${pos}º lugar com ${nota} pontos.`;

    document.getElementById("comp-nome").textContent = payload.nome;
    document.getElementById("comp-turma").textContent = payload.turma;
    document.getElementById("comp-time").textContent = payload.time;
    document.getElementById("comp-nota").textContent = `${nota} / 100 pts`;
    document.getElementById("comp-tempo").textContent = payload.tempoTotal;
    document.getElementById("comp-vars").textContent = String(payload.vars);
    document.getElementById("comp-data").textContent = payload.dataHora;
    const protocolo = dsHash(`${payload.nome}|${payload.turma}|${nota}|${payload.tempoTotal}|br26`).toUpperCase();
    document.getElementById("comp-hash").textContent = protocolo;

    const resumoEl = document.getElementById("comp-resumo-etapas");
    resumoEl.innerHTML = ETAPAS.map((e) => {
      const n = Estado.notasEtapas[e.id] || 0;
      return `<span class="res-et-pill">R${e.rotulo}: <strong>${n}</strong>/${e.pontos}</span>`;
    }).join("");

    document.getElementById("modal-comprovante").classList.remove("oculto");
    if (nota >= 80) {
      tocarSom("gol");
      soltarConfete(80);
    }

    document.getElementById("btn-baixar-comprovante").onclick = () => {
      const txt = [
        "COMPROVANTE — BRASILEIRÃO RESPONSIVO (MEDIA QUERIES CSS)",
        `Professor: ${CONFIG.professor} · ${CONFIG.disciplina}`,
        `Aluno: ${payload.nome}`,
        `Turma: ${payload.turma}`,
        `Time: ${payload.time}`,
        `Nota Final: ${nota} / 100`,
        `Tempo de jogo: ${payload.tempoTotal}`,
        `VARs usados: ${payload.vars}`,
        `Tentativas: ${payload.tentativas}`,
        `Data/Hora: ${payload.dataHora}`,
        `Protocolo: ${protocolo}`
      ].join("\n");
      const blob = new Blob([txt], { type: "text/plain;charset=utf-8" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `comprovante_${payload.nome.replace(/\s+/g, "_")}.txt`;
      a.click();
    };
  }

  /* ==========================================================================
     EVENTOS DE UI
     ========================================================================== */
  function configurarEventos() {
    document.getElementById("form-identificacao").onsubmit = (e) => {
      e.preventDefault();
      const nome = document.getElementById("input-nome-aluno").value.trim();
      const turma = document.getElementById("select-turma-aluno").value;
      if (nome.split(/\s+/).length < 2) {
        alert("Digite seu nome completo (nome e sobrenome).");
        return;
      }
      if (!turma) {
        alert("Selecione sua turma.");
        return;
      }
      Estado.aluno.nome = nome;
      Estado.aluno.turma = turma;
      Estado.iniciada = true;
      aplicarCoresTime(Estado.aluno.time);
      salvarEstado();
      document.getElementById("modal-identificacao").classList.add("oculto");
      iniciarCronometro();
      renderizarTudo();
    };

    document.querySelectorAll(".aba-modo-btn").forEach((b) => {
      b.onclick = () => {
        Estado.modo = b.dataset.modo;
        salvarEstado();
        renderizarModoAtual();
      };
    });

    document.getElementById("btn-ir-campo").onclick = () => {
      if (!Estado.quizRespondido[Estado.etapaAtual]) {
        const fb = document.getElementById("quiz-feedback");
        fb.textContent = "Responda a checagem rápida acima antes de ir para Em campo!";
        fb.style.color = "#ffd60a";
        return;
      }
      Estado.modo = "campo";
      salvarEstado();
      renderizarModoAtual();
    };

    document.querySelectorAll(".aba-editor-item").forEach((b) => {
      b.onclick = () => {
        Estado.arquivoAtivo = b.dataset.arquivo;
        filtroCat = "todas";
        slotSelecionado = null;
        salvarEstado();
        renderizarEditor();
        renderizarBanco();
      };
    });

    document.getElementById("campo-busca-blocos").oninput = (e) => {
      termoBusca = e.target.value;
      renderizarBanco();
    };

    document.getElementById("btn-validar-etapa").onclick = validarEtapaAtual;
    document.getElementById("btn-var").onclick = chamarVar;
    document.getElementById("btn-entregar").onclick = entregarExercicio;

    document.getElementById("btn-som").onclick = () => {
      Estado.somLigado = !Estado.somLigado;
      salvarEstado();
      atualizarHUD();
      if (Estado.somLigado) tocarSom("apito");
    };

    document.getElementById("btn-recomecar").onclick = () => {
      if (confirm("Tem certeza que deseja apagar seu progresso atual e recomeçar do zero?")) {
        localStorage.removeItem(CHAVE_ESTADO);
        window.location.reload();
      }
    };

    // Copiar código da Preleção e modelo da Etapa 8
    document.getElementById("btn-copiar-aula").onclick = () => copiarTexto(document.getElementById("aula-codigo-pre").textContent, "btn-copiar-aula");
    document.getElementById("btn-copiar-modelo8").onclick = () => {
      copiarTexto("@media (______: ____px) {\n  .artilharia {\n    grid-template-columns: ________;\n  }\n}", "btn-copiar-modelo8");
    };

    // Textarea da Etapa 8 (Tab = 2 espaços)
    const ta8 = document.getElementById("etapa8-textarea");
    ta8.addEventListener("input", () => {
      Estado.codigo8 = ta8.value;
      atualizarNumerosEtapa8();
      salvarEstado();
      renderizarEditor();
      sincronizarNovaAba();
    });
    ta8.addEventListener("keydown", (e) => {
      if (e.key === "Tab") {
        e.preventDefault();
        const s = ta8.selectionStart, end = ta8.selectionEnd;
        ta8.value = ta8.value.slice(0, s) + "  " + ta8.value.slice(end);
        ta8.selectionStart = ta8.selectionEnd = s + 2;
        Estado.codigo8 = ta8.value;
        atualizarNumerosEtapa8();
      }
    });

    // Simulador de Telas
    document.getElementById("btn-abrir-previa").onclick = () => {
      document.getElementById("simulador-overlay").classList.remove("oculto");
      atualizarSimulador();
    };
    document.getElementById("btn-fechar-simulador").onclick = () => {
      document.getElementById("simulador-overlay").classList.add("oculto");
    };
    document.getElementById("sim-slider").oninput = (e) => {
      Estado.simLargura = Number(e.target.value);
      Estado.simAltura = 667;
      salvarEstado();
      atualizarSimulador();
    };
    document.querySelectorAll(".btn-aparelho").forEach((b) => {
      b.onclick = () => {
        Estado.simLargura = Number(b.dataset.largura);
        Estado.simAltura = Number(b.dataset.altura);
        salvarEstado();
        atualizarSimulador();
      };
    });
    document.getElementById("btn-nova-aba").onclick = abrirNovaAba;
    window.addEventListener("resize", () => {
      if (!document.getElementById("simulador-overlay").classList.contains("oculto")) {
        atualizarSimulador();
      }
    });

    // Ver Modelo (3 abas)
    document.getElementById("btn-ver-modelo").onclick = () => {
      document.getElementById("modal-modelo").classList.remove("oculto");
    };
    document.querySelectorAll(".modelo-aba").forEach((b) => {
      b.onclick = () => {
        document.querySelectorAll(".modelo-aba").forEach((x) => x.classList.remove("ativa"));
        b.classList.add("ativa");
        document.getElementById("img-modelo-atual").src = `modelo/modelo-${b.dataset.modelo}.png`;
      };
    });

    document.querySelectorAll("[data-fecha-modal]").forEach((b) => {
      b.onclick = () => document.getElementById(b.dataset.fechaModal).classList.add("oculto");
    });
  }

  function copiarTexto(texto, btnId) {
    const btn = document.getElementById(btnId);
    const done = () => {
      const orig = btn.textContent;
      btn.textContent = "✅ Copiado!";
      setTimeout(() => { btn.textContent = orig; }, 1500);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(texto).then(done).catch(done);
    } else {
      done();
    }
  }
})();
