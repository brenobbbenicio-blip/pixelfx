# Pixel art, efeitos e sprites

Use o checkout pixelfx. Consulte `skills/pixelfx/SKILL.md` e, para criar efeitos,
`docs/AUTHORING.md`. Se a biblioteca estiver ausente, procure um checkout fornecido pelo usuário
ou informe à direção que é preciso disponibilizar o [código do pixelfx](https://github.com/patch-gg/pixelfx).

## Reutilize e confira

Na raiz, escolha um diretório de saída livre. O exemplo usa um portal de 2,4 s e um ciclo de GIF.

```sh
node tools/list.mjs portal
node tools/render.mjs arcane/portal --seed 7 --sheet --gif --loops 1 --out records/estudio/portal-v01
node tools/check.mjs arcane/portal
```

Inspecione `records/estudio/portal-v01/arcane/portal/contact.png`. Veja a animação e leia
`portal.json` ao lado de `portal.png`. Confirme que cada retângulo cabe no atlas,
que a contagem e o pivô em `meta.pixelfx` estão corretos e que o alfa se comporta sobre o fundo do jogo.
Use escala inteira e filtro de vizinho mais próximo. FFmpeg é necessário para prévias animadas.
Confira se `anim.gif` ou `anim.mp4` foi realmente gerado.

## Criação

- Consulte efeitos próximos antes de adicionar arquivos. Ajuste primeiro `--opts` com a rampa de cor,
  do tom de sombra ao de luz. Separe silhueta, brilho aditivo e partículas. Avalie em resolução nativa.
- Para um efeito novo, crie um ID livre com `node tools/new.mjs categoria/nome`.
  Use `--loop` para ciclos. Respeite o contrato de tempo e o gerador semeado da biblioteca.
  Em golpes, confira antecipação, contato e recuperação com `node tools/act.mjs categoria/nome`.
- Revise a folha, corrija o defeito mais visível e renderize novamente. Rode o verificador no ID alterado.
  Na entrega, identifique se o atlas inclui personagem, a posição do pivô e a taxa de reprodução.
  Informe as exigências de crédito e mantenha os avisos de licença junto do código distribuído.
