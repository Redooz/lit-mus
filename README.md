# Littérature musicale — Révision d'écoutes (LM1)

**Application en ligne : [https://redooz.github.io/lit-mus/](https://redooz.github.io/lit-mus/)**

Application web d'entraînement à la reconnaissance auditive des 20 œuvres de la playlist d'examen du cours **Littérature musicale 1** (LM1, A26).

L'interface est entièrement en français et s'adresse à une étudiante du cours : elle réécoute des extraits à l'aveugle, puis répond à trois questions d'écoute — identifier l'œuvre, son époque et sa catégorie stylistique.

## Modes

- **Mode Pratique** — écoute libre avec réécoute illimitée, correction immédiate et mini-fiche pédagogique.
- **Mode Simulation** — épreuve paramétrable proche des conditions d'examen, notée sur 3 points par extrait, avec bilan final.
- **Théorie** — 18 fiches alignées sur le guide d'examen (époques, courants, notions transversales) et un quiz de 60 questions avec correction immédiate et meilleurs scores locaux.
- **Répertoire** — consultation et écoute libre des 20 œuvres et de leurs mini-fiches.

## Documentation

- [GLOSSARY.md](GLOSSARY.md) — vocabulaire du domaine (œuvre, extrait, époque, catégorie stylistique…).
- [docs/adr/0001](docs/adr/0001-youtube-iframe-blind-player.md) — lecteur YouTube IFrame masqué pour l'écoute à l'aveugle.
- [docs/adr/0002](docs/adr/0002-curated-static-repertoire.md) — répertoire curaté statique plutôt que chargement dynamique.
- [docs/adr/0003](docs/adr/0003-cinq-epoques.md) — cinq époques alignées sur le guide d'examen.
- [docs/adr/0004](docs/adr/0004-theorie-statique-scores-locaux.md) — théorie statique et scores locaux.

## Stack

Vite + React + TypeScript + Tailwind CSS, déployée en site statique sur GitHub Pages.
