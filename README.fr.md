# COMANDOR

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Русский](README.ru.md) · [Български](README.bg.md) · [Српски](README.sr.md) · [Македонски](README.mk.md) · [Hrvatski](README.hr.md) · [Slovenčina](README.sk.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Ελληνικά](README.el.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Shqip](README.sq.md) · [Հայերեն](README.hy.md) · [ייִדיש](README.yi.md) · [Русиньскый](README.rue.md) · [Rromani ćhib](README.rmy.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

L'Ascension du Commandant — application clean-room, en un seul fichier, hors ligne, pour un événement de jeu sur table à plusieurs tables, avec tournoi de cartes, figurines, labyrinthe à la première personne et batailles tactiques. Toutes les images sont générées par fractales dans le navigateur.

Version : 0.33 · Dernière mise à jour : 2026-12-11

[Page de présentation](index.html) · [Guide](docs/GUIDE.fr.md) · [Historique](CHANGELOG.md)

![](docs/img/2-galeria.jpg)

Pour publier : activez GitHub Pages pour la branche `main`, dossier racine. La page est `index.html` ; le jeu est `COMANDOR.html`.

## Contenu

- Événement : joueurs, Maîtres du jeu, tables automatiques de 4–5, campagne en trois actes avec état commun
- NHI · trans-X : les 1001 intelligences non humaines du catalogue NOMIA, avec les étapes trans-X, uplift et post-X et un atelier d'espèce de style 4X
- Labyrinthe : vue WebGL à la première personne, neuf profondeurs, êtres post-X, clés et portes, secrets, artefacts, armées et batailles sur grille
- Tournoi de cartes : système suisse et Duel des Sceaux jouable contre l'IA
- Figurines et carte : terrain fractal, brouillard de guerre, figurines en papier et médaillon imprimable en 3D (STL)
- Solo : joueurs IA, tables IA et quatre niveaux de difficulté
- 27 langues d'interface : huit sont intégrées au fichier, dix-neuf autres sont des paquets de langue dans `lang/` (traduction automatique, pas encore relue par des locuteurs natifs) ; synchronisation sans serveur entre appareils, par codes texte

## Utilisation

Ouvrez `COMANDOR.html` dans un navigateur récent. Aucune installation, aucun réseau, aucun compte. Les données restent dans le navigateur.

## Clean-room

Histoire, règles, noms, chiffres et graphismes sont originaux. Aucune affiliation avec les auteurs des jeux ayant inspiré une mécanique. Compatible avec des règles de type 5e édition.

## Licence

Apache-2.0 · © 2026 Alexandru-Ionuț Chiuță (Alexio)

COMANDOR est un nom de travail.

## Nouveautés 0.28

Le jeu commence désormais par **Le Début**, un prologue original en cinq étapes, avec des scènes 3D dessinées sur canvas (la cellule, la galerie silencieuse, le sentier, la Cloche, l'ascension). Les autres onglets s'ouvrent à mesure que l'on avance ; un bouton permet de le passer et de tout ouvrir.

## Nouveautés 0.18–0.23

- Profondeurs jusqu'au niveau 120, carte fractale de surface et cinq bouches de l'abîme, chacune avec sa règle.
- L'Ascension du Commandant : personne ne gagne en tuant Varkas ; cinq dénouements sont calculés à partir des votes et des soldats libérés.
- Le consentement comme ressource, pourparlers par canal, une langue qui naît à la table, pourparlers avec le corps.
- Umwelt : six façons de percevoir le labyrinthe, selon l'espèce.
- La fractale comme génome : elle fixe le stade du héros et la forme du champ de bataille.
- Rapport entre tables par le son, bande-son générée, partition de l'événement en WAV, figurines de papier à plier.
- Les tests sont dans `tests/` (Node 24 ou plus récent, Playwright) : `npm install && npm test`.
