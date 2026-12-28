# Cenas e animações 3D em Three.js

**Entrada** — assunto, enquadramento, plataforma, tipo de interação, ativos glTF/GLB, proporções,
duração, orçamento de desempenho e derivados. **Saída** — código editável, cena executável, prévia
e, quando necessário, sequência de quadros com câmera, duração e taxa documentadas.

## Construção

1. Verifique a versão instalada de `three` e use os complementos da mesma versão. Em projetos
   existentes preserve o renderizador e o ciclo de vida do aplicativo. Para uma cena nova,
   comece com WebGL 2, teste a disponibilidade e forneça uma alternativa estática quando necessário.
2. Bloqueie as formas em escala coerente. Ajuste o ponto de giro, o campo de visão e os planos de
   corte. Compare a silhueta contra o fundo em retrato e paisagem. Mantenha os pontos de contato,
   a trajetória e a oclusão coerentes em três dimensões ao animar objetos.
3. Escolha uma luz principal que revele a forma e ajuste o preenchimento e os reflexos ao material.
   Em materiais PBR, use mapas de cor em sRGB e deixe dados de normal, rugosidade e metalicidade
   no espaço de dados. Confira se o ambiente aparece no metal e se as altas luzes têm detalhe.
4. Modele a animação como função do tempo. Para exportar N quadros, amostre a fase
   `i / N` a partir de zero sem duplicar o fechamento. Separe o relógio interativo da captura.
   Em simulações, use passos fixos e guarde a semente. Espere modelos e texturas antes de capturar.
5. Dimensione o renderizador pelo contêiner e atualize a projeção. Limite a densidade de pixels
   conforme o dispositivo. Suporte teclado e toque, pausa e movimento reduzido. No desmontar,
   cancele o ciclo e descarte listeners, controles, geometrias, materiais, texturas e render targets
   que pertencerem à cena.

## Modelo executável

O exemplo em [examples/three](../examples/three/) empacota a cena em um HTML local e permite exportar
sua animação. No diretório do exemplo com Node 20 ou superior, Chromium, FFmpeg e ffprobe disponíveis, use
`npm ci --ignore-scripts` e `npm run render`. Para somente o HTML use `npm run build`.
Ajuste a função geométrica, a paleta e a câmera em `cena.js`. Ao usar o modelo para outro pedido,
trabalhe numa cópia. A referência artística não precisa seguir o tema do exemplo.

## Verificação

Examine o console, a primeira renderização e pelo menos dois tamanhos de tela. Teste os controles,
a pausa e o retorno ao quadro inicial. Procure faces invertidas, falhas de profundidade e vazamentos
de memória. Consulte `renderer.info.render.calls` e `renderer.info.memory` se houver lentidão.
Use instâncias para objetos repetidos e evite alocar recursos de GPU dentro do ciclo. Em teste sem
GPU física, informe que o resultado não mede o desempenho de um aparelho real.
