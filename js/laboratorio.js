/* Laboratórios interativos de Media Queries — "Brasileirão Responsivo"
   API: window.Laboratorio = { lista, montar(labId, elemento[, opcoes]), destruir(elemento) }
   opcoes (opcional, útil p/ testes): { largura: número } valor inicial da régua. */
(function () {
  'use strict';

  var LISTA = [
    { id: 'viewport', titulo: 'Sem viewport × Com viewport', descricao: 'Veja como a meta viewport muda o celular e liga (ou não) as media queries.' },
    { id: 'camisa', titulo: 'Camisa que muda de cor', descricao: 'Arraste a régua e veja a camisa trocar de cor nos pontos de quebra.' },
    { id: 'minmax', titulo: 'min-width × max-width', descricao: 'Entenda quais larguras cada condição abrange.' },
    { id: 'ordem', titulo: 'A ordem importa', descricao: 'Inverta a ordem das media queries e veja quem vence na cascata.' },
    { id: 'grid', titulo: 'Grid que se reorganiza', descricao: 'Cards de jogos passam de 1 para 2 e 3 colunas.' },
    { id: 'esconde', titulo: 'Esconde-esconde', descricao: 'Colunas da tabela aparecem só em telas maiores.' },
    { id: 'deita', titulo: 'Deita o celular', descricao: 'Gire o celular e veja a media query de orientação.' }
  ];

  var CSS = [
    '.lab-root{box-sizing:border-box;background:#0b1f14;color:#f4f6f5;font:14.5px/1.45 Poppins,"Segoe UI",Arial,sans-serif;padding:12px;border-radius:10px;width:100%}',
    '.lab-root *{box-sizing:border-box}',
    '.lab-titulo{margin:0 0 4px;font-size:17px;font-weight:700;color:#ffd60a;font-family:Poppins,"Segoe UI",Arial,sans-serif}',
    '.lab-instr{margin:0 0 10px;color:#dfe7e2;font-size:14px}',
    '.lab-leitura{font-size:24px;font-weight:700;color:#fff;line-height:1.2;margin:2px 0 4px;font-variant-numeric:tabular-nums}',
    '.lab-leitura b{color:#ffd60a}',
    '.lab-leitura small{display:block;font-size:13px;font-weight:500;color:#22c55e;margin-top:2px}',
    '.lab-regua{background:#0f2d1c;border:1px solid #1f5a36;border-radius:10px;padding:8px 12px 6px;margin-bottom:8px}',
    '.lab-regua input[type=range]{width:100%;margin:4px 0;accent-color:#ffd60a;height:22px;cursor:ew-resize}',
    '.lab-regua input[type=range]:focus-visible,.lab-btn:focus-visible{outline:3px solid #ffd60a;outline-offset:2px}',
    '.lab-regua-eixo{display:flex;justify-content:space-between;font-size:12px;color:#c9d6ce;font-family:"Fira Code",Consolas,monospace}',
    '.lab-stage{position:relative;background:#0f2d1c;border:1px solid #1f5a36;border-radius:10px;padding:8px;margin-bottom:8px;overflow:hidden}',
    '.lab-scaler{position:relative;margin:0 auto;overflow:hidden;border-radius:4px;background:#fff}',
    '.lab-iframe{position:absolute;left:0;top:0;border:0;background:#fff;transform-origin:0 0;display:block;max-width:none}',
    '.lab-zoom{display:block;width:fit-content;margin:0 0 4px auto;background:#ffd60a;color:#0b1f14;font-weight:700;font-size:12px;padding:1px 8px;border-radius:99px}',
    '.lab-zoom[hidden]{display:none}',
    '.lab-codigo{background:#081a10;border:1px solid #1f5a36;border-radius:10px;overflow:hidden;margin-bottom:8px}',
    '.lab-codigo-bar{display:flex;justify-content:space-between;align-items:center;padding:3px 8px;background:#0f2d1c;border-bottom:1px solid #1f5a36;font-size:12px;color:#c9d6ce}',
    '.lab-btn{font:600 13px Poppins,"Segoe UI",Arial,sans-serif;background:#ffd60a;color:#0b1f14;border:0;border-radius:8px;padding:6px 12px;cursor:pointer}',
    '.lab-btn:hover{background:#ffe55c}',
    '.lab-btn-mini{font-size:12px;padding:2px 8px;background:#1f5a36;color:#f4f6f5}',
    '.lab-btn-mini:hover{background:#2a7a49}',
    '.lab-codigo pre{margin:0;padding:6px 0;overflow-x:auto;font:12.5px/1.5 "Fira Code",Consolas,"Courier New",monospace;color:#f4f6f5}',
    '.lab-codigo code{font:inherit;display:block;min-width:max-content}',
    '.lab-ln{display:block;white-space:pre;padding:2px 10px;border-left:4px solid transparent;opacity:.8}',
    '.lab-ln.lab-on{background:rgba(255,214,10,.22);border-left-color:#ffd60a;opacity:1}',
    '.lab-ln.lab-vale{background:rgba(34,197,94,.14);border-left-color:#22c55e;opacity:.95}',
    '.lab-k{color:#ffd60a}.lab-v{color:#86efac}.lab-c{color:#9db3a6;font-style:italic}',
    '.lab-nota{margin:6px 0 0;font-size:13.5px;color:#f4f6f5;background:#0f2d1c;border-left:4px solid #22c55e;padding:6px 10px;border-radius:6px}',
    /* minmax */
    '.lab-pistas{position:relative;padding:20px 0 4px}',
    '.lab-pista-t{display:flex;justify-content:space-between;align-items:center;margin:8px 0 3px;font-size:13px;gap:6px}',
    '.lab-pista-t code{font-family:"Fira Code",Consolas,monospace;font-size:12.5px;color:#ffd60a}',
    '.lab-selo{font-size:12.5px;font-weight:600;border:1px solid #1f5a36;border-radius:99px;padding:1px 10px;background:#0f2d1c;white-space:nowrap}',
    '.lab-selo.lab-sim{border-color:#22c55e;color:#86efac}',
    '.lab-faixa{position:relative;height:30px;background:#0f2d1c;border:1px solid #1f5a36;border-radius:6px;overflow:hidden}',
    '.lab-fill{position:absolute;top:0;bottom:0;display:flex;align-items:center;padding:0 8px;font-size:12px;font-weight:600;background:#2a4a38;color:#f4f6f5;white-space:nowrap;overflow:hidden}',
    '.lab-fill.lab-sim{background:#22c55e;color:#06210f}',
    '.lab-marca{position:absolute;top:0;bottom:0;width:0;border-left:3px solid #ffd60a;z-index:3;pointer-events:none}',
    '.lab-marca span{position:absolute;top:-1px;left:0;transform:translateX(-50%);background:#ffd60a;color:#0b1f14;font-weight:700;font-size:11.5px;padding:0 6px;border-radius:4px;white-space:nowrap}',
    /* viewport */
    '.lab-celulares{display:flex;gap:10px;justify-content:center;align-items:flex-start}',
    '.lab-cel-col{display:flex;flex-direction:column;align-items:center;min-width:0;flex:1 1 0}',
    '.lab-cel-tit{font-weight:700;font-size:14px;margin-bottom:4px}',
    '.lab-cel-tit.lab-com{color:#22c55e}.lab-cel-tit.lab-sem{color:#ffd60a}',
    '.lab-cel-holder{position:relative;overflow:hidden}',
    '.lab-cel{position:absolute;left:0;top:0;transform-origin:0 0;width:399px;height:504px;background:#111;border-radius:34px;padding:12px;border:2px solid #3b4a41}',
    '.lab-cel-tela{position:relative;width:375px;height:480px;overflow:hidden;border-radius:22px;background:#fff}',
    '.lab-cel-legenda{width:100%;margin-top:6px}',
    '.lab-cel-legenda pre{margin:0 0 4px;padding:4px 6px;background:#081a10;border:1px solid #1f5a36;border-radius:6px;font:11.5px/1.4 "Fira Code",Consolas,monospace;color:#f4f6f5;overflow-x:auto;white-space:pre}',
    '.lab-cel-legenda code{font:inherit}',
    /* deita */
    '.lab-deita-stage{display:flex;align-items:center;justify-content:center}',
    '.lab-deita-holder{position:relative;overflow:hidden;transition:width .6s ease,height .6s ease}',
    '.lab-deita-cel{position:absolute;left:0;top:0;transform-origin:0 0;background:#111;border-radius:30px;padding:10px;border:2px solid #3b4a41}',
    '.lab-deita-cel iframe{display:block;border:0;background:#fff;border-radius:18px;transition:width .6s ease,height .6s ease}',
    '.lab-linha-botao{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:8px}',
    '@media (prefers-reduced-motion:reduce){.lab-deita-holder,.lab-deita-cel iframe{transition:none}}'
  ].join('\n');

  /* ---------- utilidades ---------- */
  function h(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function injetarEstilo() {
    if (document.getElementById('lab-estilos')) return;
    var s = document.createElement('style');
    s.id = 'lab-estilos';
    s.textContent = CSS;
    (document.head || document.documentElement).appendChild(s);
  }
  function observar(ctx, el, fn) {
    if (typeof ResizeObserver === 'function') {
      var ro = new ResizeObserver(function () { fn(); });
      ro.observe(el);
      ctx.fim.push(function () { ro.disconnect(); });
    } else {
      window.addEventListener('resize', fn);
      ctx.fim.push(function () { window.removeEventListener('resize', fn); });
    }
  }
  function cond(q, w) { /* reserva caso matchMedia do iframe não esteja acessível */
    var mn = /min-width:\s*(\d+)/.exec(q), mx = /max-width:\s*(\d+)/.exec(q);
    if (mn && w < +mn[1]) return false;
    if (mx && w > +mx[1]) return false;
    return true;
  }
  function medidor(frame, w) {
    return function (q) {
      try { return frame.contentWindow.matchMedia(q).matches; } catch (e) { return cond(q, w); }
    };
  }
  function realce(el, t) {
    var partes = t.split(/(@media|\d+px|#[0-9a-fA-F]{6}|\/\*.*?\*\/|<[^>]+>)/);
    partes.forEach(function (p, i) {
      if (!p) return;
      if (i % 2 === 0) { el.appendChild(document.createTextNode(p)); return; }
      var s = h('span', p === '@media' ? 'lab-k' : p.indexOf('/*') === 0 ? 'lab-c' : 'lab-v', p);
      el.appendChild(s);
    });
  }
  function copiar(texto, btn) {
    function ok() { var o = btn.textContent; btn.textContent = '✔ Copiado'; setTimeout(function () { btn.textContent = o; }, 1200); }
    function velho() {
      var ta = document.createElement('textarea');
      ta.value = texto; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); ok(); } catch (e) { /* sem cópia */ }
      document.body.removeChild(ta);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(texto).then(ok, velho);
    else velho();
  }

  /* bloco de código com linhas que acendem */
  function codigo(titulo) {
    var wrap = h('div', 'lab-codigo');
    var bar = h('div', 'lab-codigo-bar');
    bar.appendChild(h('span', '', titulo || 'CSS'));
    var btn = h('button', 'lab-btn lab-btn-mini', '📋 Copiar');
    btn.type = 'button'; btn.title = 'Copiar o código CSS';
    bar.appendChild(btn);
    var pre = h('pre'); var code = h('code'); pre.appendChild(code);
    pre.tabIndex = 0; pre.setAttribute('aria-label', 'Código CSS');
    wrap.appendChild(bar); wrap.appendChild(pre);
    var cur = [], els = [];
    btn.addEventListener('click', function () { copiar(cur.map(function (l) { return l.t; }).join('\n'), btn); });
    return {
      el: wrap,
      setLines: function (lines) {
        code.textContent = ''; cur = lines;
        els = lines.map(function (l) { var s = h('span', 'lab-ln'); realce(s, l.t); code.appendChild(s); return s; });
      },
      update: function (m) {
        cur.forEach(function (l, i) {
          var v = l.a ? l.a(m) : false;
          els[i].classList.toggle('lab-on', v === true);
          els[i].classList.toggle('lab-vale', v === 'vale');
          els[i].setAttribute('data-ativa', v === true ? 'sim' : 'nao');
        });
      }
    };
  }

  function regua(o) {
    var wrap = h('div', 'lab-regua');
    var inp = document.createElement('input');
    inp.type = 'range'; inp.min = o.min; inp.max = o.max; inp.step = 1; inp.value = o.val;
    inp.title = 'Régua de largura da tela (setas do teclado ajustam 1px; PageUp/PageDown ajustam mais)';
    inp.setAttribute('aria-label', 'Largura da tela simulada em pixels');
    var eixo = h('div', 'lab-regua-eixo');
    eixo.appendChild(h('span', '', o.min + 'px')); eixo.appendChild(h('span', '', o.max + 'px'));
    wrap.appendChild(inp); wrap.appendChild(eixo);
    return { el: wrap, input: inp };
  }

  /* palco com iframe de largura REAL + transform: scale para caber */
  function palco(ctx, H, doc, titulo) {
    var box = h('div', 'lab-stage'), sc = h('div', 'lab-scaler');
    var fr = document.createElement('iframe');
    fr.className = 'lab-iframe'; fr.setAttribute('sandbox', 'allow-same-origin');
    fr.setAttribute('scrolling', 'no'); fr.title = titulo;
    fr.style.height = H + 'px'; fr.srcdoc = doc;
    var zoom = h('span', 'lab-zoom'); zoom.hidden = true;
    sc.appendChild(fr); box.appendChild(zoom); box.appendChild(sc);
    var W = 0;
    function setW(w) {
      W = w;
      var avail = (box.clientWidth || 460) - 18;
      var s = Math.min(1, avail / w);
      fr.style.width = w + 'px';
      fr.style.transform = 'scale(' + s + ')';
      sc.style.width = Math.round(w * s) + 'px';
      sc.style.height = Math.round(H * s) + 'px';
      zoom.textContent = 'zoom ' + Math.round(s * 100) + '%';
      zoom.hidden = s >= 0.995;
    }
    observar(ctx, box, function () { if (W) setW(W); });
    return { el: box, frame: fr, setW: setW };
  }

  /* laboratório genérico: régua + iframe real + código com linhas acesas */
  function labComFrame(root, ctx, o) {
    root.appendChild(h('h4', 'lab-titulo', o.titulo));
    root.appendChild(h('p', 'lab-instr', o.instr));
    var leitura = h('div', 'lab-leitura');
    var rg = regua({ min: o.min, max: o.max, val: o.val });
    var pl = palco(ctx, o.H, o.doc(), o.titulo);
    var cod = codigo(o.tituloCodigo);
    cod.setLines(o.linhas());
    root.appendChild(leitura); root.appendChild(rg.el); root.appendChild(pl.el);
    if (o.antesCodigo) root.appendChild(o.antesCodigo);
    root.appendChild(cod.el);
    if (o.depois) root.appendChild(o.depois);
    function atualizar() {
      var w = Number(rg.input.value);
      pl.setW(w);
      var m = medidor(pl.frame, w);
      leitura.textContent = '';
      leitura.appendChild(document.createTextNode('Largura: '));
      leitura.appendChild(h('b', '', w + 'px'));
      var extra = o.extra ? o.extra(w, m) : '';
      if (extra) leitura.appendChild(h('small', '', extra));
      cod.update(m);
      rg.input.setAttribute('aria-valuetext', w + ' pixels');
      if (o.aoAtualizar) o.aoAtualizar(w, m);
    }
    rg.input.addEventListener('input', atualizar);
    pl.frame.addEventListener('load', atualizar);
    atualizar();
    return { atualizar: atualizar, palco: pl, codigo: cod, regua: rg };
  }

  function val(opc, padrao, min, max) {
    var v = opc && Number(opc.largura);
    if (!v) v = padrao;
    return Math.max(min, Math.min(max, v));
  }

  /* ---------- 1. viewport ---------- */
  function paginaMini(comMeta) {
    return '<!doctype html><html><head><meta charset="utf-8">' +
      (comMeta ? '<meta name="viewport" content="width=device-width, initial-scale=1">' : '') +
      '<style>*{box-sizing:border-box}body{margin:0;font:16px/1.4 Arial,sans-serif;background:#f4f6f5;color:#111}' +
      'header{background:#2563eb;color:#fff;padding:12px 14px;font-weight:700;font-size:18px}' +
      'header::after{content:" · MQ desligada";font-weight:400;font-size:13px}' +
      'main{padding:12px 14px}h1{font-size:22px;margin:0 0 6px}p{margin:0 0 10px}' +
      '.jogos{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}' +
      '.j{background:#fff;border:1px solid #cbd5d0;border-radius:8px;padding:10px;font-weight:700;text-align:center}' +
      '@media (max-width:600px){header{background:#ffd60a;color:#111}header::after{content:" · MQ ligada!"}.jogos{grid-template-columns:1fr}}' +
      '</style></head><body><header>Brasileirão</header><main><h1>Rodada 12</h1>' +
      '<p>Confira os jogos da rodada e acompanhe a tabela do campeonato.</p><div class="jogos">' +
      '<div class="j">Leões 2×1 Tigres</div><div class="j">Águias 0×0 Lobos</div><div class="j">Touros 3×2 Falcões</div>' +
      '</div></main></body></html>';
  }
  function labViewport(root, ctx) {
    root.appendChild(h('h4', 'lab-titulo', 'Sem viewport × Com viewport'));
    root.appendChild(h('p', 'lab-instr', 'Compare os dois celulares: sem a meta viewport a página vira miniatura e a media query não dispara.'));
    var linha = h('div', 'lab-celulares');
    root.appendChild(linha);
    var pend = [];
    function celular(com) {
      var col = h('div', 'lab-cel-col');
      col.appendChild(h('div', 'lab-cel-tit ' + (com ? 'lab-com' : 'lab-sem'), com ? 'COM viewport' : 'SEM viewport'));
      var holder = h('div', 'lab-cel-holder');
      var cel = h('div', 'lab-cel'), tela = h('div', 'lab-cel-tela');
      var fr = document.createElement('iframe');
      fr.className = 'lab-iframe'; fr.setAttribute('sandbox', 'allow-same-origin'); fr.setAttribute('scrolling', 'no');
      fr.title = com ? 'Celular com meta viewport' : 'Celular sem meta viewport';
      var LW = com ? 375 : 980, LH = com ? 480 : Math.round(480 * 980 / 375);
      fr.style.width = LW + 'px'; fr.style.height = LH + 'px';
      if (!com) fr.style.transform = 'scale(' + (375 / 980) + ')';
      fr.srcdoc = paginaMini(com);
      tela.appendChild(fr); cel.appendChild(tela); holder.appendChild(cel); col.appendChild(holder);
      var leg = h('div', 'lab-cel-legenda');
      var pre = h('pre'), code = h('code');
      realce(code, com ? '<meta name="viewport"\n  content="width=device-width,\n  initial-scale=1">  ✔ presente' : '<meta name="viewport" ...>\n  ✘ AUSENTE\n(layout de 980px, reduzido)');
      pre.appendChild(code); leg.appendChild(pre);
      var selo = h('span', 'lab-selo ' + (com ? 'lab-sim' : ''), 'media queries: ' + (com ? '🟢 ativas' : '⚪ ignoradas'));
      leg.appendChild(selo); col.appendChild(leg);
      linha.appendChild(col);
      fr.addEventListener('load', function () {
        try {
          var on = fr.contentWindow.matchMedia('(max-width:600px)').matches;
          selo.textContent = 'media queries: ' + (on ? '🟢 ativas' : '⚪ ignoradas');
          selo.classList.toggle('lab-sim', on);
        } catch (e) { /* mantém o texto padrão */ }
      });
      pend.push({ holder: holder, cel: cel });
    }
    celular(true); celular(false);
    function escalar() {
      var larg = (linha.clientWidth || 460) - 10;
      var s = Math.max(0.3, Math.min(0.62, (larg / 2) / 399));
      pend.forEach(function (p) {
        p.cel.style.transform = 'scale(' + s + ')';
        p.holder.style.width = Math.round(399 * s) + 'px';
        p.holder.style.height = Math.round(504 * s) + 'px';
      });
    }
    observar(ctx, linha, escalar);
    escalar();
  }

  /* ---------- 2. camisa ---------- */
  function labCamisa(root, ctx, opc) {
    var doc = '<!doctype html><meta charset="utf-8"><style>html,body{margin:0;height:100%;overflow:hidden}' +
      'body{display:flex;align-items:center;justify-content:center;background:#e8efe9}svg{height:210px;width:auto}' +
      '.camisa{fill:#c0392b}@media (min-width:768px){.camisa{fill:#27ae60}}@media (min-width:1024px){.camisa{fill:#2980b9}}</style>' +
      '<svg viewBox="0 0 200 200" role="img" aria-label="Camisa de futebol">' +
      '<path class="camisa" stroke="#fff" stroke-width="3" stroke-linejoin="round" d="M62 18 L18 44 L34 88 L55 78 L55 184 L145 184 L145 78 L166 88 L182 44 L138 18 Q100 52 62 18 Z"/>' +
      '<path d="M62 18 Q100 52 138 18" fill="none" stroke="#fff" stroke-width="6"/>' +
      '<text x="100" y="128" text-anchor="middle" font-family="Arial" font-weight="700" font-size="48" fill="#fff">10</text></svg>';
    labComFrame(root, ctx, {
      titulo: 'Camisa que muda de cor', instr: 'Arraste a régua e veja a camisa mudar de cor a cada ponto de quebra.',
      min: 320, max: 1440, val: val(opc, 600, 320, 1440), H: 240, doc: function () { return doc; },
      linhas: function () {
        return [
          { t: '.camisa { fill: #c0392b; }  /* base: vermelha */', a: function (m) { return !m('(min-width: 768px)'); } },
          { t: '@media (min-width: 768px) {\n  .camisa { fill: #27ae60; }  /* verde */\n}', a: function (m) { return m('(min-width: 768px)') && !m('(min-width: 1024px)'); } },
          { t: '@media (min-width: 1024px) {\n  .camisa { fill: #2980b9; }  /* azul */\n}', a: function (m) { return m('(min-width: 1024px)'); } }
        ];
      },
      extra: function (w, m) { return m('(min-width: 1024px)') ? 'camisa azul 🔵' : m('(min-width: 768px)') ? 'camisa verde 🟢' : 'camisa vermelha 🔴'; }
    });
  }

  /* ---------- 3. minmax ---------- */
  function labMinMax(root, ctx, opc) {
    var MIN = 320, MAX = 1440;
    function pos(v) { return ((v - MIN) / (MAX - MIN)) * 100; }
    root.appendChild(h('h4', 'lab-titulo', 'min-width × max-width'));
    root.appendChild(h('p', 'lab-instr', 'Arraste a régua e veja qual faixa de larguras cada condição abrange.'));
    var leitura = h('div', 'lab-leitura');
    var rg = regua({ min: MIN, max: MAX, val: val(opc, 600, MIN, MAX) });
    root.appendChild(leitura); root.appendChild(rg.el);
    var painel = h('div', 'lab-stage');
    var pistas = h('div', 'lab-pistas');
    painel.appendChild(pistas);
    var marca = h('div', 'lab-marca'), marcaT = h('span');
    marca.appendChild(marcaT);
    function pista(q, tipo) {
      var t = h('div', 'lab-pista-t');
      var c = h('code', '', q); var selo = h('span', 'lab-selo');
      t.appendChild(c); t.appendChild(selo);
      var f = h('div', 'lab-faixa'), fill = h('div', 'lab-fill');
      if (tipo === 'min') { fill.style.left = pos(768) + '%'; fill.style.right = '0'; fill.textContent = '768 · daqui pra frente →'; }
      else { fill.style.left = '0'; fill.style.width = pos(767) + '%'; fill.textContent = '← até aqui · 767'; }
      f.appendChild(fill);
      pistas.appendChild(t); pistas.appendChild(f);
      return { selo: selo, fill: fill, tipo: tipo };
    }
    var p1 = pista('@media (min-width: 768px)', 'min'), p2 = pista('@media (max-width: 767px)', 'max');
    var eixo = h('div', 'lab-regua-eixo'); eixo.style.marginTop = '4px';
    ['320', '768', '1440'].forEach(function (x) { eixo.appendChild(h('span', '', x + 'px')); });
    eixo.children[1].style.position = 'absolute'; eixo.children[1].style.left = pos(768) + '%'; eixo.children[1].style.transform = 'translateX(-50%)';
    eixo.style.position = 'relative';
    pistas.appendChild(eixo);
    pistas.appendChild(marca);
    root.appendChild(painel);
    var cod = codigo('CSS');
    cod.setLines([
      { t: '@media (min-width: 768px) { /* 768px ou mais */ }', a: function (m) { return m('min'); } },
      { t: '@media (max-width: 767px) { /* 767px ou menos */ }', a: function (m) { return m('max'); } }
    ]);
    root.appendChild(cod.el);
    function atualizar() {
      var w = Number(rg.input.value);
      leitura.textContent = ''; leitura.appendChild(document.createTextNode('Largura: ')); leitura.appendChild(h('b', '', w + 'px'));
      marca.style.left = pos(w) + '%'; marcaT.textContent = w;
      var vMin = w >= 768, vMax = w <= 767;
      [[p1, vMin], [p2, vMax]].forEach(function (x) {
        x[0].selo.textContent = x[1] ? '🟢 vale' : '⚪ não vale';
        x[0].selo.classList.toggle('lab-sim', x[1]); x[0].fill.classList.toggle('lab-sim', x[1]);
      });
      cod.update(function (k) { return k === 'min' ? vMin : vMax; });
      rg.input.setAttribute('aria-valuetext', w + ' pixels');
    }
    rg.input.addEventListener('input', atualizar);
    atualizar();
  }

  /* ---------- 4. ordem ---------- */
  function labOrdem(root, ctx, opc) {
    var trocada = false;
    var R = {
      a: { q: '(min-width: 768px)', cor: '#27ae60', nome: 'verde' },
      b: { q: '(min-width: 1024px)', cor: '#2980b9', nome: 'azul' }
    };
    function ordem() { return trocada ? [R.b, R.a] : [R.a, R.b]; }
    function doc() {
      var css = ordem().map(function (r) { return '@media ' + r.q + '{.caixa{background:' + r.cor + '}.caixa::after{content:"' + r.nome + '"}}'; }).join('');
      return '<!doctype html><meta charset="utf-8"><style>html,body{margin:0;height:100%;overflow:hidden}' +
        '.caixa{height:100%;display:flex;align-items:center;justify-content:center;background:#64748b;color:#fff;font:700 60px Arial,sans-serif}' +
        '.caixa::after{content:"cinza"}' + css + '</style><div class="caixa"></div>';
    }
    function linhas() {
      var o = ordem();
      return o.map(function (r, i) {
        return {
          t: '@media (min-width: ' + r.q.match(/\d+/)[0] + 'px) {\n  .caixa { background: ' + r.cor + '; }  /* ' + r.nome + ' */\n}',
          a: function (m) {
            if (!m(r.q)) return false;
            var venc = -1;
            o.forEach(function (x, j) { if (m(x.q)) venc = j; });
            return venc === i ? true : 'vale';
          }
        };
      });
    }
    var nota = h('p', 'lab-nota', 'Na cascata, quando duas regras valem ao mesmo tempo, vence a que vem DEPOIS.');
    var estado = h('span', 'lab-selo');
    var btn = h('button', 'lab-btn', '🔀 Trocar a ordem');
    btn.type = 'button'; btn.title = 'Inverter a ordem das duas media queries no código';
    var barra = h('div', 'lab-linha-botao'); barra.appendChild(btn); barra.appendChild(estado);
    var lab = labComFrame(root, ctx, {
      titulo: 'A ordem importa', instr: 'Arraste a régua para 1280px e depois clique em “Trocar a ordem” para ver quem vence.',
      min: 320, max: 1440, val: val(opc, 1280, 320, 1440), H: 200, doc: doc, linhas: linhas, antesCodigo: barra, depois: nota,
      extra: function (w, m) {
        var o = ordem(), venc = null;
        o.forEach(function (r) { if (m(r.q)) venc = r; });
        return 'cor vencedora: ' + (venc ? venc.nome : 'cinza (base)');
      },
      aoAtualizar: function () {
        estado.textContent = 'ordem no código: ' + ordem().map(function (r) { return r.q.match(/\d+/)[0]; }).join(' → ');
      }
    });
    btn.addEventListener('click', function () {
      trocada = !trocada;
      lab.codigo.setLines(linhas());
      lab.palco.frame.srcdoc = doc(); /* o evento load reatualiza tudo */
      lab.atualizar();
    });
  }

  /* ---------- 5. grid ---------- */
  function labGrid(root, ctx, opc) {
    var jogos = [['Leões', '#dc2626', 2, 'Tigres', '#f59e0b', 1], ['Águias', '#2563eb', 0, 'Lobos', '#64748b', 0], ['Touros', '#7c3aed', 3, 'Falcões', '#059669', 2],
      ['Panteras', '#111827', 1, 'Tubarões', '#0891b2', 1], ['Dragões', '#16a34a', 2, 'Raposas', '#ea580c', 0], ['Corujas', '#db2777', 0, 'Ursos', '#92400e', 1]];
    function escudo(c) { return '<svg class="e" viewBox="0 0 24 28"><path d="M2 3h20v13c0 6-6 9-10 11C8 25 2 22 2 16z" fill="' + c + '" stroke="#fff" stroke-width="1.5"/><path d="M2 3h20v6H2z" fill="#fff" opacity=".35"/></svg>'; }
    var cards = jogos.map(function (j) {
      return '<div class="c">' + escudo(j[1]) + '<span class="n">' + j[0] + '</span><b>' + j[2] + ' × ' + j[5] + '</b><span class="n d">' + j[3] + '</span>' + escudo(j[4]) + '</div>';
    }).join('');
    var doc = '<!doctype html><meta charset="utf-8"><style>*{box-sizing:border-box}html,body{margin:0;height:100%;overflow:hidden}body{padding:8px;background:#e8efe9;font:13px Arial,sans-serif;color:#111}' +
      '.grade{display:grid;gap:6px;grid-template-columns:1fr}.c{display:flex;align-items:center;gap:6px;background:#fff;border:1px solid #b9c7be;border-radius:8px;padding:5px 8px;height:38px}' +
      '.e{width:20px;height:24px;flex:none}.n{flex:1;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}.d{text-align:right}.c b{background:#0b1f14;color:#ffd60a;padding:1px 8px;border-radius:5px}' +
      '@media (min-width:768px){.grade{grid-template-columns:repeat(2,1fr)}}@media (min-width:1024px){.grade{grid-template-columns:repeat(3,1fr)}}</style><div class="grade">' + cards + '</div>';
    labComFrame(root, ctx, {
      titulo: 'Grid que se reorganiza', instr: 'Arraste a régua e veja os cards passarem de 1 para 2 e 3 colunas.',
      min: 320, max: 1440, val: val(opc, 600, 320, 1440), H: 290, doc: function () { return doc; },
      linhas: function () {
        return [
          { t: '.grade {\n  grid-template-columns: 1fr;  /* 1 coluna */\n}', a: function (m) { return !m('(min-width: 768px)'); } },
          { t: '@media (min-width: 768px) {\n  .grade { grid-template-columns: repeat(2, 1fr); }\n}', a: function (m) { return m('(min-width: 768px)') && !m('(min-width: 1024px)'); } },
          { t: '@media (min-width: 1024px) {\n  .grade { grid-template-columns: repeat(3, 1fr); }\n}', a: function (m) { return m('(min-width: 1024px)'); } }
        ];
      },
      extra: function (w, m) { var n = m('(min-width: 1024px)') ? 3 : m('(min-width: 768px)') ? 2 : 1; return n + (n === 1 ? ' coluna' : ' colunas'); }
    });
  }

  /* ---------- 6. esconde ---------- */
  function labEsconde(root, ctx, opc) {
    var t = [['Leões', 28, 12, 8, 4, 0, '+14'], ['Águias', 25, 12, 7, 4, 1, '+9'], ['Touros', 22, 12, 6, 4, 2, '+5'],
      ['Panteras', 18, 12, 5, 3, 4, '+1'], ['Dragões', 14, 12, 4, 2, 6, '-4'], ['Corujas', 9, 12, 2, 3, 7, '-9']];
    var linhasHtml = t.map(function (r, i) {
      return '<tr><td>' + (i + 1) + '</td><td class="t">' + r[0] + '</td><td><b>' + r[1] + '</b></td>' +
        [2, 3, 4, 5, 6].map(function (k) { return '<td class="col-extra">' + r[k] + '</td>'; }).join('') + '</tr>';
    }).join('');
    var doc = '<!doctype html><meta charset="utf-8"><style>*{box-sizing:border-box}html,body{margin:0;height:100%;overflow:hidden}body{padding:8px;background:#e8efe9;font:14px Arial,sans-serif;color:#111}' +
      'table{width:100%;border-collapse:collapse;background:#fff}th,td{padding:7px 8px;text-align:center;border-bottom:1px solid #d3ddd6}th{background:#0b1f14;color:#ffd60a}.t{text-align:left}' +
      '.col-extra{display:none}@media (min-width:768px){.col-extra{display:table-cell}}</style><table><thead><tr><th>Pos</th><th class="t">Time</th><th>Pts</th>' +
      ['J', 'V', 'E', 'D', 'SG'].map(function (x) { return '<th class="col-extra">' + x + '</th>'; }).join('') + '</tr></thead><tbody>' + linhasHtml + '</tbody></table>';
    labComFrame(root, ctx, {
      titulo: 'Esconde-esconde', instr: 'Arraste a régua e veja as colunas extras aparecerem a partir de 768px.',
      min: 320, max: 1440, val: val(opc, 600, 320, 1440), H: 250, doc: function () { return doc; },
      linhas: function () {
        return [
          { t: '.col-extra {\n  display: none;  /* escondida no celular */\n}', a: function (m) { return !m('(min-width: 768px)'); } },
          { t: '@media (min-width: 768px) {\n  .col-extra { display: table-cell; }\n}', a: function (m) { return m('(min-width: 768px)'); } }
        ];
      },
      extra: function (w, m) { return 'colunas visíveis: ' + (m('(min-width: 768px)') ? 8 : 3) + ' / 8'; }
    });
  }

  /* ---------- 7. deita ---------- */
  function labDeita(root, ctx) {
    root.appendChild(h('h4', 'lab-titulo', 'Deita o celular'));
    root.appendChild(h('p', 'lab-instr', 'Clique em “Girar” e veja a página reagir à orientação do celular.'));
    var paisagem = false, S = 0.5;
    var doc = '<!doctype html><meta charset="utf-8"><style>html,body{margin:0;height:100%;overflow:hidden}body{display:flex;align-items:center;justify-content:center;flex-direction:column;' +
      'background:#2563eb;color:#fff;font:700 28px Arial,sans-serif;text-align:center}body::after{content:"Retrato";}small{font:16px Arial}' +
      '@media (orientation:landscape){body{background:#f59e0b;color:#111}body::after{content:"Paisagem"}}</style><small>Brasileirão</small>';
    var barra = h('div', 'lab-linha-botao');
    var btn = h('button', 'lab-btn', '🔄 Girar'); btn.type = 'button'; btn.title = 'Girar o celular entre retrato e paisagem';
    var leitura = h('div', 'lab-leitura'); leitura.style.margin = '0'; leitura.style.fontSize = '20px';
    barra.appendChild(btn); barra.appendChild(leitura);
    var st = h('div', 'lab-stage lab-deita-stage');
    var holder = h('div', 'lab-deita-holder'), cel = h('div', 'lab-deita-cel');
    var fr = document.createElement('iframe');
    fr.setAttribute('sandbox', 'allow-same-origin'); fr.setAttribute('scrolling', 'no'); fr.title = 'Tela do celular simulado'; fr.srcdoc = doc;
    cel.appendChild(fr); holder.appendChild(cel); st.appendChild(holder);
    var cod = codigo('CSS');
    cod.setLines([
      { t: '@media (orientation: portrait) {\n  body { background: #2563eb; }  /* azul */\n}', a: function () { return !paisagem; } },
      { t: '@media (orientation: landscape) {\n  body { background: #f59e0b; }  /* laranja */\n}', a: function () { return paisagem; } }
    ]);
    root.appendChild(barra); root.appendChild(st); root.appendChild(cod.el);
    function tam() { return paisagem ? [667, 375] : [375, 667]; }
    function aplicar() {
      var d = tam();
      fr.style.width = d[0] + 'px'; fr.style.height = d[1] + 'px';
      holder.style.width = Math.round((d[0] + 24) * S) + 'px'; holder.style.height = Math.round((d[1] + 24) * S) + 'px';
      leitura.textContent = '';
      leitura.appendChild(document.createTextNode('largura × altura: '));
      leitura.appendChild(h('b', '', d[0] + ' × ' + d[1]));
      cod.update();
    }
    function escalar() {
      var avail = (st.clientWidth || 460) - 18;
      S = Math.max(0.3, Math.min(0.5, avail / 691));
      cel.style.transform = 'scale(' + S + ')';
      st.style.minHeight = Math.round(691 * S + 16) + 'px';
      aplicar();
    }
    btn.addEventListener('click', function () { paisagem = !paisagem; aplicar(); });
    observar(ctx, st, escalar);
    escalar();
  }

  /* ---------- API ---------- */
  var CONSTRUTORES = { viewport: labViewport, camisa: labCamisa, minmax: labMinMax, ordem: labOrdem, grid: labGrid, esconde: labEsconde, deita: labDeita };
  var CONTEXTOS = typeof WeakMap === 'function' ? new WeakMap() : null;

  function destruir(elemento) {
    if (!elemento) return;
    var ctx = CONTEXTOS && CONTEXTOS.get(elemento);
    if (ctx) {
      ctx.fim.forEach(function (f) { try { f(); } catch (e) { /* ignora */ } });
      CONTEXTOS.delete(elemento);
    }
    while (elemento.firstChild) elemento.removeChild(elemento.firstChild);
  }

  function montar(labId, elemento, opcoes) {
    if (!elemento) return;
    injetarEstilo();
    destruir(elemento);
    var ctx = { fim: [] };
    if (CONTEXTOS) CONTEXTOS.set(elemento, ctx);
    var root = h('div', 'lab-root');
    root.setAttribute('data-lab', labId);
    elemento.appendChild(root);
    var fn = CONSTRUTORES[labId];
    if (!fn) { root.appendChild(h('p', 'lab-instr', 'Laboratório não encontrado: ' + labId)); return; }
    fn(root, ctx, opcoes);
  }

  window.Laboratorio = { lista: LISTA, montar: montar, destruir: destruir };
})();
