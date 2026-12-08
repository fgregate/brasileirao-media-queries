# Como configurar o recebimento de notas (Brasileirão Responsivo)

O exercício dos alunos envia a nota para uma **planilha do Google** por meio de um *Google Apps Script*. O professor consulta tudo no `professor.html`.

## 1. Criar a planilha
1. Acesse <https://sheets.google.com> e crie uma planilha em branco (ex.: `Brasileirão Responsivo - Notas`).
2. Não precisa criar abas nem cabeçalhos: **uma aba por turma é criada automaticamente** na primeira entrega.

## 2. Colar o script
1. Na planilha: **Extensões › Apps Script**.
2. Apague o código padrão e cole **todo** o conteúdo de `apps-script/Codigo.gs`.
3. No topo, troque o valor de `SENHA_PROFESSOR` por uma senha sua:
   ```js
   const SENHA_PROFESSOR = "minha-senha-forte-aqui";
   ```
4. Salve (💾 ou `Ctrl+S`).

> A senha existe **somente** no `Codigo.gs`. O `professor.html` pede a senha na tela e o Apps Script é quem valida.

## 3. Implantar como App da Web
1. **Implantar › Nova implantação**.
2. Engrenagem ⚙ › tipo **App da Web**.
3. **Executar como:** *Eu* (sua conta).
4. **Quem pode acessar:** **Qualquer pessoa**.
5. Clique em **Implantar** e **autorize** o acesso (Revisar permissões › escolha sua conta › *Avançado* › *Acessar (nome do projeto)* › *Permitir*).
6. Copie a **URL do app da Web** — termina em `/exec`.

## 4. Onde colar a URL
- **(a) Para os alunos:** abra `js/exercicio.js` e cole a URL na constante `CONFIG.urlApi`, no topo do arquivo:
  ```js
  const CONFIG = { urlApi: "https://script.google.com/macros/s/XXXX/exec", /* ... */ };
  ```
- **(b) Para o professor:** abra o `professor.html`, cole a URL no campo **URL do Apps Script** e digite a senha. A URL fica salva no navegador (`localStorage`); a senha fica só na sessão.

## 5. Reimplantar depois de editar o script
Alterou o `Codigo.gs`? A URL só passa a usar o código novo após uma nova versão:
**Implantar › Gerenciar implantações › ✏ (editar) › Versão: _Nova versão_ › Implantar.**
A URL `/exec` continua a mesma.

## 6. Testar
Substitua `SUA_URL` pela URL `/exec`.

**PowerShell**
```powershell
$payload = @{
  dataHora="08/12/2026 14:32:10"; nome="Maria Souza"; turma="DETS-I-1A-26CT/S"; time="Flamengo"
  nota=87; tempoTotal="02:14:35"
  etapas=@{E1=10;E2=8.5;E3=10;E4=12;E5=15;E6=10;E7=5;E8=11.3;Bonus=5}
  vars=5; tentativas=23; codigoEtapa8="@media (min-width: 768px) { .artilharia { display:grid; } }"
  strikes=0; antiCola=$false
} | ConvertTo-Json -Depth 5
Invoke-RestMethod -Uri "SUA_URL" -Method Post -Body $payload -ContentType "text/plain"
# Consulta (painel):
Invoke-RestMethod -Uri "SUA_URL?senha=minha-senha-forte-aqui"
```

**curl**
```bash
curl -L -X POST "SUA_URL" -H "Content-Type: text/plain" \
  -d '{"dataHora":"08/12/2026 14:32:10","nome":"Maria Souza","turma":"DETS-I-1A-26CT/S","time":"Flamengo","nota":87,"tempoTotal":"02:14:35","etapas":{"E1":10,"E2":8.5,"E3":10,"E4":12,"E5":15,"E6":10,"E7":5,"E8":11.3,"Bonus":5},"vars":5,"tentativas":23,"codigoEtapa8":"@media (min-width:768px){}","strikes":0,"antiCola":false}'
curl -L "SUA_URL?senha=minha-senha-forte-aqui"
```
Resposta esperada do POST: `{"status":"OK",...}`. Uma aba chamada `DETS-I-1A-26CT-S` deve aparecer na planilha (caracteres `/ \ ? * [ ] :` viram `-` e o nome é limitado a 90 caracteres).

## 7. Avisos de segurança
- Use uma **senha forte** (não `admin123`). Ela trafega na URL do GET; não reutilize senhas pessoais.
- **Quem tiver a URL `/exec` pode enviar notas falsas.** Não divulgue a URL fora da turma e confira entregas suspeitas (tempo, strikes, código da Etapa 8).
- O exercício é **formativo**: o envio é feito no navegador do aluno e não é à prova de fraude.
- Se a URL vazar, crie uma nova implantação (nova URL) e desative a antiga.

## 8. Ao publicar no GitHub Pages — NÃO publique
- `GABARITO-PROFESSOR.md`
- a pasta `ferramentas/`
- `site/index.html` e `site/style.css` (gabarito do site pronto)

Publique apenas o necessário para os alunos (exercício + `js/exercicio.js`). Evite também publicar o `professor.html` se não quiser expor o painel (mesmo protegido pela senha do Apps Script, ele pode ser aberto localmente via `file://`).
