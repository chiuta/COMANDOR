# COMANDOR

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Русский](README.ru.md) · [Български](README.bg.md) · [Српски](README.sr.md) · [Македонски](README.mk.md) · [Hrvatski](README.hr.md) · [Slovenčina](README.sk.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Ελληνικά](README.el.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Shqip](README.sq.md) · [Հայերեն](README.hy.md) · [ייִדיש](README.yi.md) · [Русиньскый](README.rue.md) · [Rromani ćhib](README.rmy.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

L'Ascesa del Comandante — applicazione clean-room, in un solo file, offline, per un evento di gioco da tavolo a più tavoli, con torneo di carte, miniature, labirinto in prima persona e battaglie tattiche. Tutte le immagini sono generate con frattali nel browser.

Versione: 0.33 · Ultimo aggiornamento: 2026-12-11

[Pagina di presentazione](index.html) · [Guida](docs/GUIDE.it.md) · [Cronologia](CHANGELOG.md)

![](docs/img/2-galeria.jpg)

Per pubblicare: attiva GitHub Pages per il ramo `main`, cartella radice. La pagina è `index.html`; il gioco è `COMANDOR.html`.

## Contenuto

- Evento: giocatori, Dungeon Master, tavoli automatici da 4–5, campagna in tre atti con stato comune
- NHI · trans-X: le 1001 intelligenze non umane del catalogo NOMIA, con le tappe trans-X, uplift e post-X e un'officina di specie in stile 4X
- Labirinto: vista WebGL in prima persona, nove profondità, esseri post-X, chiavi e porte, segreti, artefatti, armate e battaglie su griglia
- Torneo di carte: sistema svizzero e Duello dei Sigilli giocabile contro l'IA
- Miniature e mappa: terreno frattale, nebbia di guerra, miniature di carta e medaglione stampabile in 3D (STL)
- Giocatore singolo: giocatori IA, tavoli IA e quattro livelli di difficoltà
- 27 lingue d'interfaccia: otto sono incluse nel file, altre diciannove sono pacchetti lingua in `lang/` (traduzione automatica, non ancora rivista da madrelingua); sincronizzazione senza server tra dispositivi, con codici di testo

## Uso

Apri `COMANDOR.html` in un browser moderno. Nessuna installazione, nessuna rete, nessun account. I dati restano nel browser.

## Clean-room

Storia, regole, nomi, numeri e grafica sono originali. Nessuna affiliazione con gli autori dei giochi che hanno ispirato una meccanica. Compatibile con regole in stile 5ª edizione.

## Licenza

Apache-2.0 · © 2026 Alexandru-Ionuț Chiuță (Alexio)

COMANDOR è un nome di lavoro.

## Novità 0.28

Il gioco ora comincia con **L'Inizio**, un prologo originale in cinque tappe, con scene 3D disegnate su canvas (la cella, la galleria silenziosa, il sentiero, la Campana, l'ascesa). Le altre schede si aprono man mano che si avanza; un pulsante lo salta e apre tutto.

## Novità 0.18–0.23

- Profondità fino al livello 120, mappa frattale di superficie e cinque bocche dell'abisso, ognuna con la sua regola.
- L'Ascesa del Comandante: nessuno vince uccidendo Varkas; cinque epiloghi sono calcolati dai voti e dai soldati liberati.
- Il consenso come risorsa, trattative per canale, una lingua che nasce al tavolo, trattative con il corpo.
- Umwelt: sei modi di percepire il labirinto, secondo la specie.
- Il frattale come genoma: decide lo stadio dell'eroe e la forma del campo di battaglia.
- Rapporto tra tavoli via suono, colonna sonora generata, partitura dell'evento in WAV, figure di carta pieghevoli.
- I test sono in `tests/` (Node 24 o più recente, Playwright): `npm install && npm test`.
