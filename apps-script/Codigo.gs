/**
 * ============================================================================
 * GOOGLE APPS SCRIPT — BRASILEIRÃO RESPONSIVO (Media Queries)
 * ============================================================================
 * Recebe as entregas dos alunos (POST) e entrega os dados ao painel do
 * professor (GET, protegido por senha). Uma aba por turma, criada sozinha.
 *
 * Passo a passo completo: veja COMO_CONFIGURAR.md
 * ============================================================================
 */

// >>> TROQUE ESTA SENHA antes de implantar! <<<
// A senha só existe aqui; o professor.html a envia no GET (?senha=...).
const SENHA_PROFESSOR = "troque-esta-senha";

const CABECALHO = [
  "Data/Hora", "Nome", "Turma", "Time", "Nota Final", "Tempo Total",
  "E1", "E2", "E3", "E4", "E5", "E6", "E7", "E8", "Bônus",
  "VARs", "Tentativas", "Strikes", "Código Etapa 8"
];
const MAX_CODIGO = 5000;

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

/** Troca / \ ? * [ ] : por "-", remove espaços nas pontas e limita a 90 caracteres. */
function nomeAbaSeguro_(turma) {
  let nome = String(turma === undefined || turma === null ? "" : turma)
    .replace(/[\/\\?*\[\]:]/g, "-")
    .replace(/[\u0000-\u001f]/g, " ")
    .trim()
    .replace(/^'+/, "")
    .substring(0, 90)
    .trim();
  return nome || "Outros";
}

function num_(v) {
  const n = Number(v);
  return isFinite(n) ? n : 0;
}

function txt_(v, max) {
  let s = (v === undefined || v === null) ? "" : String(v);
  // as células de texto são gravadas com formato "@" (texto puro), então não viram fórmula
  return s.substring(0, max || 500);
}

/** Recebe a entrega do aluno (POST, JSON em texto) */
function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(15000);
    if (!e || !e.postData || !e.postData.contents) {
      throw new Error("Corpo da requisição vazio.");
    }
    const d = JSON.parse(e.postData.contents);
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const nomeAba = nomeAbaSeguro_(d.turma);
    let aba = ss.getSheetByName(nomeAba);

    if (!aba) {
      aba = ss.insertSheet(nomeAba);
    }
    if (aba.getLastRow() === 0) {
      aba.getRange(1, 1, 1, CABECALHO.length).setValues([CABECALHO])
        .setFontWeight("bold").setBackground("#0f2d1c").setFontColor("#ffd60a");
      aba.setFrozenRows(1);
    }

    const et = d.etapas || {};
    const codigo = String(d.codigoEtapa8 === undefined || d.codigoEtapa8 === null ? "" : d.codigoEtapa8)
      .substring(0, MAX_CODIGO);
    const linha = [
      txt_(d.dataHora || Utilities.formatDate(new Date(), Session.getScriptTimeZone(), "dd/MM/yyyy HH:mm:ss"), 40),
      txt_(d.nome || "Não identificado", 200),
      txt_(d.turma || nomeAba, 200),
      txt_(d.time, 100),
      num_(d.nota),
      txt_(d.tempoTotal || "00:00:00", 20),
      num_(et.E1), num_(et.E2), num_(et.E3), num_(et.E4),
      num_(et.E5), num_(et.E6), num_(et.E7), num_(et.E8),
      num_(et.Bonus),
      num_(d.vars),
      num_(d.tentativas),
      num_(d.strikes),
      codigo
    ];

    const n = aba.getLastRow() + 1;
    const rng = aba.getRange(n, 1, 1, linha.length);
    // Colunas de texto (data/hora, nome, turma, time, tempo, código) como texto puro
    [1, 2, 3, 4, 6, 19].forEach(function (c) { aba.getRange(n, c).setNumberFormat("@"); });
    rng.setValues([linha]);

    return json_({ status: "OK", mensagem: "Entrega gravada com sucesso!" });
  } catch (erro) {
    return json_({ status: "ERRO", erro: String(erro) });
  } finally {
    try { lock.releaseLock(); } catch (x) {}
  }
}

/** Painel do professor (GET ?senha=...) — devolve todas as abas dinamicamente */
function doGet(e) {
  const senha = (e && e.parameter && e.parameter.senha) ? e.parameter.senha : "";
  if (senha !== SENHA_PROFESSOR) {
    return json_({ status: "ERRO", erro: "Senha incorreta." });
  }
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const turmas = {};
    ss.getSheets().forEach(function (aba) {
      const valores = aba.getDataRange().getValues();
      const nome = aba.getName();
      if (valores.length <= 1 && (valores.length === 0 || valores[0].join("") === "")) {
        return; // aba vazia (ex.: "Página1" padrão)
      }
      const cab = valores[0];
      turmas[nome] = valores.slice(1).map(function (linha) {
        const obj = {};
        cab.forEach(function (col, i) { obj[col] = linha[i]; });
        return obj;
      });
    });
    return json_({ status: "OK", turmas: turmas });
  } catch (erro) {
    return json_({ status: "ERRO", erro: String(erro) });
  }
}
