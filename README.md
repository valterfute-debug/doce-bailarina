# Doce Bailarina

Vitrine digital de uma confeitaria de São José dos Campos, SP. O cliente escolhe uma sobremesa individual ou planeja uma festa, revisa a lista e abre o WhatsApp com a mensagem pronta para enviar.

[**Visitar o site**](https://valterfute-debug.github.io/doce-bailarina/) · [Guia de manutenção](docs/manutencao.md) · [Testes e publicação](docs/publicacao.md)

<p align="center">
  <img src="assets/images/bombom-no-pote.webp" width="26%" alt="Bombom no pote">
  <img src="assets/images/bombom-cravejado.webp" width="26%" alt="Bombom cravejado">
  <img src="assets/images/mesa-de-casamento.webp" width="26%" alt="Mesa de casamento">
</p>

## Como funciona

- **Vitrine** com filtros, fotos dos produtos e links para as publicações da marca.
- **Carrinho** com quantidades editáveis e persistência local no navegador.
- **Orçamento** com data, convidados, bairro e preferências de retirada ou entrega.
- **Interface responsiva** com carrossel por toque e efeitos que respeitam a preferência por movimento reduzido.

Preços, disponibilidade e pagamento são combinados com a confeiteira. O site não registra pedidos em um servidor.

## Executar localmente

O site usa HTML, CSS e JavaScript sem etapa de compilação. Com Git e Python instalados, execute os comandos abaixo.

```sh
git clone https://github.com/valterfute-debug/doce-bailarina.git
cd doce-bailarina
python -m http.server 8000 --bind 127.0.0.1
```

Abra [localhost:8000](http://127.0.0.1:8000/). Também é possível abrir o arquivo HTML diretamente com as pastas do projeto ao lado.

## Estrutura

| Arquivo ou pasta | Responsabilidade |
| --- | --- |
| [index.html](index.html) | Conteúdo, navegação, formulário e perguntas frequentes |
| [css](css/) | Layout, tipografia, animações e adaptação a telas menores |
| [js/catalogo.js](js/catalogo.js) | Produtos e publicações do Instagram |
| [js/app.js](js/app.js) | Carrossel, filtros, carrinho e mensagem de orçamento |
| [js/efeitos.js](js/efeitos.js) | Granulados, movimento e interação com o cursor |
| [assets/images](assets/images/) | Fotos e ícone da marca |
| [assets/fonts](assets/fonts/) | Fontes locais e licenças SIL Open Font License |
| [tests](tests/) | Testes de navegação no Chromium com Playwright |

## Créditos

Identidade e fotos da [Doce Bailarina](https://www.instagram.com/_docebailarina_/). Consulte a marca antes de reutilizar esses materiais em outro projeto. As famílias DM Sans, DM Serif Display e Pacifico têm licenças próprias incluídas junto aos arquivos.
