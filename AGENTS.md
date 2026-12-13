# Convention de travail

## Langue

- Toute l'interface, les libellés et le contenu pédagogique sont en **français**.
- Le vocabulaire du domaine est défini dans [GLOSSARY.md](GLOSSARY.md) ; employer ces termes (Œuvre, Extrait, Époque, Catégorie stylistique, Mini-fiche, Mode Pratique, Mode Simulation).
- Les identifiants de code restent en anglais quand ils sont techniques (`useYoutubePlayer`), en français quand ils nomment le domaine (`Oeuvre`, `plageEcoute`).

## Vérification

Avant chaque commit :

```bash
npm run build   # tsc -b && vite build
npm test        # vitest run
```

Les changements de logique unitaire (`src/lib`) passent aussi `npm run mutation` (Stryker, seuil 85 %).

## Décisions

Toute décision d'architecture structurante est consignée dans `docs/adr/` et le vocabulaire partagé dans `GLOSSARY.md`.
