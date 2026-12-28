# GIFs, emojis e loops

1. Registre dimensões, duração, limite exato em bytes, número de repetições e fundo. Sem limite
   explícito, comece por um lado maior de até 480 px e 12 a 20 fps. Para emoji, experimente
   128 × 128 com um único gesto legível. Verifique os limites do canal informado.
2. Escolha um ciclo inteiro. Para N quadros gerados use fases `i / N` para `0 ≤ i < N`.
   Compare a passagem do último para o primeiro com passos vizinhos. Se a ação só fizer sentido
   em um sentido, use um corte motivado em vez de fazê-la voltar ao contrário.
3. Use uma paleta comum e ajuste a difusão conforme o material. Para pixel art, use
   `flags=neighbor`, escala inteira e `dither=none`. GIF só oferece transparência binária.
   Se um halo prejudicar a leitura, escolha o fundo de destino ou proponha também WebP com alfa.
4. Exemplo para um vídeo horizontal de um ciclo em fundo opaco. O filtro mantém a proporção,
   não amplia o original e produz repetição infinita.

```sh
ffmpeg -n -v error -i filme.mp4 -an -filter_complex \
  "[0:v]fps=15,scale='min(480,iw)':-1:flags=lanczos,split[x][y];[x]palettegen=max_colors=192:reserve_transparent=0[p];[y][p]paletteuse=dither=bayer:bayer_scale=4" \
  -loop 0 ciclo.gif
```

5. Decodifique e meça a saída. Se ultrapassar o teto, reduza primeiro as áreas que mudam sem
   necessidade. Experimente menos cores e quadros por segundo, depois ajuste dimensões quando
   livres. Compare as versões no tamanho real. GIF registra tempo em centésimos de segundo,
   por isso a duração deve ser medida após a codificação.

Na raiz do pixelfx, confira o ciclo e, por exemplo, um teto de 2 MB com
`node skills/estudio-visual/scripts/conferir.mjs ciclo.gif --loop --max-bytes 2000000`.
Veja ao menos duas voltas ou uma sequência que inclua a emenda. Reporte tamanho, dimensões,
duração, quadros, modo de repetição e eventuais perdas.
