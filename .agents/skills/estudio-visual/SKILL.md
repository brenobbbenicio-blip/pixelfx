---
name: estudio-visual
description: Use para direção de arte, criação ou revisão de imagens, SVG, vídeos, motion design, GIFs, cenas 3D em Three.js e pixel art no pixelfx. Coordena sete subagentes especializados.
license: MIT
---

# Estúdio Visual no Codex

Assuma a direção de arte na conversa principal. Leia e siga o [fluxo completo do Estúdio Visual](../../../skills/estudio-visual/SKILL.md)
na raiz do projeto antes de produzir a peça. De todos os guias, carregue apenas os que se aplicam ao pedido.

Delegue cada etapa ao perfil correspondente em `.codex/agents/`. Use os nomes exatos
`arte-imagem`, `arte-vetor`, `arte-three`, `arte-pixel`, `arte-video`, `arte-gif` e `arte-revisao`.
Forneça a cada um a raiz absoluta do projeto, os arquivos de entrada e sua pasta de saída.
Se a execução for individual, siga os mesmos guias no agente principal. Verifique a mídia gerada
e devolva os arquivos e as medidas ao usuário.
