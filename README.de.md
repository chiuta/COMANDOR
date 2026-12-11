# COMANDOR

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Русский](README.ru.md) · [Български](README.bg.md) · [Српски](README.sr.md) · [Македонски](README.mk.md) · [Hrvatski](README.hr.md) · [Slovenčina](README.sk.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Ελληνικά](README.el.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Shqip](README.sq.md) · [Հայերեն](README.hy.md) · [ייִדיש](README.yi.md) · [Русиньскый](README.rue.md) · [Rromani ćhib](README.rmy.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

Der Aufstieg des Kommandanten — eine Clean-Room-Anwendung in einer einzigen Datei, offline, für ein Pen-&-Paper-Ereignis mit mehreren Tischen, mit Kartenturnier, Miniaturen, Labyrinth in der Ich-Perspektive und taktischen Schlachten. Alle Bilder werden im Browser fraktal erzeugt.

Version: 0.33 · Zuletzt aktualisiert: 2026-12-11

[Präsentationsseite](index.html) · [Anleitung](docs/GUIDE.de.md) · [Versionsgeschichte](CHANGELOG.md)

![](docs/img/2-galeria.jpg)

Zum Veröffentlichen: GitHub Pages für den Zweig `main`, Stammordner, aktivieren. Die Seite ist `index.html`; das Spiel ist `COMANDOR.html`.

## Inhalt

- Ereignis: Spieler, Spielleiter, automatische Tische mit 4–5, Kampagne in drei Akten mit gemeinsamem Stand
- NHI · trans-X: die 1001 nichtmenschlichen Intelligenzen des NOMIA-Katalogs, mit den Stufen trans-X, Uplift und post-X und einer Artenwerkstatt im 4X-Stil
- Labyrinth: WebGL-Ansicht in der Ich-Perspektive, neun Tiefen, Post-X-Wesen, Schlüssel und Türen, Geheimnisse, Artefakte, Armeen und Schlachten auf dem Raster
- Kartenturnier: Schweizer System und ein spielbares Duell der Siegel gegen die KI
- Miniaturen und Karte: fraktales Gelände, Nebel des Krieges, Papierminiaturen und ein 3D-druckbares Medaillon (STL)
- Einzelspieler: KI-Spieler, KI-Tische und vier Schwierigkeitsgrade
- 27 Oberflächensprachen: acht sind in die Datei eingebaut, neunzehn weitere sind Sprachpakete in `lang/` (maschinell übersetzt, noch nicht von Muttersprachlern geprüft); serverlose Synchronisierung zwischen Geräten per Textcode

## Verwendung

Öffne `COMANDOR.html` in einem modernen Browser. Keine Installation, kein Netz, kein Konto. Die Daten bleiben im Browser.

## Clean-Room

Geschichte, Regeln, Namen, Zahlen und Grafik sind original. Keine Verbindung zu den Urhebern der Spiele, die eine Mechanik angeregt haben. Kompatibel mit Regeln im Stil der 5. Edition.

## Lizenz

Apache-2.0 · © 2026 Alexandru-Ionuț Chiuță (Alexio)

COMANDOR ist ein Arbeitsname.

## Neu in 0.28

Das Spiel beginnt jetzt mit **Der Anfang**, einem eigenen Prolog in fünf Etappen mit 3D-Szenen auf Canvas (die Zelle, der stille Stollen, der Pfad, die Glocke, der Aufstieg). Die übrigen Reiter öffnen sich mit dem Fortschritt; eine Schaltfläche überspringt ihn und öffnet alles.

## Neu in 0.18–0.23

- Tiefen bis Ebene 120, eine fraktale Oberflächenkarte und fünf Tiefenschlünde, jeder mit eigener Regel.
- Der Aufstieg des Kommandanten: Niemand gewinnt, indem er Varkas tötet; fünf Ausgänge werden aus den Stimmen und den befreiten Soldaten berechnet.
- Zustimmung als Ressource, Verhandeln per Kanal, eine Sprache, die am Tisch entsteht, Verhandeln mit dem Körper.
- Umwelt: sechs Arten, das Labyrinth wahrzunehmen, je nach Art.
- Das Fraktal als Genom: Es bestimmt die Stufe des Helden und die Form des Schlachtfelds.
- Tischbericht per Ton, generierter Soundtrack, Partitur des Ereignisses als WAV, Faltfiguren aus Papier.
- Die Tests liegen in `tests/` (Node 24 oder neuer, Playwright): `npm install && npm test`.
