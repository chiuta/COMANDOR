# COMANDOR

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Русский](README.ru.md) · [Български](README.bg.md) · [Српски](README.sr.md) · [Македонски](README.mk.md) · [Hrvatski](README.hr.md) · [Slovenčina](README.sk.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Ελληνικά](README.el.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Shqip](README.sq.md) · [Հայերեն](README.hy.md) · [ייִדיש](README.yi.md) · [Русиньскый](README.rue.md) · [Rromani ćhib](README.rmy.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

Vzostup Veliteľa — aplikácia „clean-room“ v jedinom súbore, offline, pre viacstolové stolové podujatie s kartovým turnajom, miniatúrami, labyrintom z prvej osoby a taktickými bitkami. Všetky obrázky sa generujú fraktálne v prehliadači.

Verzia: 0.33 · Posledná aktualizácia: 2026-12-11

[Prezentačná stránka](index.html) · [Príručka](docs/GUIDE.sk.md) · [Zoznam zmien](CHANGELOG.md)

![](docs/img/2-galeria.jpg)

Na zverejnenie: zapnite GitHub Pages pre vetvu `main`, koreňový priečinok. Stránka je `index.html`; hra je `COMANDOR.html`.

## Čo obsahuje

- Udalosť: hráči, Dungeon Masteri, automatické stoly po 4–5, trojdejstvová kampaň so spoločným stavom
- NHI · trans-X: 1001 nehumánnych inteligencií z katalógu NOMIA so stupňami trans-X, pozdvihnutie a post-X a dielňou druhov v štýle 4X
- Labyrint: pohľad z prvej osoby cez WebGL, deväť hlbín, bytosti post-X, kľúče a dvere, tajomstvá, artefakty, armády a bitky na mriežke
- Kartový turnaj: švajčiarsky systém a hrateľný Súboj pečatí proti AI
- Miniatúry a mapa: fraktálny terén, hmla vojny, papierové miniatúry a 3D tlačiteľný medailón (STL)
- Hra jedného hráča: hráči AI, stoly AI a štyri úrovne obtiažnosti
- 27 jazykov rozhrania: osem je zabudovaných v súbore, ďalších devätnásť sú jazykové balíky v `lang/` (strojovo preložené, ešte nekontrolované rodenými hovorcami); bezserverová synchronizácia medzi zariadeniami pomocou textových kódov

## Ako používať

Otvorte `COMANDOR.html` v ľubovoľnom modernom prehliadači. Bez inštalácie, bez siete, bez účtu. Dáta zostávajú v prehliadači.

## Clean-room

Príbeh, pravidlá, mená, čísla a grafika sú pôvodné. Bez spojenia s tvorcami akejkoľvek hry, ktorá inšpirovala nejakú mechaniku, a bez ich podpory. Kompatibilné s pravidlami v štýle 5. edície.

## Licencia

Apache-2.0 · © 2026 Alexandru-Ionuț Chiuță (Alexio)

COMANDOR je pracovný názov.

## Novinky vo verzii 0.31

Detailný pohľad na galériu (ťuknite na obrázok), listy hrdinov a pravidlá na jednej strane v papierovej súprave a druhý telefón ako páka pre vzostup, pomocou zvuku.

### Modulárne zdroje

Jediný súbor sa teraz skladá zo `src/` (jeden modul na sekciu, poradie v `src/ordine.json`). Upravte moduly a spustite `npm run build`; `npm run check` overí, že `COMANDOR.html` im zodpovedá, a `npm test` najprv spustí túto kontrolu. Po priamej úprave `COMANDOR.html` spustite `npm run split`.

## Novinky vo verzii 0.30

Začiatok teraz zanecháva stopy v noci: povaha Varkasa a jeho dlhy, druhá strana vlákna, kronika tridsiatich rokov, spomienky z cely, jasnosť sály (kamera), vzostup vo dvojici alebo na dych sály (mikrofón), obyvatelia s telami tvarovanými z ich genómu, ruiny prológu v krajine vonku, vlákno ako nástroj, režim so zatvorenými očami s rečou a stereo zvukom a zdedené galérie.

## Novinky vo verzii 0.29

Začiatok dokončený: obyvatelia jedia, udalosti v galérii s voľbami, výmenný stánok, malá mapa na ceste, obloha a unášané spóry v 3D scénach. Tempo odmerané botom, ktorý stláča raz za sekundu: asi 7–8 minút k Zvonu pripravenému na štart.

## Novinky vo verzii 0.28

Hra sa teraz začína **Začiatkom**, pôvodným päťetapovým prológom s 3D scénami kreslenými na canvas (cela, tichá galéria, cesta, Zvon, vzostup). Ostatné karty sa otvárajú, ako postupujete; tlačidlo ho preskočí a otvorí všetko. Noc, ktorá sa hrá sama, teraz prechádza skutočnými labyrintmi.

## Novinky vo verzii 0.27

Úzke obrazovky podľa roly (DM, hráč, publikum), vodítko počuteľné v zvukovej stope, strom listín (kódy CRT2 nesú generáciu a odtlačok rodiča), kontaktné listy písané hráčmi, noc, ktorá sa hrá sama (zjednodušený model, 1 alebo 100 behov), systémy otvárané po jednom, papierová súprava (bludiská a kocka na tlač), hlasy druhov z genómu, hlbina, ktorá žije ďalej medzi sedeniami, miesta stolov v miestnosti, hlasovanie publika zvukom a zámky, ktoré sa otvárajú vo dvojici. Všetkých 1001 názvov druhov je teraz preložených do šiestich ďalších jazykov (ešte nekontrolované rodenými hovorcami).

## Novinky vo verziách 0.18–0.23

- Hlbiny až do úrovne 120, fraktálna mapa krajiny a päť hlbinných ústí, každé s vlastným pravidlom.
- Vzostup Veliteľa: nikto nevyhrá zabitím Varkasa; päť výsledkov sa vypočíta z hlasov a z oslobodených vojakov.
- Súhlas ako zdroj, rokovanie podľa kanála, jazyk, ktorý sa rodí pri stole, rokovanie telom.
- Umwelt: šesť spôsobov vnímania labyrintu podľa druhu.
- Fraktál ako genóm: určuje štádium hrdinu a tvar bojiska.
- Hlásenia stolov zvukom, generovaná zvuková stopa, partitúra udalosti ako WAV, skladacie papierové figúrky.
- Testy sú v `tests/` (Node 24 alebo novší, Playwright): `npm install && npm test`.

*Strojový preklad, zatiaľ nekontrolovaný rodeným hovorcom.*
