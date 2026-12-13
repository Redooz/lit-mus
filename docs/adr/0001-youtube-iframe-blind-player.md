# 1. Lecteur YouTube IFrame masqué pour l'écoute à l'aveugle

Les **Extraits** sont lus directement depuis les vidéos de la playlist YouTube du cours via l'API YouTube IFrame embarquée dans un lecteur visuellement masqué, piloté uniquement par des contrôles personnalisés (lecture, pause, progression, limite d'écoutes).

## Considered Options

- **Lecteur YouTube IFrame masqué (choisi)** : fonctionne dans une SPA statique sur GitHub Pages sans backend ni hébergement de fichiers audio, tout en cachant le titre et la miniature YouTube. Les 20 vidéos de la playlist ont été vérifiées intégrables (`playableInEmbed=true`).
- **Fichiers audio auto-hébergés (MP3/OGG)** : offrirait un contrôle audio natif hors-ligne et sans latence YouTube, mais imposerait l'extraction, l'hébergement et la redistribution de 20 enregistrements protégés par le droit d'auteur dans un dépôt public.
- **Lecteur YouTube visible flouté** : plus simple à intégrer, mais laisse un risque de fuite visuelle (infobulles, boutons « Regarder sur YouTube », suggestions).

## Consequences

- L'application nécessite une connexion Internet pour lire les vidéos et dépend du maintien en ligne et de l'autorisation d'intégration de ces 20 vidéos YouTube.
- En **Mode Simulation**, les contrôles natifs YouTube doivent rester inaccessibles (superposition bloquante / conteneur masqué) pour empêcher l'utilisateur de voir le titre ou de contourner la limite d'écoutes.
- Le titre peut aussi apparaître dans la surface média du système (contrôles de lecture du navigateur ou du téléphone), que l'iframe YouTube alimente automatiquement. Cette fuite est acceptée : elle ne permet pas de contourner l'écoute, seulement de voir le titre pendant la lecture.
- Le masquage est une garantie d'usage, pas de sécurité : les identifiants vidéo et les titres du **Répertoire** sont présents dans le bundle JavaScript statique et dans l'URL de l'iframe. Une personne qui ouvre les outils de développement peut toujours retrouver l'œuvre ; l'application ne doit donc pas fonder une note d'examen ou une quelconque intégrité sur ce masquage.
