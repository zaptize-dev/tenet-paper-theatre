---
name: tenet-paper-theatre
description: Teatro de Papel TeneT (Paper Theatre PT-BR): motor 2D de animação em recorte de papel com 414 SVGs reutilizáveis, direção por roteiro em JavaScript, narração nativa em português via gen-tts (Gradium Phonon) e renderização frame-a-frame em MP4. Use para criar curtas animados em estilo recorte de papel, aquarela, guache ou giz, adicionar personagens/cenários ou renderizar histórias narradas em PT-BR.
---

# Teatro de Papel TeneT (`tenet-paper-theatre`)

Um curta animado = um roteiro em dados (`universe/films/<id>.mjs`). Personagens articulados, cenários em camadas, elementos e estilos de pintura já estão prontos no catálogo (414 SVGs). O diretor interpreta o roteiro, **`tools/voice.mjs` sintetiza a narração em português via `~/.local/bin/gen-tts` (Gradium Phonon)** e **`tools/film.mjs` renderiza frame a frame em MP4 com áudio e legendas sincronizados** — sem depender de modelo de vídeo.

## Regras Inquebráveis (PT-BR + TeneT)

1. **Idioma do usuário sempre**: Escreva **TÍTULO, SINOPSE, LEGENDAS (`caption`) e FALAS (`say`) SEMPRE no idioma do usuário** (Português do Brasil por padrão). **NUNCA** copie textos ou títulos em chinês dos exemplos antigos do repositório.
2. **Narração obrigatória via `gen-tts`**: Sempre gere a trilha de voz com `node tools/voice.mjs <id>` ANTES de rodar `node tools/film.mjs`. Nunca entregue um vídeo mudo.
3. **Entrega no projeto ativo**: Ao finalizar, **copie o `.mp4` final** (`out/<id>-<estilo>.mp4`) para a pasta do projeto ativo do TeneT Studio para que o usuário possa baixar/visualizar diretamente na interface.
4. **Inspeção visual obrigatória**: Antes de renderizar o filme completo, tire frames de verificação com `node tools/stills.mjs` e inspecione-os com `view_image`.

---

## Antes de Começar

- Trabalhe no diretório raiz do repositório da skill (`SKILL_REPO_DIR`).
- Verifique se o servidor de renderização (`5184`) está rodando:
  ```bash
  curl -s -o /dev/null -w "%{http_code}" http://127.0.0.1:5184/api/files
  ```
  Se não responder `200`, inicie em background desacoplado:
  ```bash
  nohup setsid npx vite --config vite.film.config.mjs --host 127.0.0.1 --port 5184 >/tmp/paper-film-5184.log 2>&1 </dev/null &
  ```
- Rode **apenas um comando de renderização por vez**. Valide primeiro no estilo `paper` (recorte de papel), que é o mais rápido; depois, se o usuário pediu outro estilo (`watercolor`, `gouache`, `crayon`, `pencil`), renderize o final nesse estilo.

---

## Fluxo Completo: Transformar uma Ideia em Curta Narrado (PT-BR)

Se o usuário não especificar duração, estilo ou proporção, use o padrão: **45–60 segundos, estilo `paper`, 16:9 (`1280x720`)**. Para vertical/Reels, passe `--ratio 9:16`.

### 1. Conferir o Catálogo
Execute `node tools/catalog.mjs` ou consulte `public/catalog/catalog.json` / `ls tools/paper/cast` e `ls tools/paper/sets` para reaproveitar personagens e cenários prontos sempre que possível.

### 2. Criar Personagem ou Cenário Novo (se faltar no catálogo)
- **Personagem novo**: crie `tools/paper/cast/<id>.mjs` (usando `cast/prince.mjs` como referência, ou gere arte com `~/.local/bin/gen-image` + `node tools/import-character.mjs` conforme `character-gen.md`).
  - Valide com `node tools/sheet.mjs <id>` e inspecione `shots/sheet-<id>-paper.png` com `view_image` (corrija proporções se necessário).
- **Cenário novo**: crie `tools/paper/sets/<id>.mjs` (usando `sets/seabed-garden.mjs` como referência) e valide com `node tools/setshot.mjs <id>` + `view_image`.

