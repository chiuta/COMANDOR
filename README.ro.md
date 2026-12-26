# COMANDOR

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

Ascensiunea Comandantului — aplicație clean-room, într-un singur fișier, offline, pentru un eveniment de joc de masă cu mai multe mese, cu turneu de cărți, figurine, labirint la persoana întâi și bătălii tactice. Toate imaginile sunt generate fractal în browser.

Versiune: 0.40 · Ultima actualizare: 2026-12-26

[Pagina de prezentare](index.html) · [Ghid](docs/GUIDE.ro.md) · [Istoricul versiunilor](CHANGELOG.md)

![](docs/img/2-galeria.jpg)

Pentru publicare: activezi GitHub Pages pentru ramura `main`, folderul rădăcină. Pagina este `index.html`; jocul este `COMANDOR.html`.

## Ce conține

- Eveniment: jucători, Dungeon Masteri, mese automate de 4–5, campanie în trei acte cu stare comună
- NHI · trans-X: cele 1001 inteligențe non-umane din catalogul NOMIA, cu etapele trans-X, uplift și post-X și un atelier de specie în stil 4X
- Labirint: vedere WebGL la persoana întâi, nouă adâncimi, ființe post-X, chei și uși, secrete, artefacte, armate și bătălii pe tablă
- Turneu de cărți: sistem elvețian și Duel de Sigilii jucabil contra AI
- Figurine și hartă: teren fractal, ceață de război, figurine de hârtie și medalion de tipărit 3D (STL)
- Joc de unul singur: jucători AI, mese AI și patru niveluri de dificultate
- Opt limbi de interfață; sincronizare fără server între dispozitive, prin coduri text

## Cum se folosește

Deschide `COMANDOR.html` în orice browser modern. Fără instalare, fără rețea, fără cont. Datele rămân în browser.

## Clean-room

Povestea, regulile, numele, cifrele și grafica sunt originale. Fără afiliere cu autorii jocurilor care au inspirat vreo mecanică. Compatibil cu reguli de tip ediția a 5-a.

## Licență

Apache-2.0 · © 2026 Alexandru-Ionuț Chiuță (Alexio)

COMANDOR este un nume de lucru.

## Nou în 0.33

Nouăsprezece limbi în plus, 27 în total. Cele opt limbi de bază rămân în fișierul unic; celelalte sunt pachete în `lang/`, încărcate la cerere, deci păstrează folderul lângă `COMANDOR.html` dacă le vrei offline. README-ul, ghidul, pagina de prezentare și subtitrările există în toate cele 27. Traducerile noi sunt făcute cu IA și nu au fost revizuite de vorbitori nativi.

## Nou în 0.31

Privire de aproape în galerie (atinge imaginea), fișe de erou și reguli pe o pagină în trusa de hârtie și un al doilea telefon ca manetă pentru urcare, prin sunet.

### Surse pe module

Fișierul unic se asamblează acum din `src/` (câte un modul pe secțiune, ordinea în `src/ordine.json`). Editezi modulele, apoi rulezi `npm run build`; `npm run check` verifică dacă `COMANDOR.html` corespunde lor, iar `npm test` face întâi această verificare. După o editare directă în `COMANDOR.html`, rulezi `npm run split`.

Build-ul este autonom (Node simplu, nimic din hub la rulare) și pune la loc tot ce mai are nevoie pagina în afară de module, așa că o pagină reconstruită pornește mereu:

- blocul fff-kit comun, ținut în `vendor/fff-kit.html` (ce scrie `fff-kit/build.mjs apply` în pagină). După ce aplici un kit mai nou pe `COMANDOR.html`, rulezi `node scripts/build.js --adopt-kit` ca să iei blocul în `vendor/`, apoi `npm run build`;
- hash-urile SHA-256 ale fiecărui script inline în Content-Security-Policy-ul paginii. `script-src` nu are `'unsafe-inline'`, deci un hash învechit oprește jocul din pornire. `src/00-cap.html` spune doar `script-src 'self'`; hash-urile le adaugă build-ul;
- cheia de cache din `sw.js` (versiunea și SHA-256 al `COMANDOR.html`), ca orice republicare a jocului să fie observată și să apară bara „versiune nouă”;
- ștampila de integritate din blocul `fff-info` și din `app.json` (SHA-256, dimensiune, rezumatul CSP, versiune, dată, plus scorurile și excepțiile din `fff.config.json`). Câmpurile de analiză statică din `app.json` (gazde de rețea, permisiuni, chei de stocare) vin de la ultima rulare `fff-kit info` și nu se recalculează;
- `npm run check` pică și spune ce s-a învechit: modulele, blocul kit, hash-urile CSP sau ștampila. Metele cu versiunea și data stau în `src/00-cap.html`.

## Nou în 0.30

Începutul lasă acum urme în seară: firea lui Varkas și datoriile lui, cealaltă parte a firului, cronica celor treizeci de ani, amintirile din celulă, limpezimea sălii (camera), urcarea în doi sau cu suflul sălii (microfon), locuitori cu trup strunjit din genom, ruinele prologului în ținutul de afară, firul ca unealtă, modul cu ochii închiși, cu voce și sunet stereo, și galeriile moștenite.

## Nou în 0.29

Începutul, completat: locuitorii mănâncă, întâmplări în galerie cu alegeri, schimb, hartă mică pe potecă, cer și spori în scenele 3D. Ritm măsurat cu un bot care apasă o dată pe secundă: cam 7–8 minute până la un Clopot gata de urcare.

## Nou în 0.28

Jocul începe acum cu **Începutul**, un prolog original în cinci etape, cu scene 3D desenate pe canvas (celula, galeria tăcută, poteca, Clopotul, urcarea). Celelalte file se deschid pe măsură ce înaintezi; un buton sare peste el și deschide tot. Seara care se joacă singură parcurge acum labirinturile adevărate.

## Nou în 0.27

Ecrane înguste pe roluri (DM, jucător, public), lesa care se aude în coloana sonoră, arborele cartelor (codurile CRT2 poartă generația și amprenta părintelui), fișe de contact scrise de jucători, seara care se joacă singură (model simplificat, 1 sau 100 de rulări), sisteme deschise pe rând, trusa de hârtie (labirinturi și zar de tipărit), vocea speciei calculată din genom, adâncul care trăiește între sesiuni, așezarea meselor în sală, voturi din public prin sunet și uși care se deschid în doi. Toate cele 1001 nume de specii sunt acum traduse în cele șase limbi suplimentare (încă nerevizuite de vorbitori nativi).

## Nou în 0.18–0.23

- Adâncuri până la nivelul 120, hartă fractală de suprafață și cinci guri de adânc, fiecare cu regula ei.
- Ascensiunea Comandantului: nimeni nu câștigă ucigându-l pe Varkas; cinci deznodăminte se calculează din voturi și din soldații eliberați.
- Consimțământul ca resursă, tratative pe canale, o limbă care se naște la masă, tratative cu trupul.
- Umwelt: șase feluri de a percepe labirintul, după specie.
- Fractalul ca genom: hotărăște stadiul eroului și forma câmpului de luptă.
- Raport între mese prin sunet, coloană sonoră generată, partitura evenimentului ca WAV, figurine de hârtie pliabile.
- Testele sunt în `tests/` (Node 24 sau mai nou, Playwright): `npm install && npm test`.
