# Super Bomberman 4 · Página de lançamento

Projeto de estudo de HTML, CSS e JavaScript: uma landing page de pré-venda do **Super Bomberman 4** (Super Nintendo, 1996), feita como se o jogo estivesse sendo lançado agora.

Esta é a segunda versão. A primeira, um site de fã com três páginas, foi minha primeira página web. Ela continua guardada do jeito que era na pasta [`primeira-versao/`](primeira-versao/), com link no rodapé do site, e na tag [`v0.2`](../../tree/v0.2).

## O que tem na página

- Hero com contagem regressiva até o lançamento
- As 5 eras do modo história e os 10 heróis
- As 13 montarias, com filtro entre biológicas e mecânicas
- Os Quatro Reis Bomber e o Great Bomber, com os poderes de cada um
- Modo batalha: 3 modos, 12 arenas e as 12 "doenças" da caveira
- Senhas secretas do jogo que também funcionam na página (experimente `7777`)
- Edições com preços e formulário de reserva
- Perguntas frequentes
- Layout responsivo, do celular ao desktop

As informações do jogo vieram da [Bomberman Wiki](https://bomberman.fandom.com/wiki/Super_Bomberman_4), da [Wikipedia](https://en.wikipedia.org/wiki/Super_Bomberman_4) e do [Hardcore Gaming 101](https://www.hardcoregaming101.net/super-bomberman-4/).

## Como rodar

Não precisa instalar nada. Abra o `index.html` no navegador ou suba um servidor local:

```bash
python3 -m http.server 8080
```

E acesse http://localhost:8080.

## Estrutura

```
index.html      página única
css/style.css   estilos
js/main.js      contagem, menu do celular, formulário, filtro e senhas
images/         imagens do jogo e dos personagens
primeira-versao/ a primeira versão do site (2023), sem alterações
```

## Aviso

Projeto de fã, sem fins comerciais. Nada é vendido e o formulário não envia dados para lugar nenhum. Bomberman e Super Bomberman são marcas de seus respectivos donos.
