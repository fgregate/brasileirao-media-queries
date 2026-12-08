/* ==========================================================================
   BRASILEIRÃO RESPONSIVO — DADOS, BLOCOS, AULAS E ETAPAS
   (Este arquivo NÃO contém o gabarito. As respostas ficam em hash no
    gabarito.dat.js, gerado pelo professor.)
   Funciona no navegador (variáveis globais) e no Node (module.exports).
   ========================================================================== */

/* -------------------------------- HASH -------------------------------- */
function dsHash(s) {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return (h >>> 0).toString(36);
}
function dsIdBloco(texto) { return "b" + dsHash(texto); }
const SAL = "br26|";

/* -------------------------------- DADOS (FICTÍCIOS) -------------------------------- */
const TIMES = {
  "athletico-pr": { nome: "Athletico-PR", sigla: "CAP", c1: "#c8102e", c2: "#000000" },
  "atletico-mg":  { nome: "Atlético-MG",  sigla: "CAM", c1: "#000000", c2: "#ffffff" },
  "bahia":        { nome: "Bahia",        sigla: "BAH", c1: "#0057b8", c2: "#e41e26" },
  "botafogo":     { nome: "Botafogo",     sigla: "BOT", c1: "#000000", c2: "#ffffff" },
  "bragantino":   { nome: "Bragantino",   sigla: "RBB", c1: "#d71920", c2: "#ffffff" },
  "chapecoense":  { nome: "Chapecoense",  sigla: "CHA", c1: "#0a8f3c", c2: "#ffffff" },
  "corinthians":  { nome: "Corinthians",  sigla: "COR", c1: "#000000", c2: "#ffffff" },
  "coritiba":     { nome: "Coritiba",     sigla: "CFC", c1: "#0a7f3f", c2: "#ffffff" },
  "cruzeiro":     { nome: "Cruzeiro",     sigla: "CRU", c1: "#0033a0", c2: "#ffffff" },
  "flamengo":     { nome: "Flamengo",     sigla: "FLA", c1: "#c8102e", c2: "#000000" },
  "fluminense":   { nome: "Fluminense",   sigla: "FLU", c1: "#7a1f3d", c2: "#0a8f3c" },
  "gremio":       { nome: "Grêmio",       sigla: "GRE", c1: "#0d80bf", c2: "#000000" },
  "internacional":{ nome: "Internacional",sigla: "INT", c1: "#d71920", c2: "#ffffff" },
  "mirassol":     { nome: "Mirassol",     sigla: "MIR", c1: "#f2c200", c2: "#0a8f3c" },
  "palmeiras":    { nome: "Palmeiras",    sigla: "PAL", c1: "#006437", c2: "#ffffff" },
  "remo":         { nome: "Remo",         sigla: "REM", c1: "#0a1f5c", c2: "#ffffff" },
  "santos":       { nome: "Santos",       sigla: "SAN", c1: "#ffffff", c2: "#000000" },
  "sao-paulo":    { nome: "São Paulo",    sigla: "SAO", c1: "#e30613", c2: "#000000" },
  "vasco":        { nome: "Vasco",        sigla: "VAS", c1: "#000000", c2: "#ffffff" },
  "vitoria":      { nome: "Vitória",      sigla: "VIT", c1: "#d71920", c2: "#000000" }
};

// [mandante, visitante, gols mandante, gols visitante, data, hora, estádio]
const JOGOS = [
  ["flamengo", "remo", 3, 0, "Dom 14/12", "16h00", "Maracanã"],
  ["palmeiras", "chapecoense", 2, 1, "Dom 14/12", "16h00", "Allianz Parque"],
  ["cruzeiro", "atletico-mg", 1, 1, "Dom 14/12", "16h00", "Mineirão"],
  ["botafogo", "coritiba", 2, 0, "Dom 14/12", "16h00", "Nilton Santos"],
  ["bahia", "vitoria", 0, 0, "Dom 14/12", "16h00", "Arena Fonte Nova"],
  ["sao-paulo", "corinthians", 2, 2, "Dom 14/12", "16h00", "MorumBIS"],
  ["fluminense", "vasco", 1, 0, "Dom 14/12", "16h00", "Maracanã"],
  ["gremio", "internacional", 3, 1, "Dom 14/12", "16h00", "Arena do Grêmio"],
  ["athletico-pr", "santos", 1, 2, "Dom 14/12", "16h00", "Ligga Arena"],
  ["bragantino", "mirassol", 2, 2, "Dom 14/12", "16h00", "Nabi Abi Chedid"]
];

// [time, vitórias, empates, derrotas, saldo de gols]  (38 jogos cada)
const TABELA = [
  ["flamengo", 25, 8, 5, 41], ["palmeiras", 24, 9, 5, 36], ["cruzeiro", 22, 8, 8, 22],
  ["botafogo", 21, 9, 8, 20], ["bahia", 20, 10, 8, 17], ["sao-paulo", 19, 9, 10, 12],
  ["fluminense", 18, 10, 10, 10], ["corinthians", 17, 11, 10, 7], ["gremio", 16, 12, 10, 6],
  ["internacional", 16, 10, 12, 5], ["atletico-mg", 15, 12, 11, 4], ["athletico-pr", 14, 13, 11, 2],
  ["bragantino", 13, 14, 11, 0], ["vasco", 13, 11, 14, -3], ["santos", 12, 13, 13, -5],
  ["mirassol", 12, 11, 15, -7], ["vitoria", 11, 12, 15, -10], ["coritiba", 10, 13, 15, -14],
  ["chapecoense", 9, 12, 17, -20], ["remo", 7, 11, 20, -31]
];

// Nomes INVENTADOS (nenhum jogador real)
const ARTILHEIROS = [
  ["Nando Portela", "flamengo", 22], ["Kaike Dornelas", "palmeiras", 19], ["Zeca Albuquerque", "cruzeiro", 18],
  ["Tiago Ventura", "botafogo", 16], ["Ruan Bittencourt", "bahia", 15], ["Davi Quaresma", "sao-paulo", 14]
];

/* -------------------------------- GERADORES (blocos prontos) -------------------------------- */
function imgEscudo(id) { return `<img src="img/escudos/${id}.svg" alt="Escudo do ${TIMES[id].nome}">`; }

