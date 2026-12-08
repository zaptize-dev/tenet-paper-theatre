---
name: tenet-paper-theatre
description: Teatro de Papel TeneT (Paper Theatre PT-BR): motor 2D de animação em recorte de papel com 414 SVGs reutilizáveis, direção por roteiro em JavaScript, narração nativa em português via gen-tts (Gradium Phonon) e renderização frame-a-frame em MP4. Use para criar curtas animados em estilo recorte de papel, aquarela, guache ou giz, ou renderizar histórias narradas em PT-BR.
---

# Teatro de Papel TeneT (`tenet-paper-theatre`)

Um curta animado = um roteiro em dados (`<id>.mjs`) salvo **na pasta do seu projeto ativo**. Personagens articulados, cenários em camadas, elementos e estilos de pintura já estão prontos no catálogo da skill (414 SVGs). O diretor interpreta o roteiro, **`tools/voice.mjs` sintetiza a narração em português via `~/.local/bin/gen-tts` (Gradium Phonon)** e **`tools/film.mjs` renderiza frame a frame em MP4 com áudio e legendas sincronizados** direto na pasta do projeto ativo.

## Regras Inquebráveis (PT-BR + Isolamento de Projeto)

1. **NUNCA escreva arquivos dentro da pasta da skill (`SKILL_REPO_DIR`)**: salve o roteiro (`<id>.mjs`), o áudio (`<id>-voice.wav`), os stills (`shots/*.jpg`) e o vídeo final (`<id>-paper.mp4`) **SEMPRE dentro da pasta do projeto ativo**, passando `--project "<ACTIVE_PROJECT_DIR>"` nos comandos `voice.mjs`, `stills.mjs` e `film.mjs`. Assim você pode usar `write_file`, `edit_file` e `view_image` normalmente no projeto!
2. **Idioma do usuário sempre**: Escreva **TÍTULO, LEGENDAS (`caption`) e FALAS (`say`) SEMPRE no idioma do usuário** (Português do Brasil por padrão). **NUNCA** copie textos ou títulos em chinês dos exemplos antigos.
3. **Narração obrigatória via `gen-tts`**: Sempre rode `node tools/voice.mjs <id> --project "<ACTIVE_PROJECT_DIR>"` ANTES de rodar `film.mjs`. Nunca entregue um vídeo mudo.
4. **Inspeção visual obrigatória**: Antes de renderizar o filme completo, tire stills com `node tools/stills.mjs` e inspecione `shots/*.jpg` com `view_image`.

---

## Antes de Começar

Verifique se o servidor de renderização (`5184`) do motor está rodando:
```bash
curl -s -o /dev/null -w "%{http_code}" http://127.0.0.1:5184/api/files
```
Se não responder `200`, inicie-o a partir de `SKILL_REPO_DIR` em background desacoplado:
```bash
cd "<SKILL_REPO_DIR>" && nohup setsid npx vite --config vite.film.config.mjs --host 127.0.0.1 --port 5184 >/tmp/paper-film-5184.log 2>&1 </dev/null &
```
Rode **apenas um comando de renderização por vez**. Valide primeiro no estilo `paper` (mais rápido); se o usuário pediu outro estilo (`watercolor`, `gouache`, `crayon`, `pencil`), renderize o final nesse estilo.

---

## Fluxo Completo (100% na Pasta do Projeto Ativo)

Se o usuário não especificar duração, estilo ou proporção, use o padrão: **45–60 segundos, estilo `paper`, 16:9 (`1280x720`)**. Para vertical/Reels, passe `--ratio 9:16`.

### 1. Consultar Personagens e Cenários Prontos (somente leitura)
```bash
ls "<SKILL_REPO_DIR>/tools/paper/cast" && ls "<SKILL_REPO_DIR>/tools/paper/sets"
```
Consulte o formato de roteiro lendo `<SKILL_REPO_DIR>/src/play/director.js` (topo) e qualquer arquivo de exemplo em `<SKILL_REPO_DIR>/universe/films/`.

### 2. Escrever o Roteiro `<id>.mjs` no Projeto Ativo (`write_file`)
Crie `<id>.mjs` **diretamente na raiz do projeto ativo** usando `write_file`:

