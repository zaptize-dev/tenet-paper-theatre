# TeneT Paper Theatre (`tenet-paper-theatre`)

Skill nativa de animação 2D em recorte de papel (Paper Theatre) para o **TeneT Studio**, baseada no motor open-source [`limin112/paperX`](https://github.com/limin112/paperX) e totalmente adaptada para **Ubuntu Linux + Português (PT-BR) + Gradium Phonon (`gen-tts`)**.

## Principais Adaptações para o TeneT
- **`SKILL.md` em Português (PT-BR)**: garante títulos, roteiros, legendas e narrações no idioma do usuário.
- **Narração nativa com `gen-tts`** (`tools/voice.mjs`): substitui o `say`/`afinfo` do macOS por `~/.local/bin/gen-tts --batch -` (Gradium Phonon 40M PT em CPU, 12 vozes brasileiras) + `ffprobe`/`ffmpeg`.
- **Chromium/Playwright Linux nativo** (`tools/browser.mjs`): auto-detecta o Chromium do Playwright (`~/.cache/ms-playwright`) ou do sistema em todos os 11 scripts de renderização (`tools/*.mjs`).
- **414 SVGs prontos** em `public/catalog/` + 14 histórias base + suporte a novos personagens/cenários via código ou `gen-image`.
- **Pack de 320 efeitos sonoros CC0 (`wyzowl/sfx-kit`)** em `sfx-kit/` (WAV 48 kHz / 24-bit em 28 categorias) com alinhamento automático pelo `sync.at` e ducking automático sob falas em `tools/sfx.mjs` e `tools/voice.mjs`.

## Instalação no TeneT Studio
No painel **Skills** da barra lateral do TeneT Studio, clique em **`+`** e cole:
```
https://github.com/zaptize-dev/tenet-paper-theatre
```
Depois, clique em `tenet-paper-theatre` (ou digite `/tenet-paper-theatre`) no chat para criar curtas animados narrados em português.
