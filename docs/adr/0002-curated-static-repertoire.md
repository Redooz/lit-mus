# 2. Répertoire curaté statique plutôt que chargement dynamique de la playlist

Le **Répertoire** des 20 **Œuvres** (identifiants YouTube, titres français normalisés, **Époque**, **Catégorie stylistique**, **Plages d'écoute** et repères issus des notes de cours) est défini dans un jeu de données statique versionné dans le dépôt, sans appel à l'API YouTube Data au runtime.

## Considered Options

- **Jeu de données statique curaté (choisi)** : fonctionne sans clé d'API ni backend sur GitHub Pages, garantit des titres et catégories en français fidèles aux notes de cours (au lieu des titres YouTube hétérogènes qui divulgâcheraient la réponse) et permet de définir une **Plage d'écoute** évitant applaudissements et silences.
- **Chargement dynamique via l'API YouTube Playlist** : permettrait de refléter automatiquement des ajouts à la playlist, mais exposerait une clé API côté client et n'apporterait ni l'**Époque**, ni la **Catégorie stylistique**, ni les repères d'écoute du cours.

## Consequences

- Toute modification de la playlist par le professeur ou ajustement d'une classification (ex. reclasser une **Œuvre** d'**Époque**) demande une simple mise à jour du fichier de données du répertoire et un redéploiement.