function genCardJogo(j) {
  const [m, v, gm, gv, data, hora, est] = j;
  return [
    '<article class="jogo">',
    '  <div class="jogo-time">',
    "    " + imgEscudo(m),
    `    <span class="time-nome">${TIMES[m].nome}</span>`,
    `    <strong class="gols">${gm}</strong>`,
    "  </div>",
    '  <div class="jogo-time">',
    "    " + imgEscudo(v),
    `    <span class="time-nome">${TIMES[v].nome}</span>`,
    `    <strong class="gols">${gv}</strong>`,
    "  </div>",
    `  <p class="jogo-info">${data} · ${hora} · ${est}</p>`,
    "</article>"
  ];
}
function zonaDe(pos) {
  if (pos <= 4) return "zona-g4";
  if (pos <= 6) return "zona-lib";
  if (pos <= 12) return "zona-sula";
  if (pos >= 17) return "zona-z4";
  return "";
}
function genLinhaTabela(r, i) {
  const [id, v, e, d, sg] = r;
  const pos = i + 1, pts = v * 3 + e, z = zonaDe(pos);
  return [
    z ? `<tr class="${z}">` : "<tr>",
    `  <td>${pos}</td>`,
    `  <td><span class="time-cel">${imgEscudo(id)}<span>${TIMES[id].nome}</span></span></td>`,
    `  <td><strong>${pts}</strong></td>`,
    '  <td class="col-extra">38</td>',
    `  <td class="col-extra">${v}</td>`,
    `  <td class="col-extra">${e}</td>`,
    `  <td class="col-extra">${d}</td>`,
    `  <td class="col-extra">${sg > 0 ? "+" + sg : sg}</td>`,
    "</tr>"
  ];
}
function genCardArtilheiro(a) {
  return [
    '<article class="artilheiro">',
    '  <img src="img/chuteira.svg" alt="Ícone de chuteira">',
    "  <div>",
    `    <strong>${a[0]}</strong>`,
    `    <span class="art-time">${TIMES[a[1]].nome}</span>`,
    "  </div>",
    `  <span class="art-gols">${a[2]}</span>`,
    "</article>"
  ];
}
const GERADORES = {
  jogos9: () => [].concat(...JOGOS.slice(1).map(genCardJogo)),
  tabela: () => [].concat(...TABELA.map(genLinhaTabela)),
  artilheiros5: () => [].concat(...ARTILHEIROS.slice(1).map(genCardArtilheiro))
};

/* -------------------------------- CATEGORIAS & BANCO DE BLOCOS -------------------------------- */
const CATEGORIAS = {
  html: [
    { id: "h_head", nome: "Documento (head)" },
    { id: "h_img", nome: "Imagens" },
    { id: "h_tab", nome: "Tabela" }
  ],
  css: [
    { id: "c_media", nome: "@media" },
    { id: "c_sel", nome: "Seletores" },
    { id: "c_fonte", nome: "Fonte" },
    { id: "c_tam", nome: "Tamanhos" },
    { id: "c_grid", nome: "Grid" },
    { id: "c_flex", nome: "Flexbox" },
    { id: "c_pos", nome: "Display & Posição" },
    { id: "c_esp", nome: "Espaços" }
  ]
};

// Corretos e distratores MISTURADOS (a ordem de exibição é alfabética). Por etapa.
const BANCO = {
  1: {
    h_head: [
      '<meta charset="UTF-8">',
      '<meta name="charset" content="UTF-8">',
      '<charset="UTF-8">',
      "<meta utf-8>",
      '<meta name="viewport" content="width=device-width, initial-scale=1.0">',
      '<meta name="view-port" content="width=device-width, initial-scale=1.0">',
      '<meta name="viewport" content="width=980px">',
      '<meta viewport="width=device-width">',
      '<meta name="viewport" content="device-width, scale=1">',
      '<link rel="stylesheet" href="style.css">',
      '<link rel="style" href="style.css">',
      '<link rel="stylesheet" href="styles.css">',
      '<style src="style.css">',
      '<script src="style.css"></script>',
      "<title>Central do Brasileirão 2026</title>",
      "<h1>Central do Brasileirão 2026</h1>",
      "<head>Central do Brasileirão 2026</head>",
      "<titulo>Central do Brasileirão 2026</titulo>"
    ]
  },
  2: {
    h_img: [
      '<img src="img/logo-brasileirao.svg" alt="Logo Central do Brasileirão">',
      '<img href="img/logo-brasileirao.svg" alt="Logo Central do Brasileirão">',
      '<img src="imagens/logo-brasileirao.svg" alt="Logo Central do Brasileirão">',
      '<img src="img/logo-brasileirao.svg">',
      '<image src="img/logo-brasileirao.svg" alt="Logo Central do Brasileirão">',
      '<img src="img/estadio.svg" alt="Estádio à noite com refletores acesos">',
      '<img href="img/estadio.svg" alt="Estádio à noite com refletores acesos">',
      '<img src="img/estadio.jpg" alt="Estádio à noite com refletores acesos">',
      '<img src="img/estadio.svg">',
      '<image src="img/estadio.svg" alt="Estádio à noite com refletores acesos">',
      '<img src="img/escudos/flamengo.svg" alt="Escudo do Flamengo">',
      '<img src="escudos/flamengo.svg" alt="Escudo do Flamengo">',
      '<img src="img/escudos/palmeiras.svg" alt="Escudo do Palmeiras">',
      '<img src="img/escudos/flamengo.svg">',
      '<img src="img/escudos/remo.svg" alt="Escudo do Remo">',
      '<img src="img/escudos/remo.png" alt="Escudo do Remo">',
      '<img src="img/escudos/santos.svg" alt="Escudo do Santos">',
      '<img href="img/escudos/remo.svg" alt="Escudo do Remo">',
      '<img src="img/chuteira.svg" alt="Ícone de chuteira">',
      '<img href="img/chuteira.svg" alt="Ícone de chuteira">',
      '<img src="img/chuteira.png" alt="Ícone de chuteira">',
      '<image src="img/chuteira.svg" alt="Ícone de chuteira">'
    ],
    c_tam: ["max-width: 100%;", "height: auto;", "width: 100px;", "max-width: 100px;", "height: 100%;", "min-width: 100%;"]
  },
  3: {
    c_media: [
      "@media (min-width: 768px) {",
      "@media screen and (min-width: 768px) {",
      "@media min-width: 768px {",
      "@media (min-width = 768px) {",
      "@media (min-width: 768) {",
      "@midia (min-width: 768px) {",
      "@media (max-width: 768px) {",
      "@media (min-width: 768px)",
      "@media (min-width: 1024px) {",
      "@media screen and (min-width: 1024px) {",
      "media (min-width: 1024px) {",
      "@media (max-width: 1024px) {",
      "@media (min-width: 1024px)"
    ],
    c_fonte: [
      "font-size: 2.4rem;", "font-size: 3.2rem;", "font-size: 1.1rem;", "font-size: 1.25rem;",
      "font-size: 1rem;", "font-size: 24px", "font-weight: 2.4rem;", "font-size: 2.4;",
      "font-size: 11rem;", "font-weight: 1.1rem;", "font-size: 1.1;"
    ]
  },
  4: {
    c_sel: [".jogos", "#jogos", "jogos", ".jogo"],
    c_grid: [
      "grid-template-columns: repeat(2, 1fr);", "grid-template-columns: repeat(3, 1fr);",
      "grid-template-columns: repeat(2, 100px);", "grid-template-columns: repeat(1fr, 2);",
      "grid-template-rows: repeat(2, 1fr);", "columns: 2;", "grid-template-columns: repeat(4, 1fr);"
    ],
    c_esp: ["padding: 20px;", "margin: 20px;", "padding: 20;", "gap: 20px;", "gap: 24px;", "gap: 24;", "gap: 0px;"]
  },
  5: {
    c_sel: [".btn-menu", "#btn-menu", ".btn_menu", "btn-menu"],
    c_pos: ["display: none;", "display: block;", "visibility: hidden;", "opacity: 0;", "display: inline;"],
    c_flex: ["flex-direction: row;", "flex-direction: column;", "flex-direction: row-reverse;", "flex-wrap: wrap;"],
    c_esp: ["gap: 24px;", "gap: 24;", "gap: 0px;"]
  },
  6: {
    h_tab: [
      '<th class="col-extra">V</th>', '<th class="col_extra">V</th>', '<th id="col-extra">V</th>',
      '<th class="col-extra">SG</th>', '<th class="col_extra">SG</th>', '<th id="col-extra">SG</th>'
    ],
    c_sel: [".col-extra", "col-extra", ".col_extra", "#col-extra"],
    c_pos: ["display: table-cell;", "display: block;", "display: flex;", "visibility: visible;"]
  },
  7: {
    c_sel: [".conteudo", "#conteudo", ".container", "conteudo"],
    c_grid: [
      "grid-template-columns: 2fr 1fr;", "grid-template-columns: 1fr 2fr;",
      "align-items: start;", "align-items: stretch;", "align-items: center;"
    ],
    c_tam: ["max-width: 1200px;", "width: 1200px;", "min-width: 1200px;", "top: 16px;", "top: 16;"],
    c_esp: ["margin: 0 auto;", "margin: auto 0;", "margin: 0;"],
    c_pos: ["position: sticky;", "position: fixed;", "position: absolute;"]
  },
  8: {},
  9: {
    c_media: [
      "@media (orientation: landscape) and (max-width: 1023px) {",
      "@media (orientation: landscape) or (max-width: 1023px) {",
      "@media orientation: landscape {",
      "@media (orientation: horizontal) {"
    ],
    c_tam: ["height: 100vh;", "height: 100%;", "height: 100px;"]
  }
};