### 3. Escrever a História e o Roteiro (`universe/films/<id>.mjs`)
Crie `universe/stories/<id>.json` (em português!) e `universe/films/<id>.mjs` seguindo o formato documentado no topo de `src/play/director.js` (referência: `universe/films/little-mermaid.mjs`):

- **Vozes PT-BR nativas (`film.voices`)**: configure `lang: 'pt'` e escolha vozes do catálogo `gradium/phonon-voices` (todas disponíveis localmente no `gen-tts`):
  - **Masculinas**: `'Kauã'` (narrador vibrante/firme), `'Otávio'` (narrador grave e envolvente, ótimo para contos), `'Davi'` (alegre), `'Igor'`, `'Vitor'`, `'Marcelo'` (sério/profundo).
  - **Femininas**: `'Manuela-Lu'` (doce/jovem), `'Rafaela'` (animada), `'Isadora'` (leve), `'Clarice'` (narradora elegante e calma), `'Débora'`, `'Flávia'`.
  - Exemplo no `export const film = { ... }`:
    ```js
    export const film = {
      id: 'meu-curta',
      lang: 'pt',
      voices: {
        narrator: 'Otávio',
        heroi: 'Kauã',
        amiga: 'Manuela-Lu',
      },
      scenes: [ ... ],
    };
    ```
- **Legendas e narração curtas**: máximo **12–16 palavras por frase** (`caption` para narrador, `say` + `who` para falas de personagens), de 2 a 4 falas por cena, deixando espaço de ~3–5s entre uma fala e outra para evitar sobreposição (`overlap`).
- **Câmera (`camera: [[t, alvo, zoom], ...]`)**: 4 a 6 keyframes por cena — comece mostrando o cenário (`0.65–0.85`), aproxime (`1.0–1.3`) nas falas e expressões importantes. Use `'@nome'` para acompanhar o personagem.
- **Ações (`act`)**: `wave`, `waveBack`, `cheer`, `point`, `pointBack`, `reach`, `hold`, `nod`, `shake`, `jump`, `surprise`, `sad`, `laugh`, `shiver`, `cast`, `sit`, `hug`, `clap`.
- **Expressões (`mood`)**: `mouth` (`smile`, `grin`, `o`, `frown`, `shy`), `eyes` (`open`, `shut`).
- **Efeitos**: `flash`, `shake`, `sparkle` (`steady: true`, `halo`, `size`, `at`), `bubbles`.

### 4. Gerar a Narração em Português (`gen-tts`)
```bash
node tools/voice.mjs <id>
```
Isso executa `~/.local/bin/gen-tts --lang pt --batch -` em CPU (rápido, sem pausar a GPU do LLM), gera `out/<id>-voice.wav` e salva as durações reais em `universe/films/<id>.voice.json`.
- O script **espaça automaticamente qualquer sobreposição (`overlap`) com 0.25s de folga** na mixagem — rode **apenas 1 vez** e siga direto para os stills e para o `film.mjs` (não fique ajustando timestamps em loop).

### 5. Conferir Stills Antes de Renderizar
```bash
node tools/stills.mjs story:<id> paper <id> 2 8 16 24
```
Inspecione `shots/<id>-*.jpg` com `view_image` (enquadramento, texto das legendas em português, proporção dos personagens). Ajuste o roteiro se algo estiver cortado ou desalinhado.

### 6. Renderizar o Vídeo Final com Áudio
```bash
node tools/film.mjs story:<id> paper
```
*(Para vertical 9:16, adicione `--ratio 9:16`. Para outros estilos, troque `paper` por `watercolor`, `gouache`, `crayon` ou `pencil`.)*

O `tools/film.mjs` detecta automaticamente `out/<id>-voice.wav` e mixa o áudio normalizado no MP4 final (`out/<id>-<estilo>.mp4`).

### 7. Entregar no Projeto Ativo
Copie o vídeo final para o diretório do projeto ativo do TeneT Studio:
```bash
cp out/<id>-<estilo>.mp4 <ACTIVE_PROJECT_DIR>/<id>.mp4
```
Informe ao usuário o nome do arquivo salvo no projeto, duração, vozes usadas e quais frames foram verificados.
