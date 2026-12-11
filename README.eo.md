# COMANDOR

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Русский](README.ru.md) · [Български](README.bg.md) · [Српски](README.sr.md) · [Македонски](README.mk.md) · [Hrvatski](README.hr.md) · [Slovenčina](README.sk.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Ελληνικά](README.el.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Shqip](README.sq.md) · [Հայերեն](README.hy.md) · [ייִדיש](README.yi.md) · [Русиньскый](README.rue.md) · [Rromani ćhib](README.rmy.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

La Ascendo de la Komandanto — pura (clean-room), unudosiera, senreta apo por plurtabla tabulludo-evento, kun karta turniro, miniaturoj, labirinto en unua persono kaj taktikaj bataloj. Ĉiuj bildoj estas generataj fraktale en la retumilo.

Versio: 0.33 · Laste ĝisdatigita: 2026-12-11

[Prezenta paĝo](index.html) · [Gvidilo](docs/GUIDE.eo.md) · [Ŝanĝoprotokolo](CHANGELOG.md)

![](docs/img/2-galeria.jpg)

Por publikigi: ŝaltu GitHub Pages por la branĉo `main`, radika dosierujo. La paĝo estas `index.html`; la ludo estas `COMANDOR.html`.

## Kio estas interne

- Evento: ludantoj, Ludestroj (Dungeon Masters), aŭtomataj tabloj de 4–5, tri-akta kampanjo kun komuna stato
- NHI · trans-X: la 1001 nehomaj inteligentoj de la katalogo NOMIA, kun etapoj trans-X, altigo kaj post-X kaj 4X-stila specia laborejo
- Labirinto: WebGL-vido en unua persono, naŭ profundoj, post-X estaĵoj, ŝlosiloj kaj pordoj, sekretoj, artefaktoj, armeoj kaj kradaj bataloj
- Karta turniro: sviss-sistemo kaj ludebla Duelo de Sigeloj kontraŭ la AI
- Miniaturoj kaj mapo: fraktala tereno, milita nebulo, paperaj miniaturoj kaj 3D-presebla medaliono (STL)
- Sololudo: AI-ludantoj, AI-tabloj kaj kvar malfacilecaj niveloj
- 27 interfacaj lingvoj: ok estas enigitaj en la dosieron, dek naŭ pliaj estas lingvopakoj en `lang/` (maŝine tradukitaj, ankoraŭ ne reviziitaj de denaskaj parolantoj); senservila sinkronigo inter aparatoj per tekstaj kodoj

## Kiel uzi

Malfermu `COMANDOR.html` en iu ajn moderna retumilo. Neniu instalado, neniu reto, neniu konto. La datumoj restas en la retumilo.

## Clean-room

Rakonto, reguloj, nomoj, nombroj kaj arto estas originalaj. Senrilata al kaj nesubtenata de la kreintoj de iu ajn ludo, kiu inspiris mekanikon. Kongrua kun reguloj de la stilo de la 5-a eldono.

## Licenco

Apache-2.0 · © 2026 Alexandru-Ionuț Chiuță (Alexio)

COMANDOR estas labora nomo.

## Novaĵoj en 0.31

Proksima vido de la galerio (tuŝu la bildon), herofolioj kaj unupaĝaj reguloj en la papera ilaro, kaj dua telefono kiel levilo por la leviĝo, per sono.

### Modulaj fontoj

La unuopa dosiero nun estas kunmetata el `src/` (unu modulo por sekcio, ordo en `src/ordine.json`). Redaktu la modulojn, poste rulu `npm run build`; `npm run check` kontrolas, ke `COMANDOR.html` kongruas kun ili, kaj `npm test` unue rulas tiun kontrolon. Post rekta redaktado de `COMANDOR.html`, rulu `npm run split`.

## Novaĵoj en 0.30

La Komenco nun lasas spurojn en la nokto: la humoro de Varkas kaj liaj ŝuldoj, la alia flanko de la fadeno, la kroniko de la tridek jaroj, memoroj el la ĉelo, la klareco de la halo (kamerao), leviĝo duope aŭ per la spiro de la halo (mikrofono), loĝantoj kun korpoj formitaj el sia genaro, prologaj ruinoj en la lando ekstere, la fadeno kiel ilo, reĝimo kun fermitaj okuloj kun parolo kaj stereo-sono, kaj heredataj galerioj.

## Novaĵoj en 0.29

La Komenco, kompletigita: loĝantoj manĝas, galeriaj eventoj kun elektoj, interŝanĝa budo, malgranda mapo sur la vojo, ĉielo kaj drivantaj sporoj en la 3D-scenoj. Takto mezurita per roboto premanta unufoje sekunde: ĉirkaŭ 7–8 minutoj ĝis Sonorilo preta por lanĉo.

## Novaĵoj en 0.28

La ludo nun komenciĝas per **La Komenco**, originala kvinetapa prologo kun 3D-scenoj desegnitaj sur kanvaso (la ĉelo, la silenta galerio, la vojo, la Sonorilo, la leviĝo). La aliaj langetoj malfermiĝas dum vi progresas; butono preterlasas ĝin kaj malfermas ĉion. La mem-ludanta nokto nun promenas tra la veraj labirintoj.

## Novaĵoj en 0.27

Mallarĝaj ekranoj laŭ rolo (DM, ludanto, spektantaro), la ĉeno aŭdata en la sonbendo, la arbo de ĉartoj (CRT2-kodoj portas generacion kaj gepatran presaĵon), kontaktfolioj verkitaj de ludantoj, la nokto, kiu ludas sin mem (simpligita modelo, 1 aŭ 100 provoj), sistemoj malfermataj unuope, la papera ilaro (labirintoj kaj ludkubo por presi), specioj-voĉoj el la genaro, profundo kiu daŭre vivas inter seancoj, la lokoj de la tabloj en la ĉambro, spektantaj voĉdonoj per sono, kaj seruroj, kiuj malfermiĝas por du. Ĉiuj 1001 nomoj de specioj nun estas tradukitaj en la ses pliajn lingvojn (ankoraŭ ne reviziitaj de denaskaj parolantoj).

## Novaĵoj en 0.18–0.23

- Profundoj ĝis nivelo 120, fraktala surtera mapo kaj kvin profundaj buŝoj, ĉiu kun sia propra regulo.
- La Ascendo de la Komandanto: neniu venkas mortigante Varkas; kvin rezultoj estas kalkulitaj el voĉoj kaj el liberigitaj soldatoj.
- Konsento kiel rimedo, parolado laŭ kanalo, lingvo naskiĝanta ĉe la tablo, parolado per la korpo.
- Umwelt: ses manieroj percepti la labirinton, laŭ specio.
- La fraktalo kiel genaro: ĝi fiksas la stadion de la heroo kaj la formon de la batalkampo.
- Raportoj de tabloj per sono, generita sonbendo, la poentaro de la evento kiel WAV, faldeblaj paperaj figuroj.
- Testoj troviĝas en `tests/` (Node 24 aŭ pli nova, Playwright): `npm install && npm test`.

*Maŝina traduko, ankoraŭ ne reviziita de denaska parolanto.*