// Monta a lista única de blocos { id, texto, tipo, cat, etapas[] }
const BLOCOS = [];
const BLOCO_POR_ID = {};
Object.keys(BANCO).forEach((et) => {
  Object.keys(BANCO[et]).forEach((cat) => {
    BANCO[et][cat].forEach((texto) => {
      const id = dsIdBloco(texto);
      if (!BLOCO_POR_ID[id]) {
        BLOCO_POR_ID[id] = { id, texto, tipo: cat[0] === "h" ? "html" : "css", cat, etapas: [] };
        BLOCOS.push(BLOCO_POR_ID[id]);
      }
      if (!BLOCO_POR_ID[id].etapas.includes(+et)) BLOCO_POR_ID[id].etapas.push(+et);
    });
  });
});

/* -------------------------------- TEMPLATES --------------------------------
   Sintaxe:
     [[s:id|dica]]  espaço (lacuna) para encaixar um bloco
     [[c:id]]       tag de fechamento automática do bloco do espaço "id"
     [[m:id]]       "}" automática que fecha o @media aberto no espaço "id"
     [[G:nome|rótulo]]  bloco pronto gerado (aparece recolhido no editor)
     [[T:id]]       código digitado pelo aluno (Etapa 8)
   Prefixo "@N|" numa linha: a linha só aparece no editor a partir da etapa N.
   Indentação: 2 espaços = 1 nível.                                          */
const HTML_TEMPLATE = `
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  [[s:e1_h0|codificação dos caracteres]]
  [[s:e1_h1|configuração da tela do celular]]
  [[s:e1_h3|título da aba do navegador]]
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Fira+Code:wght@500;700&family=Poppins:wght@400;600;700&display=swap" rel="stylesheet">
  [[s:e1_h2|ligação com o style.css]]
</head>
<body>
  <header class="cabecalho">
    <div class="container cab-inner">
      <a class="logo" href="#inicio">
        [[s:e2_h1|logotipo do site]]
        <span>Central do Brasileirão</span>
      </a>
      <input type="checkbox" id="abre-menu">
      <label for="abre-menu" class="btn-menu" title="Abrir o menu">☰</label>
      <nav class="menu">
        <ul>
          <li><a href="#inicio">Início</a></li>
          <li><a href="#rodada">Rodada</a></li>
          <li><a href="#classificacao">Classificação</a></li>
          <li><a href="#artilharia">Artilharia</a></li>
        </ul>
      </nav>
    </div>
  </header>

  <section class="hero" id="inicio">
    [[s:e2_h2|banner do estádio]]
    <div class="hero-texto">
      <h1>Rodada 38 — A Grande Decisão</h1>
      <p>Quem leva a taça? Acompanhe jogos, classificação e artilharia do Brasileirão 2026.</p>
    </div>
  </section>

  <div class="container">
    <main class="conteudo">
      <section class="rodada" id="rodada">
        <h2 class="secao-titulo">Jogos da rodada</h2>
        <div class="jogos">
          <article class="jogo">
            <div class="jogo-time">
              [[s:e2_h3|escudo do mandante (Flamengo)]]
              <span class="time-nome">Flamengo</span>
              <strong class="gols">3</strong>
            </div>
            <div class="jogo-time">
              [[s:e2_h4|escudo do visitante (Remo)]]
              <span class="time-nome">Remo</span>
              <strong class="gols">0</strong>
            </div>
            <p class="jogo-info">Dom 14/12 · 16h00 · Maracanã</p>
          </article>
          [[G:jogos9|9 cards de jogos prontos]]
        </div>
      </section>

      <aside class="classificacao" id="classificacao">
        <h2 class="secao-titulo">Classificação</h2>
        <table class="tabela">
          <thead>
            <tr>
              <th>Pos</th>
              <th>Time</th>
              <th>Pts</th>
              <th class="col-extra">J</th>
              [[s:e6_h1|coluna V (vitórias)]]
              <th class="col-extra">E</th>
              <th class="col-extra">D</th>
              [[s:e6_h2|coluna SG (saldo de gols)]]
            </tr>
          </thead>
          <tbody>
            [[G:tabela|20 linhas da tabela prontas]]
          </tbody>
        </table>
      </aside>
    </main>

    <section class="artilharia-sec" id="artilharia">
      <h2 class="secao-titulo">Artilharia</h2>
      <div class="artilharia">
        <article class="artilheiro">
          [[s:e2_h5|ícone de chuteira]]
          <div>
            <strong>Nando Portela</strong>
            <span class="art-time">Flamengo</span>
          </div>
          <span class="art-gols">22</span>
        </article>
        [[G:artilheiros5|5 cards de artilheiros prontos]]
      </div>
    </section>
  </div>

  <footer class="rodape">
    <div class="container">
      <p>⚽ Central do Brasileirão 2026 — Dados fictícios — exercício de Media Queries.</p>
    </div>
  </footer>
</body>
</html>`;

