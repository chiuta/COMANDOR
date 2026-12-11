# COMANDOR

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Русский](README.ru.md) · [Български](README.bg.md) · [Српски](README.sr.md) · [Македонски](README.mk.md) · [Hrvatski](README.hr.md) · [Slovenčina](README.sk.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Ελληνικά](README.el.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Shqip](README.sq.md) · [Հայերեն](README.hy.md) · [ייִדיש](README.yi.md) · [Русиньскый](README.rue.md) · [Rromani ćhib](README.rmy.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

A Ascensão do Comandante — aplicação clean-room, num único ficheiro, offline, para um evento de jogo de mesa com várias mesas, com torneio de cartas, miniaturas, labirinto na primeira pessoa e batalhas táticas. Todas as imagens são geradas por fractais no navegador.

Versão: 0.33 · Última atualização: 2026-12-11

[Página de apresentação](index.html) · [Guia](docs/GUIDE.pt.md) · [Histórico](CHANGELOG.md)

![](docs/img/2-galeria.jpg)

Para publicar: ativa o GitHub Pages para o ramo `main`, pasta raiz. A página é `index.html`; o jogo é `COMANDOR.html`.

## Conteúdo

- Evento: jogadores, Mestres de jogo, mesas automáticas de 4–5, campanha em três atos com estado comum
- NHI · trans-X: as 1001 inteligências não humanas do catálogo NOMIA, com as etapas trans-X, uplift e post-X e uma oficina de espécie ao estilo 4X
- Labirinto: vista WebGL na primeira pessoa, nove profundidades, seres post-X, chaves e portas, segredos, artefactos, exércitos e batalhas em grelha
- Torneio de cartas: sistema suíço e Duelo de Selos jogável contra a IA
- Miniaturas e mapa: terreno fractal, nevoeiro de guerra, miniaturas de papel e medalhão imprimível em 3D (STL)
- Um jogador: jogadores IA, mesas IA e quatro níveis de dificuldade
- 27 línguas de interface: oito estão dentro do ficheiro e outras dezanove são pacotes de língua em `lang/` (tradução automática, ainda não revista por falantes nativos); sincronização sem servidor entre dispositivos, por códigos de texto

## Utilização

Abre `COMANDOR.html` em qualquer navegador moderno. Sem instalação, sem rede, sem conta. Os dados ficam no navegador.

## Clean-room

História, regras, nomes, números e grafismo são originais. Sem afiliação com os autores dos jogos que inspiraram alguma mecânica. Compatível com regras ao estilo da 5.ª edição.

## Licença

Apache-2.0 · © 2026 Alexandru-Ionuț Chiuță (Alexio)

COMANDOR é um nome de trabalho.

## Novidades 0.28

O jogo começa agora com **O Início**, um prólogo original em cinco etapas, com cenas 3D desenhadas em canvas (a cela, a galeria silenciosa, o trilho, o Sino, a subida). Os outros separadores abrem-se à medida que se avança; um botão salta-o e abre tudo.

## Novidades 0.18–0.23

- Profundezas até ao nível 120, mapa fractal de superfície e cinco bocas do fundo, cada uma com a sua regra.
- A Ascensão do Comandante: ninguém ganha matando Varkas; cinco desfechos são calculados a partir dos votos e dos soldados libertados.
- O consentimento como recurso, negociação por canal, uma língua que nasce à mesa, negociação com o corpo.
- Umwelt: seis maneiras de perceber o labirinto, conforme a espécie.
- O fractal como genoma: decide o estádio do herói e a forma do campo de batalha.
- Relatório entre mesas por som, banda sonora gerada, partitura do evento em WAV, figuras de papel dobráveis.
- Os testes estão em `tests/` (Node 24 ou mais recente, Playwright): `npm install && npm test`.
