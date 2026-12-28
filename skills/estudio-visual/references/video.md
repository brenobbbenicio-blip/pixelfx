# Montagem e motion design

**Entrada** — duração alvo, proporção, destino, fontes, texto e requisitos de som e legendas.
**Saída** — vídeo reproduzível, projeto ou comando de montagem, legendas quando solicitadas.

1. Confira a orientação, a base de tempo, as faixas e as dimensões das entradas com `ffprobe`.
   Separe as ações do roteiro em intervalos sem sobreposição acidental. Exemplo de 6 s a 30 fps,
   com o limite final excluído.

   | Quadros | Ação | Verificação |
   |---|---|---|
   | 0–29 | Apresentar silhueta e contexto | Primeiro quadro já comunica a ideia |
   | 30–119 | Aproximar e revelar o detalhe | O corte preserva a direção do movimento |
   | 120–179 | Sustentar a mensagem final | Texto legível até o último quadro |

2. Para cada corte, escolha uma razão perceptível, como mudança de ação ou foco. Acelere a entrada
   e reserve tempo de leitura após o movimento. Mantenha títulos fora do alcance dos controles da
   plataforma. Confira acentos, quebras e sincronismo das legendas. Preserve a voz e o som de origem
   quando fizerem parte do pedido. Em cenas gráficas sem requisito sonoro, use silêncio.
3. Num projeto Remotion existente, leia a versão e os scripts locais. Use `useVideoConfig()` para a
   taxa, `useCurrentFrame()` para o relógio de cada sequência e `interpolate` com extrapolação limitada
   para as curvas. Revise o tempo local de cada `Sequence`. Evite animações CSS dependentes do relógio
   do navegador. Renderize quadros críticos antes do filme. Verifique as condições da licença do projeto.
4. Para quadros PNG com dimensões pares, este exemplo gera MP4 silencioso H.264 a 30 fps.
   Ajuste a taxa de entrada à da fonte e use uma pasta de quadros contínuos que comece em zero.

```sh
ffmpeg -n -v error -framerate 30 -start_number 0 -i 'quadros/%04d.png' -an \
  -c:v libx264 -crf 17 -pix_fmt yuv420p -movflags +faststart filme.mp4
```

## Aprovação

Assista ao começo, aos dois lados dos cortes e ao encerramento, além de uma passagem em velocidade
normal quando possível. Decodifique o arquivo e confira resolução, duração, quadros e faixas.
Na raiz do pixelfx, para a amostra de seis segundos, execute
`node skills/estudio-visual/scripts/conferir.mjs filme.mp4 --frames 180 --duracao 6 --sem-audio`.
Conserve canal alfa em WebM compatível ou sequência PNG se solicitado.
Informe o que foi medido e o que ficou sem reprodução ou escuta.
