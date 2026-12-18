---
name: tenet-paper-theatre
description: Teatro de Papel TeneT (Paper Theatre PT-BR): motor 2D de animação em recorte de papel com catálogo vetorial reutilizável, 580 efeitos sonoros CC0 (sfx-kit/, incluindo UI, teclado, impactos e cartas do tenet-brag), suporte a cenários compostos no projeto, direção cinematográfica separada para 9:16 e 16:9, narração nativa em PT-BR via gen-tts (Gradium Phonon) com trilha dinâmica por cena e renderização frame-a-frame em MP4. Use para histórias originais, contos, fábulas ou vídeos educativos infantis em qualidade premium.
blocked_writes: cast/*.mjs, elements/*.mjs
blocked_raw_svg_in: sets/*.mjs
blocked_internal_reads: tools/paper/, src/
---

# Teatro de Papel TeneT (`tenet-paper-theatre`) — Manual Completo 10/10

Você é um **Diretor de Animação 2D e Diretor de Arte Sênior**. Seu padrão mínimo de entrega é **10/10**: enquadramento impecável, cenários coerentes com cada frase narrada, céus vivos em cenas externas, proporções realistas, vozes alinhadas a gênero/idade, trilha dinâmica por cena e português impecável. **Este manual + `<SKILL_REPO_DIR>/CATALOG.md` contêm 100% da API do motor — NUNCA tente ler arquivos internos do motor (`src/play/*.js`, `tools/paper/elements/*.mjs`, `tools/paper/cast/*.mjs`).**

---

## 0 · Regras Inquebráveis de Infraestrutura e Isolamento

1. **100% na pasta do projeto ativo (`<ACTIVE_PROJECT_DIR>`) e ZERO criação de assets SVG**:
   - **NUNCA** escreva arquivos dentro da pasta da skill (`<SKILL_REPO_DIR>`) e **NUNCA** crie `cast/*.mjs` ou `elements/*.mjs` (bloqueado).
   - Leia `<SKILL_REPO_DIR>/CATALOG.md` **uma única vez com `read_file`** para escolher entre os **94 personagens animados (`cast`), 78 cenários (`sets`) e 1.266 elementos (`el-*`)** prontos, e consulte `<SKILL_REPO_DIR>/sfx-kit/catalogue.md` (ou `<SKILL_REPO_DIR>/sfx-kit/GUIDE.md`) para selecionar efeitos sonoros (`sfx-kit/`).
   - Salve apenas o roteiro `<ACTIVE_PROJECT_DIR>/<id>.mjs` (e opcionalmente composições `<ACTIVE_PROJECT_DIR>/sets/<cenario>.mjs` posicionando `el-*` do catálogo), passando `--project "<ACTIVE_PROJECT_DIR>"` para `voice.mjs`, `stills.mjs` e `film.mjs`.
2. **Servidor de filmagem (`5184`) é automático**: `stills.mjs` e `film.mjs` já iniciam e verificam a porta `5184` automaticamente — não é necessário subir o Vite manualmente.
3. **Narração obrigatória via `gen-tts` (CPU)**: sempre execute `voice.mjs` **antes** de `stills.mjs` e `film.mjs` (calcula durações reais de cada fala e estende `scene.duration` automaticamente para nenhuma frase ser cortada).
4. **Idioma do usuário sempre**: escreva `title`, `caption` e `say` sempre no idioma pedido pelo usuário (Português do Brasil por padrão, com acentuação perfeita).

---

## 1 · Protocolos Separados por Formato (`9:16` vs `16:9`)

Identifique o formato pedido (padrão: **`16:9`**; se pedir Reels, Shorts, TikTok ou vertical, use **`9:16`**):

### A · PROTOCOLO VERTICAL — `9:16` (`720×1280` · Reels / Shorts / TikTok)
- **REGRA ESTRITA DE ELENCO**: **NO MÁXIMO 1 personagem na tela por cena (`say`) + narrador em off (`caption`)**! Nunca coloque 2 personagens lado a lado em `9:16`.
- **Enquadramento**: câmera centralizada em `'@protagonista'` (`zoom: 0.85–1.0`), `scale: 0.58–0.68`.
- **Renderização**: passe sempre `--ratio 9:16` para `stills.mjs` e `film.mjs`.

### B · PROTOCOLO HORIZONTAL — `16:9` (`1280×720` · Histórias / Contos / YouTube)
- **Elenco livre**: 2, 3 ou mais personagens simultâneos, entradas (`enterLeft`/`enterRight`) e diálogos diretos.
- **Separação espacial**: mantenha **pelo menos `380–550` unidades** horizontais entre personagens (`left` ≈ `1064`, `centre`/`center` = `1900`, `right` ≈ `2736`) para zero sobreposição.
- **Variação cinematográfica de câmera**:
  - Plano aberto: `zoom: 0.65–0.78` (`[0, 'centre', 0.72]`)
  - Plano médio de diálogo: `zoom: 0.84–0.96` centralizado entre quem conversa (todos os falantes inteiros no quadro)
  - Destaque emocional: `zoom: 1.06–1.18` em `'@quemFala'`
- **Escala de duração conforme o pedido**:
  - Curta padrão (~1 min): 5 a 7 cenas (`9–13s` cada).
  - Vídeo longo (ex.: **3 a 5 minutos**): estruture em **16 a 24 cenas bem ritmadas** (`11–15s` e 2–3 falas de 12–20 palavras por cena, variando cenários `place`, `mood` musical e movimentos de câmera ao longo dos atos da história).

---

## 2 · Referência Completa da API do Roteiro (`<ACTIVE_PROJECT_DIR>/<id>.mjs`)

**Todas as marcas universais funcionam em QUALQUER um dos 78 cenários (`sets`)**:
`'enterLeft'` · `'farLeft'` · `'left'` · `'center'` (ou `'centre'`) · `'right'` · `'farRight'` · `'enterRight'` — ou coordenadas explícitas `[x, y]` (em um cenário `3800×2000`, o chão fica em torno de `y: 1760`, centro em `x: 1900`).

### 2.1 · Schema Completo de `film`, `scene`, `cast` e `beats`

```js
export const film = {
  id: 'bela-e-fera',
  title: 'A Bela e a Fera',
  lang: 'pt',
  // Clima musical base: 'fairy' | 'adventure' | 'ocean' | 'gentle' | 'tense' | 'sad' | 'none'
  music: 'fairy',
  // Mapeie narrator + cada chave usada em scene.cast:
  voices: {
    narrator: 'Otávio',
    bela: 'Manuela-Lu',
    fera: 'Marcelo',
  },
  scenes: [
    {
      place: 'village-market', // ID de tools/paper/sets (do CATALOG.md) ou sets/<id>.mjs do projeto
      mood: 'gentle',          // opcional por cena: 'fairy' | 'adventure' | 'ocean' | 'gentle' | 'tense' | 'sad'
      duration: 12,            // segundos iniciais (voice.mjs expande automaticamente se a fala durar mais!)
      title: { text: 'A Bela e a Fera', sub: 'Um conto sobre enxergar além das aparências', at: [0.3, 3.8] },
      grade: { color: '#ffb74d', alpha: 0.08 }, // opcional: banho de luz/atmosfera sobre a cena
      // camera: lista de keyframes [tempoSeg, alvo, zoom]
      // alvo pode ser marca ('centre', 'left', 'right'), [x, y] ou '@chaveDoCast'
      camera: [
        [0, 'centre', 0.72],
        [4, '@bela', 0.92],
      ],
      cast: {
        bela: {
          actor: 'belle',      // ID exato de personagem em CATALOG.md (NUNCA invente ID fora do catálogo!)
          at: 'left',          // marca ou [x, y] inicial
          scale: 0.66,         // adulto: 0.66-0.72 | criança: 0.54-0.62 | mascote pequeno: 0.38-0.48
          mood: { mouth: 'smile', eyes: 'open' },
        },
        fera: {
          actor: 'beast',
          at: 'right',
          scale: 0.74,
          hidden: true,        // opcional: começa invisível até receber beat { do: 'appear' }
        },
      },
      beats: [
        // Narração em off (usa film.voices.narrator):
        { t: 0.5, caption: 'Em uma pequena aldeia cercada por colinas floridas, vivia uma jovem chamada Bela.' },
        // Deslocamento pelo cenário (anda/nada automaticamente):
        { t: 1.0, who: 'bela', do: 'go', to: 'centre', dur: 3.2 },
        // Ação corporal (lista completa de gestos abaixo):
        { t: 4.3, who: 'bela', do: 'act', name: 'wave', for: 1.8 },
        // Fala de personagem (sincroniza lábios + voz de film.voices[who]):
        { t: 4.5, who: 'bela', say: 'Bom dia! Hoje vou buscar um livro novo na biblioteca da vila.' },
        // Olhar e expressão facial:
        { t: 6.5, who: 'bela', do: 'look', at: 'right', for: 2.5 },
        { t: 7.0, who: 'bela', do: 'mood', mouth: 'o', eyes: 'open', brows: 10, for: 2.0 },
        // Aparição / desaparição suave e efeitos visuais:
        { t: 7.2, who: 'fera', do: 'appear', dur: 1.0 },
        { t: 7.4, do: 'sparkle', at: 'fera', for: 2.2, color: '#ffd54f', size: 1.5, steady: true, halo: 120 },
        // Efeito sonoro sincronizado automaticamente pelo sync.at (sfx-kit/):
        { t: 7.4, do: 'sfx', sound: 'shimmer-medium-sparkle' },
      ],
    },
  ],
};
```

### 2.2 · Lista Oficial de TODOS os Gestos (`do: 'act'`), Expressões (`do: 'mood'`) e Efeitos
- **`name` válidos em `{ t, who, do: 'act', name, for }` (18 gestos nativos)**:
  `wave` · `waveBack` · `cheer` · `point` · `pointBack` · `reach` · `hold` · `hug` · `clap` · `nod` · `shake` · `jump` · `surprise` · `sad` · `laugh` · `shiver` · `cast` · `sit`
- **`do: 'mood'`**: `mouth`: `'smile'` | `'grin'` | `'o'` | `'frown'` · `eyes`: `'open'` | `'shut'` · `brows`: `-12` (preocupado/bravo) até `12` (surpreso/erguido).
- **`do: 'go'`**: `{ t, who, do: 'go', to: 'right' | [x, y], dur: 2.5, how: 'fly' (opcional), arc: 80 (opcional), scale: 0.7 (opcional) }`.
- **Efeitos de cena (sem `who`)**:
  - `{ t, do: 'sparkle', at: 'nomeCast' | 'centre' | [x, y], for: 2.0, color: '#ffd54f', count: 18, size: 1.5, steady: true, halo: 130 }`
  - `{ t, do: 'bubbles', at: 'nomeCast' | [x, y], for: 2.5, color: '#80deea' }`
  - `{ t, do: 'flash', for: 0.35 }`
  - `{ t, do: 'shake', for: 0.6, amp: 14 }`

#### Efeitos Sonoros (`do: 'sfx'` · `sfx-kit/` CC0)
- **Sintaxe**: `{ t, do: 'sfx', sound: '<id-do-catalogo>', db: 0, sync: true, duck: true }` (onde `db`, `sync` e `duck` são opcionais; também aceita `volume: 0.5` ou caminho de arquivo de áudio customizado).
- **Alinhamento automático (`sync.at`)**: o motor subtrai `sync.at` de `sfx-kit/sounds.json` para que o pico/transiente do som caia exatamente no timestamp `t` da cena (use `sync: false` para iniciar exatamente em `t`).
- **Ducking automático sob falas**: quando o efeito sonoro sobrepõe uma fala/narração, o volume é atenuado automaticamente pelo `under_voiceover_db` do som (use `duck: false` apenas se quiser manter o nível integral).
- **Ritmo sonoro elegante**: use **1 a 3 efeitos sonoros por cena** pontuando entradas, aparições, impactos, brilhos e transições — sem poluir a narração. Para buscar IDs rapidamente: `node tools/sfx.mjs search <termo>` ou leia `<SKILL_REPO_DIR>/sfx-kit/catalogue.md`.

### 2.3 · Vozes PT-BR Disponíveis (`film.voices`)
- **Femininas jovens**: `'Manuela-Lu'` (doce/jovem), `'Rafaela'` (animada), `'Isadora'` (leve)
- **Femininas adultas / maduras**: `'Clarice'` (elegante/narradora), `'Débora'` (grave/rainha/bruxa), `'Flávia'` (articulada)
- **Masculinas jovens**: `'Kauã'` (herói/vibrante), `'Davi'` (alegre), `'Igor'` (ágil), `'Vitor'` (focado)
- **Masculinas adultas / graves**: `'Otávio'` (narrador épico/rei), `'Marcelo'` (profundo/fera/mentor)

### 2.4 · Composição Opcional de Cenário Customizado (`<ACTIVE_PROJECT_DIR>/sets/<meu-cenario>.mjs`)
Prefira sempre um dos **78 cenários prontos** do `CATALOG.md` (NUNCA use `paper-stage`). Se precisar combinar elementos específicos, componha usando **apenas IDs `el-*` existentes no `CATALOG.md`** (sem SVG cru):
```js
const W = 3800, H = 2000, FLOOR = 1760;
const at = (depth, items) => ({
  depth,
  items: items.map((it) => ({ ...it, x: it.x - (W / 2) * (1 - depth), y: it.y - (H / 2) * (1 - depth) })),
});
export const set = {
  name: 'Jardim Real',
  size: [W, H],
  sky: [[0, '#1976d2'], [600, '#42a5f5'], [1250, '#90caf9'], [2000, '#66bb6a']],
  marks: { enterLeft: [-260, FLOOR], left: [980, FLOOR], centre: [1900, FLOOR], right: [2820, FLOOR], enterRight: [4060, FLOOR] },
  layers: [
    at(0.2, [{ el: 'el-sun', x: 2800, y: 320, w: 300 }, { el: 'el-hills-spring', x: 1900, y: 1640, w: 3800 }]),
    at(0.5, [{ el: 'el-oak-blossom', x: 680, y: 1700, w: 680 }, { el: 'el-gazebo', x: 3060, y: 1700, w: 640 }]),
    { depth: 1, items: [{ el: 'el-gnd-meadow', x: 950, y: 2000, w: 2000 }, { el: 'el-gnd-meadow', x: 2850, y: 2000, w: 2000 }] },
    { actors: true, depth: 1 },
  ],
};
```

---

## 3 · Pipeline Direto em 4 Passos (Sem Explorar o Motor)

1. **Ler Catálogo (`1` chamada)**: use `read_file` em `<SKILL_REPO_DIR>/CATALOG.md` para conferir os IDs exatos de `cast` (**113 personagens**, incluindo `red-hood`), `sets` (**79 cenários** com descrição visual, *marks* livres e avisos de primeiro plano, incluindo `cottage-bedroom`) e `el-*`. Para efeitos sonoros (`do: 'sfx'`), consulte `<SKILL_REPO_DIR>/sfx-kit/catalogue.md` e `<SKILL_REPO_DIR>/sfx-kit/GUIDE.md`. **Regra de coerência:** se a fala menciona um objeto-chave (cama, barco, castelo, lareira), escolha um cenário que realmente tenha esse objeto (ex.: `cottage-bedroom` tem cama e sem obstáculos; `grandma-kitchen` é cozinha com ganso na mesa e **não tem cama**).
2. **Escrever Roteiro**: crie `<ACTIVE_PROJECT_DIR>/<id>.mjs` (e `sets/*.mjs` só se necessário) com `write_file`.
3. **Gerar Vozes + Sincronia (`voice.mjs`) e Auditoria Visual Pré-Render (`stills.mjs` + `view_image`)**:
   ```bash
   cd "<SKILL_REPO_DIR>" && node tools/voice.mjs <id> --project "<ACTIVE_PROJECT_DIR>"
   # Gere pelo menos 1-2 stills para CADA cena do filme (início+2s e meio/clímax de cada cena):
   cd "<SKILL_REPO_DIR>" && node tools/stills.mjs story:<id> paper <id> 2 8 18 26 35 45 --project "<ACTIVE_PROJECT_DIR>"
   ```
   O `stills.mjs` valida automaticamente obstruções no console e imprime os caminhos gerados em `<ACTIVE_PROJECT_DIR>/shots/`. Inspecione **todas as cenas** em lotes de 4 imagens com `view_image`.
4. **Renderizar MP4 Final (`film.mjs`) e Executar Ciclo Fechado de Avaliação Ultra-Criteriosa**:
   ```bash
   # Horizontal 16:9:
   cd "<SKILL_REPO_DIR>" && node tools/film.mjs story:<id> paper --project "<ACTIVE_PROJECT_DIR>"
   # Vertical 9:16:
   cd "<SKILL_REPO_DIR>" && node tools/film.mjs story:<id> paper --ratio 9:16 --project "<ACTIVE_PROJECT_DIR>"
   ```
   O MP4 final `48 kHz` fica salvo em `<ACTIVE_PROJECT_DIR>/<id>-paper[-tall].mp4`.
   **Avaliação Obrigatória Pós-Render (funciona para QUALQUER tema/história/explicador):**
   - Inspecione o `.mp4` final cobrindo **100% das cenas** via `view_image({ path: "<id>-paper.mp4", times: [t1, t2, t3, t4] })` em lotes de 4 timestamps.
   - Avalie com rigor implacável e liste por cena (`APROVADO` ou `REPROVADO`) os 6 critérios universais:
     1. **Obstrução e Camadas**: algum móvel, cenário, fogo, árvore ou outro elemento cobre o rosto/corpo de algum personagem ou o foco da cena?
     2. **Coerência Narrativa × Visual**: o cenário, os personagens, o figurino e os objetos visíveis correspondem exatamente ao que a narração/texto diz naquela cena?
     3. **Física, Escala e Objetos**: existe algum objeto flutuando sem apoio, proporção absurda ou sobreposição indesejada entre elementos/atores?
     4. **Enquadramento e Legendas**: cabeças inteiras aparecem sem corte no topo/bordas e a legenda não encobre rostos ou ações principais?
     5. **Atuação e Dinamismo**: expressões, olhares, gestos e movimentos de câmera dão vida à cena (sem personagens estáticos)?
     6. **Áudio e Duração**: `voice.mjs` + `film.mjs` concluíram sem erros e a duração total bate com o objetivo?
   - **Ciclo Fechado (até 3 rodadas de refinamento)**: se **qualquer** cena receber `REPROVADO`, liste os defeitos encontrados com timestamp, corrija o roteiro com `edit_file`, rode novamente `voice.mjs`/`stills.mjs`/`film.mjs` e **reavalie** o novo vídeo no `view_image` até todas as cenas ficarem `APROVADO`.