const CSS_TEMPLATE = `
/* ===== Central do Brasileirão 2026 — CSS mobile-first ===== */
:root {
  --gramado: #0b2e1a;
  --gramado-2: #14532d;
  --amarelo: #ffd60a;
  --branco: #f8fafc;
  --texto: #0f172a;
  --fundo: #eef3ee;
}
* { margin: 0; padding: 0; box-sizing: border-box; }
body { font-family: 'Poppins', 'Segoe UI', sans-serif; background: var(--fundo); color: var(--texto); line-height: 1.5; }
a { color: inherit; text-decoration: none; }
ul { list-style: none; }

/* --- Imagens fluidas --- */
@2|img {
@2|  [[s:e2_c1|largura máxima da imagem]]
@2|  [[s:e2_c2|altura proporcional]]
@2|}

.container { width: 100%; padding: 0 16px; }

/* --- Cabeçalho e menu (celular) --- */
.cabecalho { background: var(--gramado); color: var(--branco); border-bottom: 4px solid var(--amarelo); }
.cab-inner { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; padding-top: 10px; padding-bottom: 10px; }
.logo { display: flex; align-items: center; gap: 10px; font-weight: 700; font-size: 1.05rem; }
.logo img { width: 40px; height: 40px; }
.menu { display: none; width: 100%; }
#abre-menu:checked ~ .menu { display: block; }
.menu ul { display: flex; flex-direction: column; gap: 12px; list-style: none; padding: 12px 0; }
.menu a { font-weight: 600; }
.btn-menu { display: block; font-size: 28px; cursor: pointer; line-height: 1; padding: 4px 8px; }
#abre-menu { display: none; }

/* --- Hero --- */
.hero { background: var(--gramado-2); color: var(--branco); overflow: hidden; }
.hero img { display: block; margin: 0 auto; }
.hero-texto { padding: 16px; }
.hero h1 { font-size: 1.6rem; line-height: 1.15; }
.hero p { font-size: 1rem; margin-top: 6px; }

/* --- Conteúdo --- */
.secao-titulo { font-size: 1.3rem; margin: 22px 0 12px; border-left: 6px solid var(--amarelo); padding-left: 10px; }
.conteudo { display: grid; gap: 24px; }
.jogos { display: grid; gap: 16px; grid-template-columns: 1fr; }
.jogo { display: grid; gap: 8px; background: #fff; border-radius: 14px; padding: 16px; box-shadow: 0 2px 8px rgba(0, 0, 0, .1); border-top: 4px solid var(--gramado-2); }
.jogo-time { display: flex; align-items: center; gap: 10px; }
.jogo-time img { width: 30px; height: 36px; object-fit: contain; flex-shrink: 0; }
.time-nome { flex: 1; min-width: 0; font-weight: 600; font-size: .9rem; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.gols { font-family: 'Fira Code', monospace; font-size: 1.3rem; background: var(--gramado); color: var(--amarelo); border-radius: 6px; padding: 0 10px; min-width: 34px; text-align: center; }
.jogo-info { font-size: .78rem; color: #475569; border-top: 1px dashed #cbd5e1; padding-top: 8px; margin-top: 2px; }

/* --- Classificação --- */
.classificacao { background: #fff; border-radius: 14px; padding: 12px; box-shadow: 0 2px 8px rgba(0, 0, 0, .1); overflow-x: auto; }
.classificacao .secao-titulo { margin-top: 6px; }
.tabela { width: 100%; border-collapse: collapse; font-size: .8rem; }
.tabela th { text-align: left; background: var(--gramado); color: var(--branco); padding: 8px 6px; font-size: .72rem; }
.tabela td { padding: 6px; border-bottom: 1px solid #e2e8f0; }
.time-cel { display: flex; align-items: center; gap: 8px; white-space: nowrap; }
.time-cel img { width: 20px; height: 24px; object-fit: contain; }
.col-extra { display: none; }
.zona-g4 td:first-child { border-left: 5px solid #16a34a; }
.zona-lib td:first-child { border-left: 5px solid #2563eb; }
.zona-sula td:first-child { border-left: 5px solid #f97316; }
.zona-z4 td:first-child { border-left: 5px solid #dc2626; }

/* --- Artilharia --- */
.artilharia { display: grid; gap: 12px; grid-template-columns: 1fr; }
.artilheiro { display: flex; align-items: center; gap: 12px; background: #fff; border-radius: 14px; padding: 12px 16px; border-left: 6px solid var(--amarelo); box-shadow: 0 2px 8px rgba(0, 0, 0, .1); }
.artilheiro img { width: 40px; height: 40px; flex-shrink: 0; }
.art-time { display: block; font-size: .78rem; color: #475569; }
.art-gols { margin-left: auto; font-family: 'Fira Code', monospace; font-size: 1.6rem; font-weight: 700; color: var(--gramado-2); }

/* --- Rodapé --- */
.rodape { background: var(--gramado); color: #cbd5e1; text-align: center; padding: 20px 0; margin-top: 32px; font-size: .85rem; border-top: 4px solid var(--amarelo); }

/* ===== TABLET: a partir de 768px ===== */
@3|[[s:e3_c1|abrir a media query do tablet]]
@3|  .hero h1 {
@3|    [[s:e3_c2|fonte maior no título]]
@3|  }
@3|  .hero p {
@3|    [[s:e3_c5|fonte maior no texto]]
@3|  }
@4|  [[s:e4_c0|seletor da grade de jogos]] {
@4|    [[s:e4_c1|2 colunas iguais]]
@4|  }
@5|  [[s:e5_c0|seletor do botão hambúrguer]] {
@5|    [[s:e5_c1|esconder o hambúrguer]]
@5|  }
@5|  .menu {
@5|    [[s:e5_c2|mostrar o menu sempre]]
@5|    width: auto;
@5|  }
@5|  .menu ul {
@5|    [[s:e5_c3|itens lado a lado]]
@5|    [[s:e5_c4|espaço entre os itens]]
@5|    padding: 0;
@5|  }
@6|  [[s:e6_c0|seletor das colunas extras]] {
@6|    [[s:e6_c1|mostrar como célula de tabela]]
@6|  }
@3|[[m:e3_c1]]

/* ===== DESKTOP: a partir de 1024px ===== */
@3|[[s:e3_c3|abrir a media query do desktop]]
@3|  .hero h1 {
@3|    [[s:e3_c4|fonte ainda maior no título]]
@3|  }
@3|  .hero p {
@3|    [[s:e3_c6|fonte ainda maior no texto]]
@3|  }
@4|  [[s:e4_c3|seletor da grade de jogos]] {
@4|    [[s:e4_c2|3 colunas iguais]]
@4|    [[s:e4_c5|espaço maior entre os cards]]
@4|  }
@4|  .jogo {
@4|    [[s:e4_c4|mais espaço interno no card]]
@4|  }
@7|  [[s:e7_c0|seletor do layout principal]] {
@7|    [[s:e7_c1|duas colunas: jogos 2 partes, tabela 1 parte]]
@7|    [[s:e7_c2|alinhar pelo topo]]
@7|  }
@7|  .container {
@7|    [[s:e7_c3|largura máxima]]
@7|    [[s:e7_c4|centralizar na tela]]
@7|  }
@7|  .classificacao {
@7|    [[s:e7_c5|ficar grudada ao rolar]]
@7|    [[s:e7_c6|distância do topo]]
@7|  }
@3|[[m:e3_c3]]

/* ===== PRORROGAÇÃO: celular deitado (bônus) ===== */
@9|[[s:e9_c1|abrir a media query do celular deitado]]
@9|  .hero {
@9|    [[s:e9_c2|altura da tela inteira]]
@9|  }
@9|[[m:e9_c1]]

/* ===== SEU CÓDIGO (Etapa 8) ===== */
@8|[[T:codigo8]]`;

const MEDIA_FAIXAS = { e3_c1: "tablet", e3_c3: "desktop", e9_c1: "bonus" };

/* -------------------------------- PARSER -------------------------------- */
const RE_TOKEN = /\[\[(s|c|m|G|T):(\w+)(?:\|([^\]]*))?\]\]/g;

