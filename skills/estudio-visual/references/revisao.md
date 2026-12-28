# Revisão de arte e controle técnico

Trabalhe em leitura. Receba as entregas, o briefing e as referências originais. Compare todos com
a mesma versão. Se houver vários formatos, verifique se cada um preserva a intenção no seu contexto.

## Primeiro, olhe

Veja a peça no tamanho de publicação e em miniatura. Registre o primeiro foco percebido.
Leia títulos, números, nomes e chamadas contra o texto fornecido. Amplie as bordas para conferir
recorte, alfa, ruído e detalhes. Em movimento, assista à transição mais rápida e à mais lenta.
Localize qualquer falha por arquivo e por quadro, tempo ou região.

## Depois, meça

| Arquivo | Evidências |
|---|---|
| PNG, WebP ou JPEG | Dimensões, perfil quando exigido, recorte, canal alfa e peso |
| SVG | Estrutura válida, títulos, margens, ausência de dependências inesperadas, menor escala |
| MP4 ou WebM | Quantidade de quadros, duração, decodificação, faixas de áudio e sincronia |
| GIF | Repetição, transição final, mudanças de paleta, duração e limite de bytes |
| Cena 3D | Renderização real, console, enquadramento em duas telas, controles e movimento reduzido |
| Sprite sheet | Retângulos dentro do atlas, fundo, pivô, taxa, metadados e ordem dos quadros |

Use `node skills/estudio-visual/scripts/conferir.mjs arquivo` na raiz do projeto para medir
as mídias rasterizadas com FFmpeg e ffprobe. O comando `--help` mostra as condições que podem ser
exigidas. Compare especificações explícitas com os valores medidos. A mera existência de uma faixa
não prova sincronia. Um indicador de loop infinito não prova a continuidade visual.

## Relatório

Comece pela conclusão **aprovado**, **ajustar** ou **verificação incompleta**. Separe falhas contra
o pedido de melhorias opcionais. Para cada falha indique localização, evidência, impacto e correção
mínima. Por exemplo, “Em filme.mp4, de 2,1 a 2,3 s, a última letra do título sai pela direita no
recorte 9:16. Desloque o bloco 24 px à esquerda e confira o mesmo trecho.” Declare os itens que
não conseguiu abrir, reproduzir ou medir. Devolva o relatório à direção para a nova verificação.
