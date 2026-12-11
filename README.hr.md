# COMANDOR

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Русский](README.ru.md) · [Български](README.bg.md) · [Српски](README.sr.md) · [Македонски](README.mk.md) · [Hrvatski](README.hr.md) · [Slovenčina](README.sk.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Ελληνικά](README.el.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Shqip](README.sq.md) · [Հայերեն](README.hy.md) · [ייִדיש](README.yi.md) · [Русиньскый](README.rue.md) · [Rromani ćhib](README.rmy.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

Zapovjednikov uspon — clean-room aplikacija u jednoj datoteci, bez mreže, za događaj stolnih igara na više stolova, s kartaškim turnirom, minijaturama, labirintom iz prvog lica i taktičkim bitkama. Sve slike generiraju se fraktalno u pregledniku.

Verzija: 0.33 · Zadnje ažuriranje: 2026-12-11

[Stranica predstavljanja](index.html) · [Vodič](docs/GUIDE.hr.md) · [Popis promjena](CHANGELOG.md)

![](docs/img/2-galeria.jpg)

Za objavu: uključite GitHub Pages za granu `main`, korijenska mapa. Stranica je `index.html`; igra je `COMANDOR.html`.

## Što je unutra

- Događaj: igrači, Dungeon Masteri, automatski stolovi od 4–5, kampanja u tri čina sa zajedničkim stanjem
- NHI · trans-X: 1001 nehumana inteligencija iz kataloga NOMIA, sa stupnjevima trans-X, uzdignuća i post-X te radionicom vrsta u stilu 4X
- Labirint: WebGL pogled iz prvog lica, devet dubina, post-X bića, ključevi i vrata, tajne, artefakti, vojske i bitke na mreži
- Kartaški turnir: švicarski sustav i igriv Dvoboj znakova protiv UI-ja
- Minijature i karta: fraktalni teren, magla rata, papirnate minijature i medaljon za 3D ispis (STL)
- Jedan igrač: UI igrači, UI stolovi i četiri razine težine
- 27 jezika sučelja: osam je ugrađeno u datoteku, još devetnaest su jezični paketi u `lang/` (strojno prevedeni, još ih nisu pregledali izvorni govornici); sinkronizacija bez poslužitelja među uređajima putem tekstualnih kodova

## Kako se koristi

Otvorite `COMANDOR.html` u bilo kojem modernom pregledniku. Bez instalacije, bez mreže, bez računa. Podaci ostaju u pregledniku.

## Clean-room

Priča, pravila, imena, brojke i grafika su izvorni. Nije povezano s tvorcima nijedne igre koja je inspirirala neku mehaniku, niti ga oni podupiru. Kompatibilno s pravilima u stilu 5. izdanja.

## Licenca

Apache-2.0 · © 2026 Alexandru-Ionuț Chiuță (Alexio)

COMANDOR je radni naziv.

## Novo u 0.31

Pogled izbliza na galeriju (dodirnite sliku), listovi junaka i pravila na jednoj stranici u papirnatom kompletu te drugi telefon kao poluga za uspon, putem zvuka.

### Modularni izvori

Jedna datoteka sada se sastavlja iz `src/` (jedan modul po odjeljku, redoslijed u `src/ordine.json`). Uredite module, zatim pokrenite `npm run build`; `npm run check` provjerava podudara li se `COMANDOR.html` s njima, a `npm test` prvo pokreće tu provjeru. Nakon izravnog uređivanja `COMANDOR.html` pokrenite `npm run split`.

## Novo u 0.30

Početak sada ostavlja tragove u noći: narav Varkasa i njegovi dugovi, druga strana niti, kronika tridesetak godina, sjećanja iz ćelije, jasnoća dvorane (kamera), uspon udvoje ili na dah dvorane (mikrofon), stanovnici s tijelima oblikovanim iz njihova genoma, ruševine prologa u zemlji vani, nit kao alat, način zatvorenih očiju s govorom i stereo zvukom te naslijeđene galerije.

## Novo u 0.29

Početak, dovršen: stanovnici jedu, događaji u galeriji s izborima, razmjenski štand, mala karta na stazi, nebo i spore u lebdenju u 3D scenama. Tempo izmjeren botom koji pritišće jednom u sekundi: oko 7–8 minuta do Zvona spremnog za lansiranje.

## Novo u 0.28

Igra sada počinje **Početkom**, izvornim prologom u pet stupnjeva s 3D scenama nacrtanim na canvasu (ćelija, tiha galerija, staza, Zvono, uspon). Ostale kartice otvaraju se kako napredujete; gumb ga preskače i otvara sve. Noć koja se igra sama sada hoda stvarnim labirintima.

## Novo u 0.27

Uski zasloni po ulozi (DM, igrač, publika), povodac čujan u zvučnoj podlozi, stablo povelja (CRT2 kodovi nose generaciju i otisak roditelja), listovi kontakata koje pišu igrači, noć koja se igra sama (pojednostavljen model, 1 ili 100 prolaza), sustavi otvoreni jedan po jedan, papirnati komplet (labirinti i kocka za ispis), glasovi vrsta iz genoma, dubina koja živi dalje između sesija, mjesta stolova u dvorani, glasovi publike zvukom i brave koje se otvaraju za dvoje. Svih 1001 naziv vrsta sada je preveden na šest dodatnih jezika (još ih nisu pregledali izvorni govornici).

## Novo u 0.18–0.23

- Dubine do razine 120, fraktalna karta kopna i pet dubinskih ždrijela, svako sa svojim pravilom.
- Zapovjednikov uspon: nitko ne pobjeđuje ubijanjem Varkasa; pet ishoda izračunava se iz glasova i oslobođenih vojnika.
- Pristanak kao resurs, pregovori po kanalu, jezik koji se rađa za stolom, pregovori tijelom.
- Umwelt: šest načina opažanja labirinta, po vrsti.
- Fraktal kao genom: određuje stupanj junaka i oblik bojišta.
- Izvještaji stolova zvukom, generirana zvučna podloga, partitura događaja kao WAV, sklopive papirnate figure.
- Testovi su u `tests/` (Node 24 ili noviji, Playwright): `npm install && npm test`.

*Strojni prijevod, još ga nije pregledao izvorni govornik.*