function parseTemplate(src, tipo) {
  const linhas = [];
  const slots = [];
  let regra = 0, dentro = false;
  src.replace(/^\n/, "").replace(/\s+$/, "").split("\n").forEach((bruta) => {
    let estagio = 0, linha = bruta;
    const mt = linha.match(/^@(\d+)\|/);
    if (mt) { estagio = +mt[1]; linha = linha.slice(mt[0].length); }
    const espacos = linha.match(/^ */)[0].length;
    const texto = linha.trim();
    const literal = texto.replace(RE_TOKEN, "");
    const abreRegra = tipo === "css" && literal.includes("{") && !literal.includes("}");
    if (abreRegra) regra++;
    const partes = [];
    let ultimo = 0, m;
    RE_TOKEN.lastIndex = 0;
    while ((m = RE_TOKEN.exec(texto))) {
      if (m.index > ultimo) partes.push({ k: "t", v: texto.slice(ultimo, m.index) });
      const k = m[1], id = m[2], ph = m[3] || "";
      if (k === "s") {
        const grupo = tipo === "css" && !abreRegra && dentro ? "r" + regra : null;
        const etapa = +(id.match(/^e(\d+)_/) || [0, 0])[1];
        partes.push({ k: "s", id, ph });
        slots.push({ id, ph, grupo, tipo, etapa });
      } else {
        partes.push({ k, id, ph });
      }
      ultimo = m.index + m[0].length;
    }
    if (ultimo < texto.length) partes.push({ k: "t", v: texto.slice(ultimo) });
    if (abreRegra) dentro = true;
    if (tipo === "css" && literal.includes("}") && !literal.includes("{")) dentro = false;
    linhas.push({ ind: Math.floor(espacos / 2), estagio, partes });
  });
  return { linhas, slots };
}

const HTML_P = parseTemplate(HTML_TEMPLATE, "html");
const CSS_P = parseTemplate(CSS_TEMPLATE, "css");
const SLOTS = HTML_P.slots.concat(CSS_P.slots);
const SLOT_POR_ID = {};
SLOTS.forEach((s) => { SLOT_POR_ID[s.id] = s; });
const MEDIA_ABRE = new Set();
CSS_P.linhas.forEach((l) => l.partes.forEach((p) => { if (p.k === "m") MEDIA_ABRE.add(p.id); }));

