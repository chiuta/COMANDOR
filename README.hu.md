# COMANDOR

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Русский](README.ru.md) · [Български](README.bg.md) · [Српски](README.sr.md) · [Македонски](README.mk.md) · [Hrvatski](README.hr.md) · [Slovenčina](README.sk.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Ελληνικά](README.el.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Shqip](README.sq.md) · [Հայերեն](README.hy.md) · [ייִדיש](README.yi.md) · [Русиньскый](README.rue.md) · [Rromani ćhib](README.rmy.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

A Parancsnok felemelkedése — clean-room, egyetlen fájlból álló, offline alkalmazás többasztalos asztali szerepjátékos eseményhez, kártyabajnoksággal, figurákkal, belső nézetű labirintussal és taktikai csatákkal. Minden kép fraktálokból készül a böngészőben.

Verzió: 0.33 · Utolsó frissítés: 2026-12-11

[Bemutatóoldal](index.html) · [Útmutató](docs/GUIDE.hu.md) · [Verziótörténet](CHANGELOG.md)

![](docs/img/2-galeria.jpg)

Közzétételhez: kapcsold be a GitHub Pagest a `main` ágra, a gyökérmappára. Az oldal az `index.html`; a játék a `COMANDOR.html`.

## Tartalom

- Esemény: játékosok, kalandmesterek, automatikus 4–5 fős asztalok, háromfelvonásos kampány közös állapottal
- NHI · trans-X: a NOMIA katalógus 1001 nem emberi értelme, trans-X, uplift és post-X szakaszokkal és 4X stílusú fajműhellyel
- Labirintus: WebGL belső nézet, kilenc mélység, post-X lények, kulcsok és ajtók, titkok, ereklyék, seregek és rácsos csaták
- Kártyabajnokság: svájci rendszer és az MI ellen játszható Pecsétek párbaja
- Figurák és térkép: fraktálterep, a háború köde, papírfigurák és 3D-nyomtatható medál (STL)
- Egyjátékos mód: MI-játékosok, MI-asztalok és négy nehézségi szint
- 27 felületnyelv: nyolc be van építve a fájlba, további tizenkilenc nyelvi csomag a `lang/` mappában (gépi fordítás, anyanyelvi ellenőrzés még nem volt); szerver nélküli szinkronizálás eszközök között, szöveges kódokkal

## Használat

Nyisd meg a `COMANDOR.html` fájlt bármely modern böngészőben. Nincs telepítés, nincs hálózat, nincs fiók. Az adatok a böngészőben maradnak.

## Clean-room

A történet, a szabályok, a nevek, a számok és a grafika eredetiek. Nincs kapcsolat azoknak a játékoknak a készítőivel, amelyek egy-egy mechanikát ihlettek. Kompatibilis az 5. kiadás stílusú szabályokkal.

## Licenc

Apache-2.0 · © 2026 Alexandru-Ionuț Chiuță (Alexio)

A COMANDOR munkanév.

## Újdonságok 0.28

A játék mostantól **A Kezdet** című, öt szakaszból álló saját előjátékkal indul, canvasra rajzolt 3D jelenetekkel (a cella, a néma tárna, az ösvény, a Harang, a felemelkedés). A többi lap a haladással nyílik meg; egy gomb átugorja, és mindent megnyit.

## Újdonságok 0.18–0.23

- Mélységek a 120. szintig, fraktál felszíni térkép és öt mélységtorok, mindegyik saját szabállyal.
- A Parancsnok felemelkedése: senki sem nyer Varkas megölésével; öt végkifejlet számítódik a szavazatokból és a kiszabadított katonákból.
- A beleegyezés mint erőforrás, tárgyalás csatornán, az asztalnál születő nyelv, tárgyalás testtel.
- Umwelt: hatféle érzékelés a labirintusban, faj szerint.
- A fraktál mint genom: meghatározza a hős szakaszát és a csatatér alakját.
- Asztaljelentés hanggal, generált zene, az esemény kottája WAV-ban, hajtogatható papírfigurák.
- A tesztek a `tests/` mappában vannak (Node 24 vagy újabb, Playwright): `npm install && npm test`.
