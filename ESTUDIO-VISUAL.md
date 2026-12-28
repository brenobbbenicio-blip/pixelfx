# Estúdio Visual

O diretor de arte recebe o pedido na conversa principal e coordena sete subagentes no pixelfx.
Você pode pedir uma peça específica ou vários formatos com a mesma identidade.

## Primeiro pedido

Abra a pasta `pixelfx` no Codex. Se recebeu o ZIP, extraia a pasta inteira, incluindo as pastas
ocultas `.agents`, `.codex` e `.claude-plugin`. Inicie uma conversa no projeto com um pedido como este.

> $pixelfx:estudio-visual Crie uma escultura de fitas azuis em Three.js sobre fundo claro.
> Entregue o HTML interativo, uma capa PNG e um GIF em loop com quatro segundos e até 3 MB.
> Confira se o objeto inteiro aparece no celular.

No Codex local, selecione **Estúdio Visual** pelo menu de skills ou digite o comando acima.
O nome pode aparecer como `$estudio-visual` em clientes sem o prefixo do plugin.
Os perfis do projeto ficam em [`.codex/agents/`](.codex/agents/). Use um cliente que ofereça agentes
personalizados e carregue as configurações do projeto. Em clientes sem delegação, a direção pode
seguir os mesmos guias em sequência.

No Claude Code, a partir da pasta do projeto, rode `claude --plugin-dir .` e use
`/pixelfx:estudio-visual` seguido do pedido. Os perfis ficam em [`agents/`](agents/).
Esses dois caminhos usam a mesma [direção de arte](skills/estudio-visual/SKILL.md).

## Escolha do especialista

| Subagente | Exemplo de tarefa | Resultado esperado |
|---|---|---|
| [arte-imagem](skills/estudio-visual/references/imagem.md) | Preparar uma capa 4:5 a partir da foto anexada, preservando o rótulo | PNG final e camadas de texto quando aplicável |
| [arte-vetor](skills/estudio-visual/references/vetor.md) | Criar três ícones de navegação legíveis a 24 px | SVG editável e prévia |
| [arte-three](skills/estudio-visual/references/three.md) | Modelar uma peça em metal escovado que gire por arraste | Cena, código e quadros para exportação |
| [arte-pixel](skills/estudio-visual/references/pixel.md) | Exportar o portal da biblioteca para Godot | Atlas PNG transparente, JSON e pivô |
| [arte-video](skills/estudio-visual/references/video.md) | Montar uma vinheta de 6 s com um título exato | MP4 e fonte da montagem |
| [arte-gif](skills/estudio-visual/references/gif.md) | Transformar a vinheta em um ciclo curto de até 2 MB | GIF otimizado e medidas |
| [arte-revisao](skills/estudio-visual/references/revisao.md) | Verificar texto, cortes, som, dimensões e emendas | Relato com local e correção de cada falha |

Para acionar só um perfil no Codex, peça por exemplo “Use o subagente arte-gif para reduzir o GIF
anexado a 1 MB preservando o ciclo”. Em uma composição com várias peças, informe o que precisa
permanecer idêntico. A direção distribui as etapas e reúne os arquivos.

## O que precisa estar disponível

- Os perfis usam os modelos e as ferramentas que o cliente já oferece. A criação e edição de imagens
  com IA dependem de um gerador ou editor disponível na sessão. O pacote não adiciona contas, créditos
  ou chaves de API.
- O pixelfx usa Node 18 ou superior. O verificador e as exportações animadas usam FFmpeg e ffprobe,
  com suporte a H.264 via libx264 para o MP4. Remotion é opcional em projetos que já o utilizam.
- A demonstração 3D usa Node 20 ou superior e dependências isoladas na pasta do exemplo.
  Para capturar a cena, tenha Chrome ou Chromium com WebGL 2. Se não for detectado, defina
  `CHROMIUM_PATH` com o caminho do executável.

## Reproduza a demonstração Órbita

Abra `orbita.html` na pasta `demonstracao` do ZIP em um navegador com WebGL 2. Arraste para girar. Com foco
na cena, use as setas e a barra de espaço. Sem WebGL, a versão renderizada mostra o quadro de capa.
O HTML pronto inclui tudo que usa e funciona offline.

Para alterar o material, a forma ou a luz, edite uma cópia de
[`cena.js`](skills/estudio-visual/examples/three/cena.js). Para renderizar de novo, parta da raiz do projeto.

```sh
cd skills/estudio-visual/examples/three
npm ci --ignore-scripts
npm run render
```

O comando informa a pasta criada em `records/` dentro do exemplo. Ele produz HTML, PNG de 960 × 720,
MP4 mudo de 4 s a 30 fps, GIF de 480 × 360 a 15 fps e 120 quadros PNG. A captura usa um relógio
controlado e a mesma câmera nas três mídias. `npm run build` gera somente o HTML, sem a capa de
reserva. Para inspecionar uma única imagem, use `npm run render -- --previa`.

## Testes rápidos

Estes comandos partem da raiz do projeto. O último mede o arquivo exportado e retorna falha se alguma
condição especificada não for atendida. Escolha outra pasta se já houver uma saída com o mesmo nome.

```sh
node --test tools/estudio.test.mjs
node tools/render.mjs arcane/portal --seed 7 --sheet --gif --loops 1 --out records/estudio/portal-v01
node skills/estudio-visual/scripts/conferir.mjs records/estudio/portal-v01/arcane/portal/anim.gif --loop --frames 72 --duracao 2.4
```

Para ver outras condições, use `node skills/estudio-visual/scripts/conferir.mjs --help`.
A [pesquisa no GitHub](skills/estudio-visual/references/fontes.md) relaciona os repositórios,
os arquivos consultados e as licenças relevantes.
