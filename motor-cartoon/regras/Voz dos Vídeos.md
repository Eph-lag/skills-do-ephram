**🎙️ VOZ NOVA (2026-11-23):** o usuário achou o "Narrador Cartoons" robotizado (ele foi clonado de uma voz de computador, o edge-tts). A voz padrão agora é o perfil **"Narrador Mark (expressivo)"** (VoiceStudio, id 1c288915), clonado de uma amostra de 20 s do ElevenLabs "Mark — Emotional & Expressive" com trechos calmos, tensos e empolgados (`Videos 3D/ia/vozes/ref_mark.mp3`). Pronúncia no teste: 0,99 (antiga 0,94). O `cartoon_audio.py` já usa esse perfil (PERFIL). Para comparar vozes: `python tools/testar_vozes.py <perfil> <perfil>`; amostras em `Vídeos de IA/Testes de voz/`. Se o usuário preferir a antiga, voltar PERFIL para "Narrador Cartoons".

---
tipo: processo
atualizado: 2026-11-22
---

# Voz dos vídeos (VoiceStudio — padrão desde 2026-11-22)

**Pedido do usuário (2026-11-22):** usar o **VoiceStudio** instalado (`C:\Program Files\VoiceStudio`), que tem API REST local em `http://localhost:3900` (sem internet, sem custo por uso). Substituiu o ElevenLabs como padrão. ElevenLabs fica como fallback (cota grátis: 10.000 caracteres/mês).

## ✅ Jeito atual (2026-11-22): tudo dentro do `cartoon_audio.py`
- Motor do VoiceStudio: **OmniVoice** (GPU). Os nomes "alloy, echo…" são só apelidos da mesma voz padrão; **não usar**.
- Voz do narrador = perfil **"Narrador Cartoons"** (id `4d309924`), clonado de uma referência PT-BR de 14 s (edge-tts Antonio) para garantir **sotaque brasileiro**. Mesma voz em todos os vídeos.
- No `roteiro.json`: `"voz": "voicestudio"` (padrão). O `cartoon_audio.py` gera cada cena em `/v1/audio/speech` com `language: "pt"` e velocidade pelo **clima** da cena (suspense 1.04 … alegria 1.16; nunca lenta). Guarda um `.chave` por cena e só refaz se o texto mudar. VoiceStudio fechado → cai no edge-tts sozinho.
- **Conferir pronúncia (obrigatório):** `python tools/conferir_voz.py --roteiro <nome>` (Whisper small no CPU, instalado em 2026-11-22). Nota < 0,9 → `python tools/refazer_voz.py <nome> 8,10` (tenta sementes e fica com a melhor) → rodar o `cartoon_audio.py` de novo. Ex.: "e se partiu" saiu "esse tio" e "Malta" saiu "mal" até trocar a semente.
- Efeitos sonoros por IA do VoiceStudio (MOSS-SoundEffect) **não estão instalados** (download de 11 GB). Hoje os efeitos são sintetizados no ffmpeg.

## Como gerar a narração de um vídeo (jeito antigo, script separado)
1. Abrir o app **VoiceStudio** (precisa estar rodando).
2. Ver vozes disponíveis: `node tools/voz_voicestudio.mjs --vozes`
3. `node tools/voz_voicestudio.mjs <nome> [--voz <voice_id>]`
   → gera `Videos 3D/public/<nome>/voz/cNN.mp3` para cada cena com narração
   → seta `"voz_externa": true` no `roteiro.json` automaticamente
4. `python tools/cartoon_audio.py <nome>` → usa os mp3 existentes, mistura trilha, gera `timeline.json`.

## Se VoiceStudio estiver offline (fallback ElevenLabs)
1. `account_get_usage`: conferir créditos (**grátis: 10.000 chars/mês**, ~2.000 por vídeo ≈ 5 vídeos).
2. Para cada cena: `creative_generate_speech` com `voice_id: AER0pA6w0SVtfnFMyfXG` (Mark), `model_id: eleven_v4`, `generations_count: 1`, mesmo `flow_id`.
3. **Limite: ~12 gerações/min.** Lotes de ≤10, esperar 1 min se der erro de limite.
4. `creative_get_flow_run_status` → `media[].url`. Baixar para `Videos 3D/public/<nome>/voz/cNN.mp3`.
5. `"voz_externa": true` no roteiro → `python tools/cartoon_audio.py <nome>`.

## Se não tiver créditos (fallback edge-tts)
- Tirar `"voz_externa"` do roteiro.json (ou não adicionar). O `cartoon_audio.py` usa `pt-BR-AntonioNeural`.
- Voz de reserva mais natural: `pt-BR-ThalitaMultilingualNeural` (feminina).

## Observações
- A voz anterior (edge-tts) do Moisés ficou salva em `public/cartoon_moises_mar/voz_edge_v1/`.
- VoiceStudio MCP configurado em `~/.mcp.json` → Claude pode usar ferramentas MCP do VoiceStudio.