- **Vozes PT-BR nativas (`film.voices`) — GÊNERO E IDADE OBRIGATORIAMENTE ALINHADOS**: configure `lang: 'pt'` e mapeie **TODOS** os personagens que têm falas (`say`) em `film.voices` usando a exata chave `who` do `cast`, respeitando gênero, faixa etária e personalidade (NUNCA atribua voz masculina a personagem feminina ou vice-versa):
  - **Feminina jovem**: `'Manuela-Lu'` (doce/jovem), `'Rafaela'` (animada), `'Isadora'` (leve).
  - **Feminina adulta / madura / grave**: `'Débora'` (grave/firme — ideal para antagonistas ou figuras fortes), `'Clarice'` (calma/elegante — ideal para narradora ou mentora), `'Flávia'` (articulada).
  - **Masculina jovem**: `'Kauã'` (vibrante/firme), `'Davi'` (alegre), `'Igor'` (ágil), `'Vitor'` (focado).
  - **Masculina adulta / madura / grave**: `'Otávio'` (grave/envolvente — ideal para narrador épico ou mentor), `'Marcelo'` (profundo/sério).
  - **Clima musical por cena (`scene.mood`)**: escolha o clima base em `film.music` (`'fairy'`, `'adventure'`, `'ocean'`, `'gentle'`, `'tense'`, `'sad'`, `'none'` ou caminho de `.mp3`/`.wav`) e sobrescreva `mood` em cenas específicas conforme a emoção do momento.
  - Exemplo neutro de estrutura:
    ```js
    export const film = {
      id: 'meu-curta',
      lang: 'pt',
      music: 'fairy',
      voices: {
        narrator: 'Otávio',
        protagonista: 'Manuela-Lu',
        aliado: 'Kauã',
        antagonista: 'Débora',
      },
      scenes: [
        { place: '<cenario_1>', mood: 'fairy', duration: 15, ... },
        { place: '<cenario_2>', mood: 'tense', duration: 15, ... },
      ],
    };
    ```
- **Legendas e narração curtas**: máximo **12–16 palavras por frase** (`caption` para narrador, `say` + `who` para falas de personagens), de 2 a 4 falas por cena, deixando ~3–5s entre falas.
- **Câmera (`camera: [[t, alvo, zoom], ...]`)**: 4 a 6 keyframes por cena — comece mostrando o cenário (`0.65–0.85`), aproxime (`1.0–1.25`) nas falas e expressões importantes. Use `'@nome'` para acompanhar o personagem.
  - **Regra de enquadramento em diálogos**: SEMPRE enquadre **quem está falando** (use `'@quemFala'` ou plano médio `zoom 0.72–0.90` centralizado entre os dois personagens). **NUNCA** deixe um personagem que está falando cortado na borda da tela — verifique nos stills!
  - **Regra obrigatória para vertical (`9:16`)**: a largura visível é estreita — posicione personagens que conversam **próximos entre si (`280–420` px de distância horizontal)** e aponte a câmera diretamente para `'@quemFala'` ou para o ponto médio exato entre eles (NUNCA aponte para cenário vazio enquanto alguém fala).
  - **Regra anti-cena-vazia e anti-monotonia**: TODO personagem citado na narração ou em diálogo **PRECISA** estar presente no `cast` da cena e visível no enquadramento! **NUNCA** repita 2 ou mais cenas estáticas no mesmo cenário sem entrada de novos personagens, deslocamento (`go`), efeitos visuais (`sparkle`/`bubbles`) e ações (`act`/`mood`) visíveis.
- **Ações (`act`)**: `wave`, `waveBack`, `cheer`, `point`, `pointBack`, `reach`, `hold`, `nod`, `shake`, `jump`, `surprise`, `sad`, `laugh`, `shiver`, `cast`, `sit`, `hug`, `clap`.
- **Expressões (`mood`)**: `mouth` (`smile`, `grin`, `o`, `frown`, `shy`), `eyes` (`open`, `shut`).
- **Efeitos**: `flash`, `shake`, `sparkle` (`steady: true`, `halo`, `size`, `at`), `bubbles`.

### 3. Gerar a Narração em Português (`gen-tts`)
```bash
cd "<SKILL_REPO_DIR>" && node tools/voice.mjs <id> --project "<ACTIVE_PROJECT_DIR>"
```
Isso gera `<ACTIVE_PROJECT_DIR>/<id>-voice.wav` e `<ACTIVE_PROJECT_DIR>/<id>.voice.json` em CPU (sem pausar a GPU).
- O script **sincroniza automaticamente áudio, legendas e durações das cenas** (com folga de `0.3s` entre falas) e mixa uma **trilha sonora suave com *ducking* automático** (`film.music`: `'fairy'`, `'ocean'`, `'adventure'`, `'gentle'` ou `'none'`) — rode **apenas 1 vez** e siga direto para os stills e para o `film.mjs`.

### 4. Conferir Stills Antes de Renderizar
```bash
cd "<SKILL_REPO_DIR>" && node tools/stills.mjs story:<id> paper <id> 2 10 20 30 --project "<ACTIVE_PROJECT_DIR>"
```
Os stills são salvos em `<ACTIVE_PROJECT_DIR>/shots/<id>-*.jpg`. Inspecione-os com `view_image({ paths: ["shots/<id>-0002.jpg", ...] })`. Se algo estiver cortado ou errado, edite `<id>.mjs` com `edit_file` no próprio projeto.

### 5. Renderizar o Vídeo Final com Áudio
```bash
cd "<SKILL_REPO_DIR>" && node tools/film.mjs story:<id> paper --project "<ACTIVE_PROJECT_DIR>"
```
*(Para vertical 9:16, adicione `--ratio 9:16`. Para outros estilos, troque `paper` por `watercolor`, `gouache`, `crayon` ou `pencil`.)*

O vídeo final com áudio normalizado é salvo diretamente em `<ACTIVE_PROJECT_DIR>/<id>-<estilo>.mp4`. Informe ao usuário o nome do arquivo no projeto, duração, vozes usadas e os frames verificados.
