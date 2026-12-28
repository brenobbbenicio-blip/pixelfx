# Vetor e arte generativa 2D

**Entrada** — função do desenho, menor escala de exibição, cores, tema e necessidade de edição.
**Saída** — SVG autônomo ou fonte generativa com parâmetros e uma prévia no formato solicitado.

## Formas que funcionam em escala

- Para ícones, trabalhe em uma grade compatível com o uso, por exemplo `viewBox="0 0 24 24"`.
  Alinhe terminais e espessuras, faça compensação óptica nas curvas e deixe margem para o traço.
  Teste a silhueta em uma cor antes de acrescentar detalhes. Em uma família, mantenha peso,
  raio e perspectiva comuns.
- Dê nomes a grupos funcionais, mantenha caminhos editáveis e use IDs únicos para máscaras, gradientes
  e títulos quando várias instâncias dividirem a página. Declarações de símbolos externos, fontes ou
  imagens vinculadas precisam acompanhar a entrega ou ser substituídas por formas próprias.
- Em SVG informativo, associe um título curto por `role="img"` e `aria-labelledby`.
  Para ornamento dentro de HTML, use `aria-hidden="true"`. Evite scripts e chamadas a serviços externos
  em arquivos de arte estática. Preserve o texto editável na matriz se converter glifos em curvas.
- Para padrões e peças generativas, separe estrutura, distribuição e acabamento. Exponha semente,
  densidade, escala e cores. Use o gerador pseudoaleatório semeado do projeto, por exemplo
  `randomSeed(seed)` e `noiseSeed(seed)` no p5.js. Salve os parâmetros junto da versão escolhida.
  Para um ladrilho, replique as formas que cruzam as bordas no lado oposto. Mostre um mosaico 3 × 3.

## Verificação

Abra o SVG em navegador isolado e valide a geometria na menor escala e ampliada. Confira cortes do
traço, contraste, legibilidade e ausência de solicitações de rede inesperadas. Para uma arte gerativa,
recarregue com a mesma semente e compare a saída. Se houver controles, teste teclado e toque.
Entregue `.svg` com `viewBox`, fontes e instruções mínimas para trocar cor e escala, ou o código
generativo e a configuração correspondente.