/* -------------------------------- ETAPAS (metadados) -------------------------------- */
const ETAPAS = [
  {
    id: 1, rotulo: "1", titulo: "Concentração", pontos: 10, tempo: 12,
    enunciado: "Antes do jogo, o técnico posiciona o time. No <code>&lt;head&gt;</code> do site vamos configurar a tela do celular e ligar o CSS.",
    passos: [
      "No <strong>index.html</strong>, encaixe a <code>&lt;meta&gt;</code> da <strong>codificação de caracteres</strong> (acentos): <code>charset=\"UTF-8\"</code>.",
      "Encaixe a <code>&lt;meta&gt;</code> <strong>viewport</strong>: nome <code>viewport</code>, com <code>width=device-width, initial-scale=1.0</code>.",
      "Encaixe o <strong>título da aba</strong> do navegador com a tag <code>&lt;title&gt;</code>: <em>Central do Brasileirão 2026</em>.",
      "Encaixe a <strong>ligação</strong> com o arquivo <code>style.css</code>: tag <code>&lt;link&gt;</code> com <code>rel=\"stylesheet\"</code>."
    ],
    dicas: [
      "A meta viewport tem <strong>name=\"viewport\"</strong> (tudo junto, sem hífen) e o conteúdo <strong>width=device-width</strong>.",
      "O título da aba é a tag <code>&lt;title&gt;</code>, não um título <code>&lt;h1&gt;</code>.",
      "O arquivo de estilos é <code>style.css</code> (no singular) e o <code>rel</code> certo é <code>stylesheet</code>."
    ]
  },
  {
    id: 2, rotulo: "2", titulo: "Escalação", pontos: 10, tempo: 15,
    enunciado: "Hora de escalar as imagens! Vamos inserir o logo, o banner do estádio e os escudos do primeiro jogo — e fazer as imagens ficarem <strong>fluidas</strong>.",
    passos: [
      "No <strong>index.html</strong>, logotipo: <code>img/logo-brasileirao.svg</code>, com <code>alt=\"Logo Central do Brasileirão\"</code>.",
      "Banner: <code>img/estadio.svg</code>, com <code>alt=\"Estádio à noite com refletores acesos\"</code>.",
      "Escudos do <strong>1º jogo</strong>: mandante <strong>Flamengo</strong> (<code>img/escudos/flamengo.svg</code>) e visitante <strong>Remo</strong> (<code>img/escudos/remo.svg</code>), cada um com o <code>alt</code> \"Escudo do ...\".",
      "Ícone de chuteira do 1º artilheiro: <code>img/chuteira.svg</code>, <code>alt=\"Ícone de chuteira\"</code>.",
      "No <strong>style.css</strong>, na regra <code>img</code>: largura máxima de 100% e altura proporcional (automática)."
    ],
    dicas: [
      "Imagem usa a tag <code>&lt;img&gt;</code> com <strong>src</strong> (caminho do arquivo). <code>href</code> é para links.",
      "As imagens ficam na pasta <code>img/</code>; os escudos, em <code>img/escudos/</code>. Confira o <strong>time</strong> e o <strong>nome do arquivo</strong>.",
      "O texto do <code>alt</code> descreve a imagem para quem não pode vê-la — nunca esqueça dele.",
      "<code>max-width: 100%</code> nunca deixa a imagem passar da largura do espaço onde ela está.",
      "Desafio sem nota: abra a prévia em 375px, troque o <code>max-width</code> por outro bloco e veja o banner estourar!"
    ]
  },
  {
    id: 3, rotulo: "3", titulo: "Apito inicial: o @media", pontos: 10, tempo: 15,
    enunciado: "O título e o texto do hero ficam pequenos no celular e crescem em telas maiores. Você vai escrever suas <strong>primeiras media queries</strong>.",
    passos: [
      "No <strong>style.css</strong>, abra a media query do <strong>tablet</strong>: <code>@media</code> + condição <strong>a partir de 768px</strong> (<code>min-width</code>) + chave <code>{</code>. O <code>}</code> que fecha aparece sozinho.",
      "Dentro dela, o título <code>.hero h1</code> fica com <strong>2.4rem</strong> e o texto <code>.hero p</code> com <strong>1.1rem</strong>.",
      "Abra a media query do <strong>desktop</strong>: <strong>a partir de 1024px</strong>.",
      "Dentro dela, o título fica com <strong>3.2rem</strong> e o texto com <strong>1.25rem</strong>.",
      "Teste na prévia: arraste a régua e veja os 🟢 do painel \"Media queries ativas\"."
    ],
    dicas: [
      "Receita do @media: <code>@media</code> espaço <code>(condição)</code> espaço <code>{</code>. A condição tem <strong>parênteses</strong>, <strong>dois-pontos</strong> e <strong>px</strong>.",
      "<code>min-width</code> = \"a partir de\" (daqui pra frente). <code>max-width</code> = \"até\".",
      "Em <code>font-size</code> o valor precisa de unidade (<code>rem</code>) e termina com <code>;</code>.",
      "Estamos fazendo <strong>mobile-first</strong>: o CSS de fora vale para o celular; os @media só ajustam telas maiores."
    ]
  },
  {
    id: 4, rotulo: "4", titulo: "Tabelinha no Grid", pontos: 15, tempo: 18,
    enunciado: "Os 10 cards de jogos ficam em <strong>1 coluna</strong> no celular, <strong>2</strong> no tablet e <strong>3</strong> no desktop. Várias regras podem morar <strong>dentro do mesmo @media</strong>: encaixe as novas logo abaixo das da etapa 3, antes do <code>}</code>.",
    passos: [
      "<strong>Tablet:</strong> escolha o seletor da grade de jogos e coloque <strong>2 colunas iguais</strong>.",
      "<strong>Desktop:</strong> o mesmo seletor, com <strong>3 colunas iguais</strong> e <strong>espaço (gap) de 24px</strong> entre os cards.",
      "<strong>Desktop:</strong> na regra <code>.jogo</code>, <strong>mais espaço interno</strong> no card: 20px."
    ],
    dicas: [
      "A classe da grade de jogos é <strong>jogos</strong> (plural); <code>.jogo</code> é cada card. Classe começa com <strong>ponto</strong> (.).",
      "<code>repeat(3, 1fr)</code> = 3 colunas de tamanhos iguais.",
      "Espaço <strong>dentro</strong> do card = <code>padding</code>; espaço <strong>entre</strong> os cards = <code>gap</code>; <code>margin</code> é o espaço de fora."
    ]
  },
  {
    id: 5, rotulo: "5", titulo: "Menu que dribla a tela", pontos: 15, tempo: 18,
    enunciado: "No celular, o menu fica escondido e abre pelo botão <strong>☰</strong>. A partir de 768px o ☰ some e o menu fica em linha. O HTML do ☰ e o CSS do celular já estão prontos — veja na Preleção.",
    passos: [
      "<strong>Dentro do @media do tablet</strong>: escolha o seletor do <strong>botão hambúrguer</strong> e <strong>esconda</strong> o botão.",
      "Na regra <code>.menu</code>: <strong>mostre</strong> o menu sempre (como bloco).",
      "Na regra <code>.menu ul</code>: itens <strong>lado a lado</strong> (direção em linha) e <strong>espaço de 24px</strong> entre eles."
    ],
    dicas: [
      "O botão é a <code>&lt;label&gt;</code> de classe <code>btn-menu</code> (com hífen, ponto na frente no CSS).",
      "<code>display: none</code> remove o elemento da tela; <code>visibility: hidden</code> e <code>opacity: 0</code> só o escondem, mas ele continua ocupando espaço.",
      "No Flexbox, <code>flex-direction: row</code> coloca os itens em linha, e <code>column</code> um embaixo do outro.",
      "Teste em 375px: clique no ☰. Depois arraste a régua até 800px: o ☰ precisa sumir!"
    ]
  },
  {
    id: 6, rotulo: "6", titulo: "Classificação enxuta", pontos: 10, tempo: 12,
    enunciado: "Tabela larga quebra o celular. No celular mostramos só <strong>Pos, Time e Pts</strong>; as colunas J, V, E, D e SG têm a classe <code>col-extra</code> e só aparecem a partir de 768px.",
    passos: [
      "No <strong>index.html</strong>, no cabeçalho da tabela, coloque a classe <code>col-extra</code> nas colunas <strong>V</strong> e <strong>SG</strong> (as outras já estão prontas).",
      "No <strong>style.css</strong>, dentro do @media do tablet: escolha o seletor das <strong>colunas extras</strong>.",
      "Faça-as aparecerem como <strong>célula de tabela</strong> (o tipo de display certo para colunas)."
    ],
    dicas: [
      "A classe é <strong>col-extra</strong> (com hífen). Classe usa <code>class=</code>; <code>id=</code> é outra coisa.",
      "Voltar com <code>display: block</code> bagunça a tabela: células precisam de <code>display: table-cell</code>.",
      "Teste: arraste a régua de 700px para 800px e veja as colunas J V E D SG aparecendo."
    ]
  },
  {
    id: 7, rotulo: "7", titulo: "Formação do desktop", pontos: 15, tempo: 15,
    enunciado: "Em telas grandes o layout muda por inteiro: <strong>jogos à esquerda</strong> e <strong>classificação na lateral direita</strong>, com tudo centralizado e a tabela grudada ao rolar.",
    passos: [
      "<strong>Dentro do @media do desktop</strong>: escolha o seletor do <strong>layout principal</strong> (o <code>&lt;main&gt;</code>) e crie <strong>duas colunas: 2fr e 1fr</strong>, alinhadas pelo <strong>topo</strong>.",
      "Na regra <code>.container</code>: <strong>largura máxima de 1200px</strong> e <strong>centralize</strong> na tela.",
      "Na regra <code>.classificacao</code>: <strong>grudada</strong> (sticky) a <strong>16px do topo</strong> ao rolar."
    ],
    dicas: [
      "O <code>&lt;main&gt;</code> tem a classe <strong>conteudo</strong>; já <strong>container</strong> é a caixa que limita a largura.",
      "<code>max-width</code> deixa a caixa <strong>encolher</strong> em telas menores; <code>width: 1200px</code> fixa quebraria o tablet.",
      "Centralizar uma caixa de largura limitada: <code>margin: 0 auto</code> (0 em cima/baixo, automático nas laterais).",
      "<code>position: sticky</code> com <code>top</code> faz a caixa \"grudar\" ao rolar a página."
    ]
  },
  {
    id: 8, rotulo: "8", titulo: "Disputa de pênaltis", pontos: 15, tempo: 20, digitada: true,
    enunciado: "Única etapa em que você <strong>digita</strong>! A artilharia está em 1 coluna. <strong>A partir de 768px</strong>, ela deve virar <strong>3 colunas iguais</strong>. Escreva a media query completa.",
    passos: [
      "Copie o modelo com lacunas e cole na área de código.",
      "Troque cada <code>______</code> pelo que falta: a <strong>condição</strong> (min-width), o valor em <strong>px</strong> e as <strong>colunas</strong>.",
      "Clique em <strong>Validar Etapa</strong>: o programa testa seu código em 375px, 800px e 1280px, como um pênalti!"
    ],
    dicas: [
      "Receita: <code>@media (min-width: 768px) {</code> ... <code>}</code>. Não esqueça parênteses, <code>px</code> e as chaves.",
      "A regra de colunas fica <strong>dentro</strong> do @media, e a classe é <code>.artilharia</code>.",
      "3 colunas iguais: <code>repeat(3, 1fr)</code> (ou <code>1fr 1fr 1fr</code> — os dois valem)."
    ]
  },
  {
    id: 9, rotulo: "B", titulo: "Prorrogação: celular deitado", pontos: 5, tempo: 8, bonus: true,
    enunciado: "Bônus (+5, a nota máxima continua 100): quando o celular está <strong>deitado</strong>, o hero deve ocupar a <strong>tela inteira</strong>. Vamos combinar condições com <code>and</code>.",
    passos: [
      "No <strong>style.css</strong>, abra uma media query para <strong>celular deitado</strong>: <code>orientation: landscape</code> <strong>e</strong> largura <strong>até 1023px</strong> (combine com <code>and</code>).",
      "Dentro dela, o <code>.hero</code> deve ter a <strong>altura de 100% da altura da tela</strong> (<code>vh</code>).",
      "Teste na prévia com o botão \"📱↔ Celular deitado\"."
    ],
    dicas: [
      "Condições juntas: <code>(orientation: landscape) and (max-width: 1023px)</code> — cada uma com seus parênteses.",
      "<code>and</code> = as duas precisam valer. <code>or</code> não funciona assim em media queries.",
      "<code>100vh</code> = 100% da altura visível da tela; <code>100%</code> depende do pai."
    ]
  }
];
ETAPAS.forEach((e) => { e.slots = SLOTS.filter((s) => s.etapa === e.id); });

