# COMANDOR

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Русский](README.ru.md) · [Български](README.bg.md) · [Српски](README.sr.md) · [Македонски](README.mk.md) · [Hrvatski](README.hr.md) · [Slovenčina](README.sk.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Ελληνικά](README.el.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Shqip](README.sq.md) · [Հայերեն](README.hy.md) · [ייִדיש](README.yi.md) · [Русиньскый](README.rue.md) · [Rromani ćhib](README.rmy.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

La Ascensión del Comandante — aplicación clean-room, en un solo archivo, sin conexión, para un evento de juego de mesa con varias mesas, con torneo de cartas, miniaturas, laberinto en primera persona y batallas tácticas. Todas las imágenes se generan con fractales en el navegador.

Versión: 0.33 · Última actualización: 2026-12-11

[Página de presentación](index.html) · [Guía](docs/GUIDE.es.md) · [Historial](CHANGELOG.md)

![](docs/img/2-galeria.jpg)

Para publicar: activa GitHub Pages para la rama `main`, carpeta raíz. La página es `index.html`; el juego es `COMANDOR.html`.

## Contenido

- Evento: jugadores, Dungeon Masters, mesas automáticas de 4–5, campaña en tres actos con estado común
- NHI · trans-X: las 1001 inteligencias no humanas del catálogo NOMIA, con las etapas trans-X, uplift y post-X y un taller de especie de estilo 4X
- Laberinto: vista WebGL en primera persona, nueve profundidades, seres post-X, llaves y puertas, secretos, artefactos, ejércitos y batallas en cuadrícula
- Torneo de cartas: sistema suizo y Duelo de Sellos jugable contra la IA
- Miniaturas y mapa: terreno fractal, niebla de guerra, miniaturas de papel y medallón imprimible en 3D (STL)
- Un jugador: jugadores IA, mesas IA y cuatro niveles de dificultad
- 27 idiomas de interfaz: ocho van dentro del archivo y otros diecinueve son paquetes de idioma en `lang/` (traducción automática, aún sin revisar por hablantes nativos); sincronización sin servidor entre dispositivos, con códigos de texto

## Uso

Abre `COMANDOR.html` en cualquier navegador moderno. Sin instalación, sin red, sin cuenta. Los datos se quedan en el navegador.

## Clean-room

Historia, reglas, nombres, cifras y gráficos son originales. Sin afiliación con los autores de los juegos que inspiraron alguna mecánica. Compatible con reglas del estilo de la 5.ª edición.

## Licencia

Apache-2.0 · © 2026 Alexandru-Ionuț Chiuță (Alexio)

COMANDOR es un nombre de trabajo.

## Novedades 0.28

El juego empieza ahora con **El Comienzo**, un prólogo original en cinco etapas, con escenas 3D dibujadas en canvas (la celda, la galería silenciosa, el sendero, la Campana, el ascenso). Las demás pestañas se abren a medida que se avanza; un botón lo salta y lo abre todo.

## Novedades 0.18–0.23

- Profundidades hasta el nivel 120, mapa fractal de superficie y cinco bocas de lo hondo, cada una con su regla.
- La Ascensión del Comandante: nadie gana matando a Varkas; cinco desenlaces se calculan a partir de los votos y de los soldados liberados.
- El consentimiento como recurso, parlamento por canal, una lengua que nace en la mesa, parlamento con el cuerpo.
- Umwelt: seis maneras de percibir el laberinto, según la especie.
- El fractal como genoma: decide el estadio del héroe y la forma del campo de batalla.
- Informe entre mesas por sonido, banda sonora generada, partitura del evento en WAV, figuras de papel plegables.
- Las pruebas están en `tests/` (Node 24 o posterior, Playwright): `npm install && npm test`.
