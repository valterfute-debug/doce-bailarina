# Manutenção da vitrine

[Início](../README.md) · [Como testar e publicar](publicacao.md)

## Alterar um doce

Abra [catalogo.js](../js/catalogo.js). Cada produto da vitrine tem quatro campos em ordem.

```js
[
  "assets/images/bombom-cravejado",
  "Bombom cravejado",
  "Morango, brigadeiro de Ninho, chocolate branco e caramelo crocante.",
  "Morangos",
]
```

A aplicação acrescenta a extensão `.webp`. Para trocar apenas a foto, substitua o arquivo de mesmo nome em [images](../assets/images/). Confira o corte no celular e no computador. Para atualizar a publicação vinculada, altere o código na mesma posição da lista `posts`.

## Incluir um produto

1. Adicione a imagem WebP e acrescente o produto ao fim de `products`. A posição é o identificador usado nos carrinhos existentes. Evite reordenar a lista.
2. Complete `posts` no mesmo índice. Os índices 6 e 7 são reservados aos botões de cookie e brownie e precisam de posições vazias se a lista for estendida além deles.
3. Em [app.js](../js/app.js), atualize a ordem da vitrine em `render`, o filtro, a porção e, se necessário, a seleção de festa em `add`. Ajuste `show` se a foto entrar no carrossel.
4. Atualize as contagens e expectativas dos testes. Confira o nome do item na mensagem final.

## Contatos e atendimento

O telefone comercial aparece no rodapé de [index.html](../index.html) e no endereço `wa.me` de [app.js](../js/app.js). Altere os dois, mantendo apenas dígitos com código do país e DDD no endereço. Confira também o perfil e os links para posts.

O navegador guarda identificadores e quantidades na chave `dbCartV2` do armazenamento local. Data, bairro, número de convidados e observações compõem a mensagem ao abrir o WhatsApp. Use dados fictícios para testar.

## Estilo e scripts

A paleta fica nas variáveis CSS de [site.css](../css/site.css). As regras de fontes em [fonts.css](../css/fonts.css) usam caminhos relativos à pasta CSS. Preserve as licenças ao distribuir os arquivos.

Mantenha os scripts no fim do HTML na ordem catálogo, aplicação e efeitos. A aplicação lê os produtos e os efeitos usam as funções e preferências de movimento inicializadas pela aplicação.
