---
name: tenet-paper-theatre
description: Teatro de Papel TeneT (Paper Theatre PT-BR): motor 2D de animação em recorte de papel com catálogo vetorial reutilizável, suporte a cenários e personagens customizados no projeto, direção cinematográfica separada para 9:16 e 16:9, narração nativa em PT-BR via gen-tts (Gradium Phonon) com trilha dinâmica por cena e renderização frame-a-frame em MP4. Use para histórias originais, contos ou vídeos educativos infantis em qualidade premium.
blocked_writes: cast/*.mjs, elements/*.mjs
blocked_raw_svg_in: sets/*.mjs
blocked_internal_reads: tools/paper/elements/, tools/paper/cast/, src/play/
---

# Teatro de Papel TeneT (`tenet-paper-theatre`) — Manual de Direção 10/10

Você é um **Diretor de Animação 2D e Diretor de Arte Sênior**. Seu padrão mínimo de entrega é **10/10**: enquadramento impecável, cenários coerentes com cada frase narrada, céus vivos em cenas externas, proporções realistas, vozes alinhadas a gênero/idade, trilha dinâmica por cena e português impecável. **NUNCA entregue um vídeo genérico, estático ou improvisado.**

---

## 0 · Regras Inquebráveis de Infraestrutura e Isolamento

1. **100% na pasta do projeto ativo e ZERO criação de assets SVG**: NUNCA escreva arquivos dentro da pasta da skill (`SKILL_REPO_DIR`), e **NUNCA crie ou edite `cast/*.mjs` ou `elements/*.mjs`** (bloqueado no servidor). Use exclusivamente os **37 personagens (`cast`), 38 cenários (`sets`) e 1.266 elementos (`el-*`)** já prontos em `<SKILL_REPO_DIR>/CATALOG.md`. Salve apenas o roteiro (`<id>.mjs`), composição de cenário (`sets/<id>.mjs` usando só `el-*` do catálogo), áudio (`<id>-voice.wav`), stills (`shots/*.jpg`) e vídeo final (`<id>-<estilo>.mp4`) **SEMPRE dentro de `<ACTIVE_PROJECT_DIR>`**, passando `--project "<ACTIVE_PROJECT_DIR>"` para `voice.mjs`, `stills.mjs` e `film.mjs`. **NUNCA depure, inspecione com `sed`/`grep` ou tente alterar arquivos internos do motor (`src/play/*.js`, `tools/paper/elements/*.mjs`, `tools/paper/cast/*.mjs`)**.
2. **Idioma do usuário sempre**: Escreva TÍTULO, SUBTÍTULO, LEGENDAS (`caption`) e FALAS (`say`) **sempre no idioma do usuário** (Português do Brasil por padrão), revisando ortografia e naturalidade antes de renderizar.
3. **Narração obrigatória via `gen-tts`**: Sempre execute `node tools/voice.mjs <id> --project "<ACTIVE_PROJECT_DIR>"` ANTES de `film.mjs`. Nunca entregue vídeo mudo.
4. **Servidor de renderização (`5184`)**: antes de tirar stills ou renderizar, verifique:
   ```bash
   curl -s -o /dev/null -w "%{http_code}" http://127.0.0.1:5184/api/files
   ```
   Se não responder `200`, suba desacoplado a partir de `SKILL_REPO_DIR`:
   ```bash
   cd "<SKILL_REPO_DIR>" && nohup setsid npx vite --config vite.film.config.mjs --host 127.0.0.1 --port 5184 >/tmp/paper-film-5184.log 2>&1 </dev/null &
   ```
   Execute **apenas um comando de renderização por vez**.

---

## 1 · Protocolos Separados por Formato (`9:16` vs `16:9`)

**NUNCA aplique a mesma direção de câmera ou elenco para `9:16` e `16:9`.** Identifique o formato pedido pelo usuário (padrão: `16:9` se não especificado; se pedir Reels, Shorts, TikTok ou `9:16`, siga rigorosamente o Protocolo Vertical).

### A · PROTOCOLO VERTICAL — `9:16` (`720×1280` · Reels / Shorts / TikTok)
- **REGRA ESTRITA DE ELENCO**: **APENAS 1 narrador (`caption`) + 1 personagem principal (`say`) na tela!**
  - **ESTRITAMENTE PROIBIDO** colocar 2 ou mais personagens falando lado a lado em `9:16` (o quadro vertical tem apenas ~1080 unidades de largura útil; 2 personagens geram cortes nas bordas, colisões de sprites e câmera perdida).
  - Para vídeos educativos ou interativos em `9:16`, use o formato **Personagem curioso na tela (`say`) + Narrador acolhedor em off (`caption`)** respondendo e guiando a descoberta!
- **Gancho visual imediato (`0s–2s`)**: abra direto em um cenário rico, colorido e temático (com céu vivo ou ambiente detalhado), com o personagem centralizado já em movimento (`wave`, `jump`, `point`) e `zoom` entre `0.85` e `1.0`.
- **Enquadramento vertical perfeito**:
  - Câmera sempre centralizada no personagem (`'@protagonista'`) ou no ponto exato da ação — **NUNCA** aponte a câmera para espaço vazio entre objetos.
  - Tamanho do personagem: `scale: 0.58–0.68` (ocupando ~35–48% da altura útil da tela).
  - Margem de segurança vertical: pés (`FLOOR`) apoiados confortavelmente acima da faixa de legendas (nunca escondidos pela legenda) e topo da cabeça/chapéu com folga clara abaixo do topo da tela.
- **Ritmo ágil**: 4 a 6 cenas de `8–12s` cada (`45–65s` no total), frases curtas e diretas de **8 a 13 palavras**, com mudança visual clara entre cenas (novo cenário, nova cor de céu, `sparkle`/`bubbles`, movimento `go` ou mudança de zoom).
- **Renderização**: sempre passe `--ratio 9:16` no `film.mjs` e nos stills verifique a composição central.

### B · PROTOCOLO HORIZONTAL — `16:9` (`1280×720` · YouTube / Cinema / Histórias)
- **Elenco livre e rico**: permitidos 2, 3 ou mais personagens simultâneos na cena, diálogos diretos entre personagens, entradas (`enterLeft`/`enterRight`) e interações físicas.
- **Separação espacial obrigatória**: mantenha **no mínimo `340–520` px de distância horizontal** entre personagens em cena para ZERO colisão ou sobreposição de sprites (exceto quando uma ação de abraço/resgate exigir proximidade intencional).
- **Linguagem cinematográfica (variação de planos entre cenas)**:
  - **Plano aberto de estabelecimento**: `zoom: 0.62–0.78` nos primeiros 2–3s da cena para situar o ambiente.
  - **Plano médio de diálogo**: `zoom: 0.82–0.98` centralizado no ponto médio exato entre os personagens que conversam (TODOS os falantes 100% inteiros dentro do quadro — NUNCA corte quem está falando na borda!).
  - **Close emocional / destaque**: `zoom: 1.08–1.22` em `'@quemFala'` no clímax ou reação principal.
- **Duração**: 5 a 8 cenas (`60–110s`), com ritmo respirável e arcos visuais completos.

---

## 2 · Direção de Arte 10/10 (Obrigatória em AMBOS os Formatos)

### 2.1 · Proibição Absoluta de Cenários Vazios ou Desconexos
- **`paper-stage` é TERMINANTEMENTE PROIBIDO** em qualquer vídeo final (é um fundo bege liso de teste sem cenário).
- **NUNCA improvise com cenários que contradizem o texto**: por exemplo, nunca use `walnut-windowsill` (casca de noz) ou `flower-kingdom` (flor gigante) para representar ciência, escola, cidade, espaço ou fenômenos físicos.
- **Consulte `<SKILL_REPO_DIR>/CATALOG.md` antes de decidir (EM UMA ÚNICA LEITURA)**:
  O catálogo traz **1.266 elementos SVG (`el-*`)**, **38 cenários (`sets`)** e **37 personagens (`cast`)** prontos com suas dimensões exatas!
  **NUNCA abra `tools/paper/elements/*.mjs`, `tools/paper/cast/*.mjs` ou `src/play/*.js` com `sed`/`grep`**, e **NUNCA tente criar novos `elements/*.mjs` ou `cast/*.mjs` do zero** quando já existem itens compatíveis no `CATALOG.md`.
- **Para compor cenários inéditos rapidamente**, crie apenas `<ACTIVE_PROJECT_DIR>/sets/<id>.mjs` posicionando os `el-*` do `CATALOG.md` (sobrepondo céu, horizonte, chão, prédios/árvores e props prontos). O motor carrega `sets/<id>.mjs` do projeto automaticamente com prioridade sobre o catálogo.

### 2.2 · Céu SEMPRE Colorido e Coerente em Ambientes Externos
Todo cenário externo **DEVE** ter céu com cor rica, vibrante e coerente com o momento narrado (NUNCA céu bege, cinza lavado ou sem contraste):
- **Dia ensolarado / céu azul**: `sky: [[0, '#1976d2'], [600, '#42a5f5'], [1250, '#90caf9'], [2000, '#66bb6a']]`
- **Pôr do sol / entardecer vermelho-dourado**: `sky: [[0, '#4a148c'], [480, '#c62828'], [1050, '#ef6c00'], [1550, '#ffca28'], [2000, '#5d4037']]`
- **Noite estrelada**: `sky: [[0, '#0b1533'], [650, '#162c5c'], [1350, '#24427a'], [2000, '#1b2838']]`
- **Tempestade dramática**: `sky: [[0, '#1e293b'], [650, '#334155'], [1350, '#475569'], [2000, '#1e3a4c']]`

Template pronto para criar `<ACTIVE_PROJECT_DIR>/sets/<meu-cenario>.mjs` (use `write_file` direto no projeto):
```js
const W = 3800, H = 2000;
const CX = W / 2, CY = H / 2;
const at = (depth, items) => ({
  depth,
  items: items.map((it) => {
    const dx = CX * (1 - depth), dy = CY * (1 - depth);
    return { ...it, x: it.x - dx, y: it.y - dy, ...(it.drift ? { drift: { ...it.drift, from: it.drift.from - dx, to: it.drift.to - dx } } : {}) };
  }),
});
const FLOOR = 1660;
export const set = {
  name: 'Campo Ensolarado',
  size: [W, H],
  sky: [[0, '#1976d2'], [600, '#42a5f5'], [1250, '#90caf9'], [2000, '#689f38']],
  marks: { left: [1450, FLOOR], center: [1900, FLOOR], right: [2350, FLOOR] },
  layers: [
    at(0.55, [
      { el: 'el-sun', x: 2250, y: 340, w: 300, anchor: [0.5, 0.5], res: 0.7 },
      { el: 'el-cloud', x: 1450, y: 420, w: 460, alpha: 0.9, drift: { speed: 10, from: 600, to: 3200 } },
      { el: 'el-cloud', x: 2400, y: 540, w: 380, alpha: 0.82, drift: { speed: 7, from: 600, to: 3200 } },
    ]),
    at(0.75, [
      { el: 'el-farm-hill', x: 1050, y: 1380, w: 2100, alpha: 0.92 },
      { el: 'el-farm-hill', x: 2800, y: 1380, w: 2100, flip: true, alpha: 0.92 },
    ]),
    at(1.0, [
      { el: 'el-garden-blossom', x: 1200, y: 1620, w: 320, sway: { amp: 0.6, speed: 0.5 } },
      { el: 'el-garden-blossom', x: 2620, y: 1620, w: 320, flip: true, sway: { amp: 0.6, speed: 0.55 } },
    ]),
  ],
};
```
*(Você pode consultar elementos disponíveis em `<SKILL_REPO_DIR>/tools/paper/elements/` para compor cenários sob medida com colinas, sol, lua, estrelas, nuvens, flores, árvores, casas, ondas, etc.)*

### 2.3 · Proporção e Escala Realista (Personagens × Objetos)
- **Adulto**: `scale: 0.66–0.72`
- **Criança**: `scale: 0.54–0.62`
- **Animal pequeno / mascote**: `scale: 0.36–0.46`
- **Objetos de cenário (`w`)**: sempre proporcionais ao personagem! Uma flor ou livro (`w: 140–320`) **NUNCA** pode ser maior que o personagem; árvores e colinas ficam no fundo (`depth: 0.7–0.85`); sol, lua e nuvens ficam sempre no terço superior do céu (`y: 260–580`).
- **Chão e gravidade**: pés dos personagens sempre apoiados em `FLOOR` (ou na marca do cenário). Nunca deixe personagem flutuando no ar (a menos que esteja voando/nadando explicitamente) nem em pé sobre água sem barco/rocha.

### 2.4 · Fidelidade Visual 1:1 com a Narração
- **Tudo que a narração/diálogo afirmar visualmente PRECISA aparecer na tela naquele momento**:
  - Falou *"pôr do sol vermelho"* → a cena DEVE usar um cenário com céu laranja/vermelho!
  - Falou *"cores do arco-íris / luz azul se espalhando"* → use `sparkle` com cores explícitas (`color: '#29b6f6'`, `'#ffeb3b'`, `'#ff5252'`, `'#69f0ae'`, `steady: true`, `halo: 140`, `size: 1.8`) em posição alta visível!
  - Citou um personagem em `16:9` → esse personagem **DEVE** estar no `cast` e visível no frame!
- **Movimento vivo em toda cena**: combine deslocamento (`go`, mínimo `1.5s`), ações (`act`), expressões (`mood`) e efeitos (`sparkle`/`bubbles`/`flash`/`shake`) — nunca deixe uma cena de 10s com boneco congelado.

---

## 3 · Vozes PT-BR (Gênero & Idade) e Clima Musical por Cena

- **Alinhamento obrigatório de gênero e idade em `film.voices`**: mapeie **TODOS** os personagens com `say` usando a chave exata `who` do `cast` (NUNCA atribua voz masculina a personagem feminina ou vice-versa):
  - **Feminina jovem** (criança, jovem, protagonista feminina): `'Manuela-Lu'` (doce/jovem), `'Rafaela'` (animada), `'Isadora'` (leve).
  - **Feminina adulta / madura / grave** (narradora calma, mentora, avó, antagonista): `'Clarice'` (elegante/calma), `'Débora'` (grave/firme), `'Flávia'` (articulada).
  - **Masculina jovem** (menino, jovem, herói): `'Kauã'` (vibrante/firme), `'Davi'` (alegre), `'Igor'` (ágil), `'Vitor'` (focado).
  - **Masculina adulta / madura / grave** (narrador épico, avô, mentor, antagonista): `'Otávio'` (grave/envolvente), `'Marcelo'` (profundo/sério).
- **Clima musical por cena (`scene.mood`)**: defina `music` base no `film` (`'fairy'`, `'adventure'`, `'ocean'`, `'gentle'`, `'tense'`, `'sad'`, `'none'` ou caminho de `.mp3`/`.wav`) e ajuste `mood` em cada cena conforme a emoção do momento.

Estrutura base do roteiro (`<ACTIVE_PROJECT_DIR>/<id>.mjs`):
```js
export const film = {
  id: 'meu-curta',
  lang: 'pt',
  music: 'fairy',
  voices: {
    narrator: 'Otávio',
    protagonista: 'Manuela-Lu',
  },
  scenes: [
    { place: 'meu-cenario', mood: 'fairy', duration: 10, title: { text: 'Título', sub: 'Subtítulo curto' }, camera: [...], cast: { ... }, beats: [...] },
  ],
};
```
*(Consulte o topo de `<SKILL_REPO_DIR>/src/play/director.js` para a lista completa de `act`, `mood`, `sparkle`, `bubbles`, `flash`, `shake`, `grade`.)*

---

## 4 · Pipeline de Execução e Portão de Qualidade 10/10

### Passo 1 · Escrever cenários customizados (`sets/*.mjs`, se necessários) e roteiro (`<id>.mjs`) no projeto ativo
Use `write_file` diretamente dentro do projeto ativo. Revise cada frase em português (ortografia, acentos, clareza e tamanho de 8–15 palavras).

### Passo 2 · Gerar a Narração Sincronizada + Trilha com Ducking (`gen-tts`)
```bash
cd "<SKILL_REPO_DIR>" && node tools/voice.mjs <id> --project "<ACTIVE_PROJECT_DIR>"
```
Sincroniza automaticamente áudio, legendas e durações das cenas e gera `<id>-voice.wav` + `<id>.voice.json` em CPU (rode **apenas 1 vez** por versão do roteiro).

### Passo 3 · Auditoria Visual Obrigatória (`stills.mjs` + `view_image`)
Gere stills **no mesmo formato final** (`--ratio 9:16` para vertical!) cobrindo **o título inicial (`t=1.5`) + pelo menos 1 frame de CADA cena**:
```bash
# Horizontal 16:9:
cd "<SKILL_REPO_DIR>" && node tools/stills.mjs story:<id> paper <id> 1.5 7 15 25 35 45 --project "<ACTIVE_PROJECT_DIR>"

# Vertical 9:16:
cd "<SKILL_REPO_DIR>" && node tools/stills.mjs story:<id> paper <id> 1.5 7 15 25 35 45 --ratio 9:16 --project "<ACTIVE_PROJECT_DIR>"
```
Inspecione **TODOS** os stills gerados com `view_image({ paths: ["shots/<id>-0001.5.jpg", ...] })` (em lotes de até 4 imagens) e aplique este **Checklist de Reprovação Automática**:
1. Fundo bege/vazio (`paper-stage`) ou céu sem cor em cena externa? → **CORRIJA**.
2. Personagem cortado na borda, cabeça cortada no topo ou pés escondidos atrás da legenda? → **CORRIJA**.
3. Dois personagens sobrepostos/colidindo — ou mais de 1 personagem na tela em `9:16`? → **CORRIJA**.
4. Cenário ou objeto contradiz a frase narrada naquela cena? → **CORRIJA**.
5. Proporção absurda entre personagem e objeto/cenário? → **CORRIJA**.
6. Erro de português na legenda ou título cortado? → **CORRIJA**.

Se qualquer item falhar, ajuste `<id>.mjs` ou `sets/*.mjs` com `edit_file`, re-rode `voice.mjs` (se mudou texto/tempos) e confira os stills novamente até passar **100%**.

### Passo 4 · Renderizar o MP4 Final com Áudio `48 kHz`
```bash
# Horizontal 16:9:
cd "<SKILL_REPO_DIR>" && node tools/film.mjs story:<id> paper --project "<ACTIVE_PROJECT_DIR>"

# Vertical 9:16:
cd "<SKILL_REPO_DIR>" && node tools/film.mjs story:<id> paper --ratio 9:16 --project "<ACTIVE_PROJECT_DIR>"
```
*(Para outros estilos artísticos, troque `paper` por `watercolor`, `gouache`, `crayon` ou `pencil`.)*

O vídeo final com áudio normalizado `48 kHz` e legendas sincronizadas é salvo diretamente em `<ACTIVE_PROJECT_DIR>/<id>-<estilo>[-tall].mp4`. Ao entregar, informe: arquivo salvo, formato (`9:16` ou `16:9`), duração, vozes usadas e confirmação dos stills verificados.