/* -------------------------------- AULAS (Preleção) -------------------------------- */
const AULAS = {
  1: {
    titulo: "Por que o celular \"finge\" ter 980px",
    texto: "<p>No celular, o navegador antigo <strong>finge que a tela tem ~980px</strong> e depois encolhe tudo. Resultado: o site vira miniatura e as suas media queries nem disparam!</p><p>A tag <code>&lt;meta name=\"viewport\"&gt;</code> avisa: <strong>\"use a largura REAL do aparelho\"</strong>. Sem ela, nada de responsivo.</p><p>Aproveite para ligar o CSS ao HTML com <code>&lt;link&gt;</code>.</p>",
    codigo: "<head>\n  <meta charset=\"UTF-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n  <title>Meu site</title>\n  <link rel=\"stylesheet\" href=\"style.css\">\n</head>",
    lang: "html",
    labs: ["viewport"],
    quiz: { pergunta: "O que acontece num celular se faltar a meta viewport?", opcoes: ["O site aparece reduzido, como se a tela tivesse ~980px, e as media queries não funcionam direito", "O site fica sem cores", "O site carrega mais rápido"], correta: 0 }
  },
  2: {
    titulo: "Imagens fluidas",
    texto: "<p>Imagem entra com <code>&lt;img src=\"caminho\" alt=\"descrição\"&gt;</code>. O <code>alt</code> descreve a imagem para leitores de tela.</p><p>Uma imagem grande (nosso banner tem 1200px) <strong>estoura</strong> a tela do celular. A cura, em 2 linhas: <code>max-width: 100%</code> (nunca passa do espaço disponível) e <code>height: auto</code> (mantém a proporção).</p>",
    codigo: "<img src=\"img/escudos/flamengo.svg\" alt=\"Escudo do Flamengo\">\n\n/* style.css */\nimg {\n  max-width: 100%;\n  height: auto;\n}",
    lang: "css",
    labs: [],
    quiz: { pergunta: "Qual regra impede a imagem de passar da largura da tela?", opcoes: ["height: 100%;", "max-width: 100%;", "width: 100px;"], correta: 1 }
  },
  3: {
    titulo: "Anatomia do @media",
    texto: "<p>Uma <strong>media query</strong> é uma regra com condição: \"só vale se a tela tiver tal largura\". Ela tem <strong>chaves próprias</strong>, com regras CSS normais lá dentro.</p><p><code>min-width</code> = <strong>\"a partir de\"</strong> (→). <code>max-width</code> = <strong>\"até\"</strong> (←).</p><p>Usamos <strong>mobile-first</strong>: o CSS base é do celular e os <code>@media (min-width)</code> ajustam telas maiores. Breakpoints do exercício: <strong>768px</strong> (tablet) e <strong>1024px</strong> (desktop).</p>",
    codigo: "/* base: vale para TODAS as telas */\n.hero h1 { font-size: 1.6rem; }\n\n/* a partir de 768px */\n@media (min-width: 768px) {   /* ← @media + (condição) + { abre */\n  .hero h1 {                  /* ← regras normais lá dentro */\n    font-size: 2.4rem;\n  }\n}                             /* ← } fecha o @media */",
    lang: "css",
    labs: ["camisa", "minmax"],
    quiz: { pergunta: "A condição (min-width: 768px) vale para quais telas?", opcoes: ["De 768px para cima", "Só até 768px", "Só exatamente 768px"], correta: 0 }
  },
  4: {
    titulo: "Grid que se reorganiza",
    texto: "<p>A grade de jogos já é <code>display: grid</code> com <code>grid-template-columns: 1fr</code> (1 coluna). Em telas maiores, só <strong>trocamos o número de colunas</strong> dentro de um @media.</p><p><code>repeat(3, 1fr)</code> = 3 colunas iguais. Você pode ter <strong>várias regras dentro do mesmo @media</strong>: elas se somam.</p>",
    codigo: ".jogos { display: grid; grid-template-columns: 1fr; }\n\n@media (min-width: 768px) {\n  .jogos { grid-template-columns: repeat(2, 1fr); }\n}\n@media (min-width: 1024px) {\n  .jogos { grid-template-columns: repeat(3, 1fr); }\n}",
    lang: "css",
    labs: ["grid"],
    quiz: { pergunta: "Como pedir 3 colunas de tamanhos iguais?", opcoes: ["columns: 3;", "grid-template-columns: repeat(3, 1fr);", "grid-template-rows: repeat(3, 1fr);"], correta: 1 }
  },
  5: {
    titulo: "O menu hambúrguer",
    texto: "<p>No celular o menu fica <strong>escondido</strong> e abre pelo botão ☰. O truque usa um <code>checkbox</code> escondido: quando marcado, o menu aparece. Em telas grandes, o ☰ some e o menu fica em linha.</p><p>O código abaixo <strong>já está pronto</strong> (HTML e CSS do celular) — você só escreve o que muda no @media. Pode copiar!</p>",
    codigo: "<!-- HTML (já pronto) -->\n<input type=\"checkbox\" id=\"abre-menu\">\n<label for=\"abre-menu\" class=\"btn-menu\">☰</label>\n<nav class=\"menu\"><ul> ... </ul></nav>\n\n/* CSS do celular (já pronto) */\n.menu { display: none; }\n#abre-menu:checked ~ .menu { display: block; }\n.menu ul { display: flex; flex-direction: column; gap: 12px; list-style: none; }\n.btn-menu { display: block; font-size: 28px; cursor: pointer; }\n#abre-menu { display: none; }",
    lang: "css",
    labs: ["esconde"],
    quiz: { pergunta: "No tablet, o botão ☰ deve...", opcoes: ["Sumir, com display: none", "Ficar maior", "Virar vermelho"], correta: 0 }
  },
  6: {
    titulo: "Esconde-esconde de colunas",
    texto: "<p>Uma tabela com 8 colunas não cabe no celular. A estratégia: <strong>mostrar só o essencial</strong> e deixar o resto para telas maiores.</p><p>As colunas extras ganham a classe <code>col-extra</code>. No celular: <code>display: none</code>. No tablet: <code>display: table-cell</code> (o display natural das células).</p>",
    codigo: ".col-extra { display: none; }          /* celular */\n\n@media (min-width: 768px) {\n  .col-extra { display: table-cell; }  /* tablet em diante */\n}",
    lang: "css",
    labs: ["esconde"],
    quiz: { pergunta: "Por que NÃO usar display: block para mostrar a coluna de volta?", opcoes: ["Porque quebra a tabela: células precisam de table-cell", "Porque block é mais lento", "Porque block não existe"], correta: 0 }
  },
  7: {
    titulo: "O layout inteiro muda",
    texto: "<p>No desktop sobra espaço: colocamos os jogos <strong>à esquerda</strong> e a classificação na <strong>lateral</strong> com <code>grid-template-columns: 2fr 1fr</code>.</p><p>Para a página não esticar demais, a caixa <code>.container</code> ganha <code>max-width: 1200px</code> e <code>margin: 0 auto</code>. <strong>Largura fixa (width) quebraria telas menores; max-width não.</strong></p><p>E lembre: <strong>a ordem importa</strong> — o @media do desktop vem <em>depois</em> do tablet para vencer na cascata.</p>",
    codigo: "@media (min-width: 1024px) {\n  .conteudo { grid-template-columns: 2fr 1fr; align-items: start; }\n  .container { max-width: 1200px; margin: 0 auto; }\n  .classificacao { position: sticky; top: 16px; }\n}",
    lang: "css",
    labs: ["ordem"],
    quiz: { pergunta: "Por que usar max-width: 1200px em vez de width: 1200px?", opcoes: ["Porque max-width deixa a caixa encolher em telas menores", "Porque width não existe", "Porque max-width é mais colorido"], correta: 0 }
  },
  8: {
    titulo: "Agora é com você!",
    texto: "<p>Você já viu a receita três vezes. Agora <strong>escreva a sua</strong>:</p><ol><li>@media + condição entre parênteses + <code>{</code></li><li>a regra normal lá dentro (seletor + chaves)</li><li>feche o @media com <code>}</code></li></ol><p>O programa vai testar seu CSS em <strong>3 larguras</strong> (375, 800 e 1280px) e conferir também que o resto do site continua funcionando.</p>",
    codigo: "@media (______: ____px) {\n  .artilharia {\n    grid-template-columns: ________;\n  }\n}",
    lang: "css",
    labs: [],
    quiz: { pergunta: "Onde ficam as regras do @media?", opcoes: ["Dentro das chaves do próprio @media", "Antes do @media", "Em outro arquivo, sem chaves"], correta: 0 }
  },
  9: {
    titulo: "Combinando condições",
    texto: "<p>Dá para juntar condições com <code>and</code>: todas precisam valer. <code>orientation: landscape</code> significa \"tela mais larga do que alta\" — celular <strong>deitado</strong>.</p><p>Cada condição fica no seu <strong>parêntese</strong>. Em media queries, <code>or</code> não funciona como você pensa (a vírgula faz o \"ou\").</p>",
    codigo: "@media (orientation: landscape) and (max-width: 1023px) {\n  .hero { height: 100vh; }\n}",
    lang: "css",
    labs: ["deita"],
    quiz: { pergunta: "Qual junta duas condições que precisam valer ao mesmo tempo?", opcoes: ["and", "or", "plus"], correta: 0 }
  }
};

