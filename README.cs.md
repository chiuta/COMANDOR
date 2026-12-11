# COMANDOR

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Русский](README.ru.md) · [Български](README.bg.md) · [Српски](README.sr.md) · [Македонски](README.mk.md) · [Hrvatski](README.hr.md) · [Slovenčina](README.sk.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Ελληνικά](README.el.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Shqip](README.sq.md) · [Հայերեն](README.hy.md) · [ייִדיש](README.yi.md) · [Русиньскый](README.rue.md) · [Rromani ćhib](README.rmy.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

Vzestup Velitele — aplikace v jediném souboru, offline, vytvořená „clean-room“ postupem pro událost u více herních stolů, s karetním turnajem, miniaturami, labyrintem z pohledu první osoby a taktickými bitvami. Všechny obrázky se generují ve prohlížeči jako fraktály.

Verze: 0.33 · Poslední aktualizace: 2026-12-11

[Prezentační stránka](index.html) · [Průvodce](docs/GUIDE.cs.md) · [Seznam změn](CHANGELOG.md)

![](docs/img/2-galeria.jpg)

Publikování: zapněte GitHub Pages pro větev `main`, kořenovou složku. Stránka je `index.html`; hra je `COMANDOR.html`.

## Co je uvnitř

- Událost: hráči, vypravěči (DM), automatické stoly po 4–5, tříaktová kampaň se sdíleným stavem
- NHI · trans-X: 1001 nelidských inteligencí z katalogu NOMIA, se stupni trans-X, pozvednutí a post-X a druhovou dílnou ve stylu 4X
- Labyrint: pohled z první osoby ve WebGL, devět hlubin, bytosti post-X, klíče a dveře, tajemství, artefakty, armády a bitvy na mřížce
- Karetní turnaj: švýcarský systém a hratelný Souboj znaků proti AI
- Miniatury a mapa: fraktální terén, mlha války, papírové miniatury a medailon k 3D tisku (STL)
- Hra jednoho hráče: hráči AI, stoly AI a čtyři úrovně obtížnosti
- 27 jazyků rozhraní: osm je zabudováno v souboru, dalších devatenáct jsou jazykové balíčky ve složce `lang/` (strojový překlad, dosud nekontrolovaný rodilými mluvčími); synchronizace mezi zařízeními bez serveru pomocí textových kódů

## Jak používat

Otevřete `COMANDOR.html` v libovolném moderním prohlížeči. Bez instalace, bez sítě, bez účtu. Data zůstávají v prohlížeči.

## Clean-room

Příběh, pravidla, jména, čísla a grafika jsou původní. Bez spojení s tvůrci jakékoli hry, která inspirovala některou mechaniku, a bez jejich podpory. Kompatibilní s pravidly ve stylu 5. edice.

## Licence

Apache-2.0 · © 2026 Alexandru-Ionuț Chiuță (Alexio)

COMANDOR je pracovní název.

## Novinky ve verzi 0.31

Detailní pohled na galerii (klepněte na obrázek), listy hrdinů a jednostránková pravidla v papírové sadě a druhý telefon jako páka pro vzestup, pomocí zvuku.

### Modulární zdroje

Jediný soubor se nyní sestavuje ze `src/` (jeden modul na sekci, pořadí v `src/ordine.json`). Upravte moduly a spusťte `npm run build`; `npm run check` ověří, že `COMANDOR.html` jim odpovídá, a `npm test` tuto kontrolu spouští jako první. Po přímé úpravě `COMANDOR.html` spusťte `npm run split`.

## Novinky ve verzi 0.30

Začátek nyní zanechává stopy v noci hry: povahu Varkase a jeho dluhy, druhou stranu nitě, kroniku třiceti let, vzpomínky z cely, jasnost sálu (kamera), vzestup ve dvou nebo na dechu sálu (mikrofon), obyvatele s těly utvářenými podle jejich genomu, ruiny prologu v krajině venku, nit jako nástroj, režim se zavřenýma očima s hlasem a stereo zvukem a zděděné galerie.

## Novinky ve verzi 0.29

Začátek dokončen: obyvatelé jedí, události v galerii s volbami, směnárna, malá mapa na stezce, obloha a unášené spóry ve 3D scénách. Tempo změřené robotem, který tiskne jednou za vteřinu: asi 7–8 minut k Zvonu připravenému ke startu.

## Novinky ve verzi 0.28

Hra nyní začíná **Začátkem**, původním pětifázovým prologem s 3D scénami kreslenými na plátno (cela, tichá galerie, stezka, Zvon, vzestup). Ostatní karty se otevírají, jak postupujete; tlačítko ho přeskočí a otevře vše. Noc, která se hraje sama, nyní prochází skutečnými labyrinty.

## Novinky ve verzi 0.27

Úzké obrazovky podle role (DM, hráč, publikum), vodítko slyšitelné ve zvukové stopě, strom listin (kódy CRT2 nesou generaci a otisk rodiče), kontaktní listy psané hráči, noc, která se hraje sama (zjednodušený model, 1 nebo 100 běhů), systémy otevírané jeden po druhém, papírová sada (bludiště a kostka k vytištění), hlasy druhů z genomu, hlubina, která žije dál mezi hrami, místa stolů v sále, hlasy publika zvukem a zámky, které se otevřou ve dvou. Všech 1001 názvů druhů je nyní přeloženo do šesti dalších jazyků (dosud nekontrolováno rodilými mluvčími).

## Novinky ve verzích 0.18–0.23

- Hlubiny až do úrovně 120, fraktální mapa krajiny a pět hlubinných ústí, každé s vlastním pravidlem.
- Vzestup Velitele: nikdo nevítězí zabitím Varkase; pět konců se počítá z hlasů a z osvobozených vojáků.
- Souhlas jako zdroj, jednání po kanálech, jazyk, který se rodí u stolu, jednání tělem.
- Umwelt: šest způsobů vnímání labyrintu podle druhu.
- Fraktál jako genom: určuje stupeň hrdiny a tvar bojiště.
- Hlášení stolů zvukem, generovaná zvuková stopa, skóre události jako WAV, skládací papírové figurky.
- Testy jsou v `tests/` (Node 24 nebo novější, Playwright): `npm install && npm test`.

*Strojový překlad, dosud nekontrolovaný rodilým mluvčím.*
