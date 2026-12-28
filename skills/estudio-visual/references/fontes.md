# Pesquisa no GitHub

O Estúdio Visual usa instruções originais em português. Os links abaixo apontam para revisões
consultadas na elaboração dos guias. Não há instalação automática de skills externas nem cópia
de seus prompts, fontes ou modelos. As licenças indicadas dizem respeito aos itens consultados.

## Direção e imagem

- [OpenAI · Creative Production](https://github.com/openai/plugins/blob/e9ae26d8afef9899c8e7cf6b3d50b1755d337cf3/plugins/creative-production/README.md)
  ajudou a definir como separar briefing, materiais de entrada, produção e revisão de variações.
  O [manifesto](https://github.com/openai/plugins/blob/e9ae26d8afef9899c8e7cf6b3d50b1755d337cf3/plugins/creative-production/.codex-plugin/plugin.json)
  indica licença proprietária. Usamos a descrição pública do processo. O plugin não é uma dependência.
- [Anthropic · canvas-design](https://github.com/anthropics/skills/blob/719bc4d770751e89b8937629f83a2f87bcdef070/skills/canvas-design/SKILL.md)
  inspirou a definição de uma intenção visual antes de compor o cartaz.
  [Licença da skill, Apache 2.0](https://github.com/anthropics/skills/blob/719bc4d770751e89b8937629f83a2f87bcdef070/skills/canvas-design/LICENSE.txt).

## Vetores e animação

- [Anthropic · algorithmic-art](https://github.com/anthropics/skills/blob/719bc4d770751e89b8937629f83a2f87bcdef070/skills/algorithmic-art/SKILL.md)
  orientou a escolha de parâmetros editáveis e de uma semente para reproduzir arte generativa.
  [Licença da skill, Apache 2.0](https://github.com/anthropics/skills/blob/719bc4d770751e89b8937629f83a2f87bcdef070/skills/algorithmic-art/LICENSE.txt).
- [Anthropic · slack-gif-creator](https://github.com/anthropics/skills/blob/719bc4d770751e89b8937629f83a2f87bcdef070/skills/slack-gif-creator/SKILL.md)
  contribuiu com critérios de escala, paleta e leitura de movimentos curtos. Os limites do canal
  são tratados como parâmetros de cada pedido.
  [Licença da skill, Apache 2.0](https://github.com/anthropics/skills/blob/719bc4d770751e89b8937629f83a2f87bcdef070/skills/slack-gif-creator/LICENSE.txt).
- [Remotion · marcação](https://github.com/remotion-dev/skills/blob/f5a5c35113cc558a1cadb5c2c1201adbdba368e3/skills/remotion-best-practices/remotion-markup/REFERENCE.md)
  e [renderização](https://github.com/remotion-dev/skills/blob/f5a5c35113cc558a1cadb5c2c1201adbdba368e3/skills/remotion-render/SKILL.md)
  fundamentam o uso de quadros para sincronizar o movimento e gerar prévias. O repositório de skills
  é [gerado a partir do monorepo](https://github.com/remotion-dev/skills/blob/f5a5c35113cc558a1cadb5c2c1201adbdba368e3/README.md).
  Não identificamos licença autônoma na raiz consultada. Antes de adotar o motor, consulte a
  [licença do Remotion](https://github.com/remotion-dev/remotion/blob/main/LICENSE.md).
  A demonstração incluída usa FFmpeg e dispensa Remotion.

## 3D, pixel art e revisão

- [CloudAI-X · fundamentos](https://github.com/CloudAI-X/threejs-skills/blob/9dd1234d3a3bbc23be6d0d46bce63c2962b940c6/skills/threejs-fundamentals/SKILL.md),
  [luz](https://github.com/CloudAI-X/threejs-skills/blob/9dd1234d3a3bbc23be6d0d46bce63c2962b940c6/skills/threejs-lighting/SKILL.md)
  e [desempenho](https://github.com/CloudAI-X/threejs-skills/blob/9dd1234d3a3bbc23be6d0d46bce63c2962b940c6/skills/threejs-performance/SKILL.md)
  orientaram as verificações de versão, câmera, gerenciamento de recursos e custo de renderização.
  [Licença MIT](https://github.com/CloudAI-X/threejs-skills/blob/9dd1234d3a3bbc23be6d0d46bce63c2962b940c6/LICENSE).
  A demonstração usa [Three.js](https://github.com/mrdoob/three.js) r188 e inclui a licença da biblioteca no HTML.
- [pixelfx · checkout do projeto](https://github.com/brenobbbenicio-blip/pixelfx/blob/5294518ce7c72e48b6100a744596e0acf57f2826/skills/pixelfx/SKILL.md)
  fornece o catálogo executável, verificador e exportação de sprites. Veja a [licença MIT](../../../LICENSE)
  e os [avisos locais](../../../NOTICE.md). A fonte Patch Pixel da galeria tem termos próprios.
- [Impeccable · crítica](https://github.com/pbakaus/impeccable/blob/5b8a57f563a217cdae9328ffe7adaae972be7b5c/skill/reference/critique.md)
  inspirou a separação das observações visuais e das medições antes da decisão de entrega.
  [Licença Apache 2.0](https://github.com/pbakaus/impeccable/blob/5b8a57f563a217cdae9328ffe7adaae972be7b5c/LICENSE).

## Formatos dos agentes

O projeto segue a documentação de [subagentes do Codex](https://developers.openai.com/codex/subagents),
[skills do Codex](https://developers.openai.com/codex/skills) e
[subagentes do Claude Code](https://code.claude.com/docs/en/sub-agents).