/* -------------------------------- MONTAGEM DO CÓDIGO -------------------------------- */
function extrairTagFechamento(abertura) {
  const m = (abertura || "").match(/^<([a-zA-Z0-9]+)/);
  if (!m) return "";
  const t = m[1].toLowerCase();
  return ["img", "link", "meta", "input", "br", "hr"].includes(t) ? "" : `</${t}>`;
}

function renderizarTemplate(P, respostas, codigo8) {
  const out = [];
  let pulando = null;
  const texto = (id) => { const b = BLOCO_POR_ID[respostas[id]]; return b ? b.texto : ""; };
  P.linhas.forEach((l) => {
    if (pulando) {
      if (l.partes.some((p) => p.k === "m" && p.id === pulando)) pulando = null;
      return;
    }
    for (const p of l.partes) {
      if (p.k === "s" && MEDIA_ABRE.has(p.id) && !texto(p.id)) { pulando = p.id; return; }
    }
    const recuo = "  ".repeat(l.ind);
    let linha = "", especial = false, multi = null;
    l.partes.forEach((p) => {
      if (p.k === "t") linha += p.v;
      else if (p.k === "s") { especial = true; linha += texto(p.id); }
      else if (p.k === "c") { especial = true; linha += extrairTagFechamento(texto(p.id)); }
      else if (p.k === "m") { especial = true; linha += texto(p.id) ? "}" : ""; }
      else if (p.k === "G") { especial = true; multi = GERADORES[p.id](); }
      else if (p.k === "T") { especial = true; multi = (codigo8 || "").replace(/\s+$/, "").split("\n"); if (multi.length === 1 && !multi[0]) multi = null; }
    });
    if (multi) { multi.forEach((m) => out.push(m ? recuo + m : "")); return; }
    if (especial && !linha.trim()) return;
    out.push(linha ? recuo + linha : "");
  });
  return out.join("\n");
}

function montar(respostas, codigo8) {
  return { html: renderizarTemplate(HTML_P, respostas || {}, ""), css: renderizarTemplate(CSS_P, respostas || {}, codigo8 || "") };
}

/* -------------------------------- CORREÇÃO -------------------------------- */
function hashSlot(chave, blocoId) { return dsHash(SAL + chave + "|" + blocoId); }

// Devolve { porSlot: {id: true|false}, acertos, total } de uma etapa (exceto a digitada).
function avaliarSlots(etapaId, respostas, GAB) {
  const et = ETAPAS.find((e) => e.id === etapaId);
  const porSlot = {};
  let acertos = 0;
  const grupos = {};
  et.slots.forEach((sl) => {
    if (sl.grupo) (grupos[sl.grupo] = grupos[sl.grupo] || []).push(sl);
    else {
      const bid = respostas[sl.id];
      const ok = !!bid && (GAB.s[sl.id] || []).indexOf(hashSlot(sl.id, bid)) !== -1;
      porSlot[sl.id] = ok;
      if (ok) acertos++;
    }
  });
  Object.keys(grupos).forEach((g) => {
    const pool = (GAB.g[g] || []).map((alts) => alts.slice());
    grupos[g].forEach((sl) => {
      const bid = respostas[sl.id];
      let ok = false;
      if (bid) {
        const h = hashSlot(g, bid);
        const idx = pool.findIndex((alts) => alts.indexOf(h) !== -1);
        if (idx !== -1) { ok = true; pool.splice(idx, 1); }
      }
      porSlot[sl.id] = ok;
      if (ok) acertos++;
    });
  });
  return { porSlot, acertos, total: et.slots.length };
}

function pontosEtapa(etapaId, acertos, total) {
  const et = ETAPAS.find((e) => e.id === etapaId);
  return total ? (acertos / total) * et.pontos : 0;
}

/* -------------------------------- GERADOR DE GABARITO (hash) --------------------------------
   fonte: { "slots": { "e1_h0": ["texto aceito 1", "texto aceito 2"], ... } }          */
function gerarGabaritoDat(fonte) {
  const erros = [];
  const out = { s: {}, g: {} };
  const respostas = (fonte && fonte.slots) || {};
  SLOTS.forEach((sl) => {
    const lista = respostas[sl.id];
    if (!Array.isArray(lista) || !lista.length) { erros.push("Slot sem resposta no gabarito: " + sl.id); return; }
    const hs = [];
    lista.forEach((t) => {
      const bid = dsIdBloco(t);
      if (!BLOCO_POR_ID[bid]) { erros.push(`Resposta de ${sl.id} não existe no banco de blocos: ${t}`); return; }
      hs.push(hashSlot(sl.grupo || sl.id, bid));
    });
    if (sl.grupo) (out.g[sl.grupo] = out.g[sl.grupo] || []).push(hs);
    else out.s[sl.id] = hs;
  });
  Object.keys(respostas).forEach((k) => { if (!SLOT_POR_ID[k]) erros.push("Chave do gabarito sem slot: " + k); });
  const dat = "/* gerado automaticamente - não editar */\nconst GAB=" + JSON.stringify(out) + ";\nif (typeof module !== 'undefined') module.exports = GAB;\n";
  return { dat, erros, gab: out };
}

if (typeof module !== "undefined") {
  module.exports = {
    dsHash, dsIdBloco, SAL, TIMES, JOGOS, TABELA, ARTILHEIROS, GERADORES, CATEGORIAS, BANCO, BLOCOS, BLOCO_POR_ID,
    HTML_P, CSS_P, SLOTS, SLOT_POR_ID, MEDIA_ABRE, MEDIA_FAIXAS, ETAPAS, AULAS, montar, extrairTagFechamento,
    avaliarSlots, pontosEtapa, hashSlot, gerarGabaritoDat, parseTemplate
  };
}
