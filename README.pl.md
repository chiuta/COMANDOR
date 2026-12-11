# COMANDOR

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Русский](README.ru.md) · [Български](README.bg.md) · [Српски](README.sr.md) · [Македонски](README.mk.md) · [Hrvatski](README.hr.md) · [Slovenčina](README.sk.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Ελληνικά](README.el.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Shqip](README.sq.md) · [Հայերեն](README.hy.md) · [ייִדיש](README.yi.md) · [Русиньскый](README.rue.md) · [Rromani ćhib](README.rmy.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

Wzniesienie Dowódcy — aplikacja clean-room, w jednym pliku, offline, na wydarzenie z grą stołową przy wielu stołach, z turniejem kart, miniaturami, labiryntem z perspektywy pierwszej osoby i bitwami taktycznymi. Wszystkie obrazy są generowane fraktalnie w przeglądarce.

Wersja: 0.33 · Ostatnia aktualizacja: 2026-12-11

[Strona prezentacji](index.html) · [Przewodnik](docs/GUIDE.pl.md) · [Lista zmian](CHANGELOG.md)

![](docs/img/2-galeria.jpg)

Aby opublikować: włącz GitHub Pages dla gałęzi `main`, folder główny. Stroną jest `index.html`; grą jest `COMANDOR.html`.

## Co jest w środku

- Wydarzenie: gracze, Mistrzowie Gry (DM), automatyczne stoły po 4–5 osób, trzyaktowa kampania ze wspólnym stanem
- NHI · trans-X: 1001 inteligencji nieludzkich z katalogu NOMIA, z etapami trans-X, uplift i post-X oraz warsztatem gatunków w stylu 4X
- Labirynt: widok pierwszoosobowy WebGL, dziewięć głębi, istoty post-X, klucze i drzwi, sekrety, artefakty, armie i bitwy na siatce
- Turniej kart: system szwajcarski i grywalny Pojedynek Sigili przeciwko SI
- Miniatury i mapa: fraktalny teren, mgła wojny, papierowe miniatury i medalion do druku 3D (STL)
- Gra jednoosobowa: gracze SI, stoły SI i cztery poziomy trudności
- 27 języków interfejsu: osiem jest wbudowanych w plik, dziewiętnaście kolejnych to paczki językowe w `lang/` (tłumaczenie maszynowe, jeszcze niesprawdzone przez native speakerów); synchronizacja między urządzeniami bez serwera za pomocą kodów tekstowych

## Jak używać

Otwórz `COMANDOR.html` w dowolnej nowoczesnej przeglądarce. Bez instalacji, bez sieci, bez konta. Dane zostają w przeglądarce.

## Clean-room

Fabuła, zasady, nazwy, liczby i grafika są oryginalne. Bez związku z twórcami jakiejkolwiek gry, która zainspirowała jakąś mechanikę, i bez ich poparcia. Zgodna z zasadami w stylu 5. edycji.

## Licencja

Apache-2.0 · © 2026 Alexandru-Ionuț Chiuță (Alexio)

COMANDOR to nazwa robocza.

## Nowości w 0.31

Widok z bliska galerii (dotknij obrazu), karty bohaterów i jednostronicowe zasady w zestawie papierowym oraz drugi telefon jako dźwignia do wzniesienia, za pomocą dźwięku.

### Źródła modułowe

Pojedynczy plik jest teraz składany z `src/` (jeden moduł na sekcję, kolejność w `src/ordine.json`). Edytuj moduły, potem uruchom `npm run build`; `npm run check` sprawdza, czy `COMANDOR.html` im odpowiada, a `npm test` najpierw uruchamia to sprawdzenie. Po bezpośredniej edycji `COMANDOR.html` uruchom `npm run split`.

## Nowości w 0.30

Początek zostawia teraz ślady w nocy gry: usposobienie Varkasa i jego długi, druga strona nici, kronika trzydziestu lat, wspomnienia z celi, jasność sali (kamera), wzniesienie we dwoje lub na oddechu sali (mikrofon), mieszkańcy z ciałami ukształtowanymi z ich genomu, ruiny prologu w krainie na zewnątrz, nić jako narzędzie, tryb z zamkniętymi oczami z mową i dźwiękiem stereo oraz odziedziczone galerie.

## Nowości w 0.29

Początek, ukończony: mieszkańcy jedzą, wydarzenia w galerii z wyborami, stragan wymiany, mała mapa na ścieżce, niebo i unoszące się zarodniki w scenach 3D. Tempo zmierzone botem naciskającym raz na sekundę: około 7–8 minut do Dzwonu gotowego do startu.

## Nowości w 0.28

Gra zaczyna się teraz od **Początku**, oryginalnego prologu w pięciu etapach ze scenami 3D rysowanymi na canvas (cela, cicha galeria, ścieżka, Dzwon, wzniesienie). Pozostałe karty otwierają się w miarę postępów; przycisk pomija prolog i otwiera wszystko. Noc grająca sama chodzi teraz po prawdziwych labiryntach.

## Nowości w 0.27

Wąskie ekrany dla każdej roli (DM, gracz, publiczność), smycz słyszalna w ścieżce dźwiękowej, drzewo kart (kody CRT2 niosą pokolenie i odcisk rodzica), karty kontaktowe pisane przez graczy, noc, która gra sama (model uproszczony, 1 lub 100 przebiegów), systemy otwierane jeden po drugim, zestaw papierowy (labirynty i kość do wydruku), głosy gatunków z genomu, głębia, która żyje dalej między sesjami, miejsca stołów w sali, głosy publiczności za pomocą dźwięku i zamki otwierane we dwoje. Wszystkie 1001 nazw gatunków jest teraz przetłumaczonych na sześć dodatkowych języków (jeszcze niesprawdzone przez native speakerów).

## Nowości w 0.18–0.23

- Głębie do poziomu 120, fraktalna mapa krainy i pięć ust głębi, każde z własną zasadą.
- Wzniesienie Dowódcy: nikt nie wygrywa, zabijając Varkasa; pięć zakończeń wylicza się z głosów i uwolnionych żołnierzy.
- Zgoda jako zasób, rokowania według kanału, język rodzący się przy stole, rokowania ciałem.
- Umwelt: sześć sposobów postrzegania labiryntu, według gatunku.
- Fraktal jako genom: ustala etap bohatera i kształt pola bitwy.
- Raporty stołów za pomocą dźwięku, generowana ścieżka dźwiękowa, wynik wydarzenia jako WAV, składane papierowe figurki.
- Testy są w `tests/` (Node 24 lub nowszy, Playwright): `npm install && npm test`.

*Tłumaczenie maszynowe, jeszcze niesprawdzone przez native speakera.*
