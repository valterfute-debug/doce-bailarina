# Testes e publicação

[Início](../README.md) · [Manutenção](manutencao.md)

## Validar uma alteração

Na raiz do projeto, com Python 3.10 ou superior, instale as dependências de teste em um ambiente virtual e execute o teste.

```sh
python -m venv .venv
source .venv/bin/activate
python -m pip install -r tests/requirements.txt
python -m playwright install chromium
python tests/test_site.py
```

No PowerShell, substitua a linha de ativação por `.\.venv\Scripts\Activate.ps1`. Para usar um Chromium já instalado, defina a variável de ambiente `CHROME_BIN` com o caminho do executável.

O teste abre o site em 320, 390, 768, 1024 e 1440 pixels. Verifica carrossel, filtros, imagens, carrinho após recarga, mensagem de pedido individual e orçamento de festa. A abertura do WhatsApp é interceptada, sem envio de mensagens. Use `SITE_URL` para testar uma URL publicada.

Faça também uma revisão manual de teclado, gestos no celular, legibilidade e destino dos links de contato.

## Publicar no GitHub Pages

A versão de desenvolvimento está em `main`. O GitHub Pages publica a raiz de `gh-pages`. As duas branches apontam para a mesma versão após a publicação. Uma alteração apenas em `main` não atualiza o site.

Depois de revisar, testar e integrar as alterações em `main`, execute os comandos abaixo em uma cópia com acesso de escrita.

```sh
git fetch origin
git diff --stat origin/gh-pages origin/main
git push origin refs/remotes/origin/main:refs/heads/gh-pages
```

Se o Git recusar o avanço, confira a divergência entre as branches antes de continuar. Evite sobrescrever o histórico.

Acompanhe o fluxo **pages build and deployment** em [Actions](https://github.com/valterfute-debug/doce-bailarina/actions). Depois da conclusão, abra o [site público](https://valterfute-debug.github.io/doce-bailarina/) e confira a alteração. Mantenha caminhos relativos para que os recursos carreguem no subdiretório do projeto.

## Reverter uma publicação

Crie um commit de reversão em `main` com `git revert` seguido do identificador do commit problemático. Revise o resultado, teste, envie para `main` e repita a publicação. Isso preserva o histórico.
