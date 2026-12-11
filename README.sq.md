# COMANDOR

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Русский](README.ru.md) · [Български](README.bg.md) · [Српски](README.sr.md) · [Македонски](README.mk.md) · [Hrvatski](README.hr.md) · [Slovenčina](README.sk.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Ελληνικά](README.el.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Shqip](README.sq.md) · [Հայերեն](README.hy.md) · [ייִדיש](README.yi.md) · [Русиньскый](README.rue.md) · [Rromani ćhib](README.rmy.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

Ngjitja e Komandantit — një aplikacion clean-room, në një skedar të vetëm, pa rrjet, për një ngjarje lojërash me shumë tavolina, me turne letrash, miniatura, një labirint në vetën e parë dhe beteja taktike. Të gjitha imazhet gjenerohen në mënyrë fraktale në shfletues.

Versioni: 0.33 · Përditësuar së fundi: 2026-12-11

[Faqja e prezantimit](index.html) · [Udhëzuesi](docs/GUIDE.sq.md) · [Historiku i ndryshimeve](CHANGELOG.md)

![](docs/img/2-galeria.jpg)

Për ta publikuar: aktivizo GitHub Pages për degën `main`, dosjen rrënjë. Faqja është `index.html`; loja është `COMANDOR.html`.

## Çfarë ka brenda

- Ngjarja: lojtarë, Dungeon Masters, tavolina automatike me 4–5 vetë, fushatë me tri akte me gjendje të përbashkët
- NHI · trans-X: 1001 inteligjencat jo-njerëzore të katalogut NOMIA, me fazat trans-X, ngritje dhe post-X dhe një punishte llojesh në stilin 4X
- Labirinti: pamje në vetën e parë me WebGL, nëntë thellësi, qenie post-X, çelësa dhe dyer, sekrete, artefakte, ushtri dhe beteja në rrjetë
- Turne letrash: sistemi zviceran dhe një Duel i Sigileve i luajtshëm kundër IA-së
- Miniatura dhe hartë: terren fraktal, mjegull lufte, miniatura prej letre dhe një medaljon i printueshëm 3D (STL)
- Lojë individuale: lojtarë IA, tavolina IA dhe katër nivele vështirësie
- 27 gjuhë të ndërfaqes: tetë janë të integruara në skedar, nëntëmbëdhjetë të tjera janë pako gjuhësh te `lang/` (përkthim automatik, ende pa u shqyrtuar nga folës amtarë); sinkronizim pa server mes pajisjeve me kode teksti

## Si përdoret

Hap `COMANDOR.html` në çdo shfletues modern. Pa instalim, pa rrjet, pa llogari. Të dhënat mbeten në shfletues.

## Clean-room

Historia, rregullat, emrat, numrat dhe arti janë origjinale. Pa lidhje me ose miratim nga krijuesit e ndonjë loje që ka frymëzuar një mekanikë. Në përputhje me rregullat në stilin e botimit të 5-të.

## Licenca

Apache-2.0 · © 2026 Alexandru-Ionuț Chiuță (Alexio)

COMANDOR është një emër pune.

## E re në 0.31

Një pamje nga afër e galerisë (prek figurën), fletë heronjsh dhe rregulla njëfaqëshe në kompletin prej letre, dhe një telefon i dytë si levë për ngritjen, me zë.

### Burime modulare

Skedari i vetëm tani montohet nga `src/` (një modul për çdo seksion, renditja te `src/ordine.json`). Ndrysho modulet, pastaj ekzekuto `npm run build`; `npm run check` verifikon që `COMANDOR.html` përputhet me to, dhe `npm test` e ekzekuton fillimisht atë kontroll. Pasi ndryshon drejtpërdrejt `COMANDOR.html`, ekzekuto `npm run split`.

## E re në 0.30

Fillimi tani lë gjurmë në natë: natyra e Varkas-it dhe borxhet e tij, ana tjetër e fijes, kronika e tridhjetë viteve, kujtimet nga qelia, qartësia e sallës (kamera), ngritja në çift ose me frymën e sallës (mikrofoni), banorë me trupa të formuar nga genomi i tyre, rrënoja të prologut në tokën jashtë, fija si mjet, një mënyrë me sy të mbyllur me të folur dhe zë stereo, dhe galeri të trashëguara.

## E re në 0.29

Fillimi, i plotësuar: banorët hanë, ngjarje në galeri me zgjedhje, një sportel këmbimi, një hartë e vogël në rrugë, qiell dhe spore që lundrojnë në skenat 3D. Ritmi i matur me një bot që shtyp një herë në sekondë: rreth 7–8 minuta deri te një Kambanë gati për nisje.

## E re në 0.28

Loja tani fillon me **Fillimin**, një prolog origjinal me pesë faza dhe skena 3D të vizatuara në canvas (qelia, galeria e heshtur, rruga, Kambana, ngritja). Skedat e tjera hapen ndërsa përparon; një buton e kapërcen dhe hap gjithçka. Nata që luan vetë tani përshkon labirintet e vërteta.

## E re në 0.27

Ekrane të ngushta sipas rolit (DM, lojtar, audiencë), zinxhiri që dëgjohet në kolonën zanore, pema e kartave (kodet CRT2 mbartin brezin dhe gjurmën e prindit), fletë kontakti të shkruara nga lojtarët, nata që luan vetë (model i thjeshtuar, 1 ose 100 ekzekutime), sisteme të hapura një nga një, kompleti prej letre (labirinte dhe një zar për t'u printuar), zëra llojesh nga genomi, një thellësi që jeton mes seancave, vendet e tavolinave në sallë, votat e audiencës me zë, dhe brava që hapen për dy. Të 1001 emrat e llojeve tani janë përkthyer në gjashtë gjuhët shtesë (ende pa u shqyrtuar nga folës amtarë).

## E re në 0.18–0.23

- Thellësi deri në nivelin 120, një hartë fraktale e sipërfaqes dhe pesë gryka të thella, secila me rregullin e vet.
- Ngjitja e Komandantit: askush nuk fiton duke vrarë Varkas-in; pesë përfundime llogariten nga votat dhe nga ushtarët e çliruar.
- Pëlqimi si burim, bisedime sipas kanalit, një gjuhë që lind në tavolinë, bisedime me trupin.
- Umwelt: gjashtë mënyra për ta perceptuar labirintin, sipas llojit.
- Fraktali si genom: ai përcakton fazën e heroit dhe formën e fushës së betejës.
- Raporte tavoline me zë, një kolonë zanore e gjeneruar, partitura e ngjarjes si WAV, figura prej letre që palosen.
- Testet gjenden te `tests/` (Node 24 ose më i ri, Playwright): `npm install && npm test`.

*Përkthim automatik, ende pa u shqyrtuar nga një folës amtar.*
