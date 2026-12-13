# 4. Théorie statique et scores locaux, sans backend

Le **Guide** et le **Quiz théorique** sont entièrement statiques : 18 **Fiches de théorie** et 60 questions vivent dans des fichiers de données versionnés. Les **Meilleurs scores** sont conservés dans le `localStorage` du navigateur, par **Thème**, avec un bouton de réinitialisation.

## Considered Options

- **Contenu statique + scores locaux (choisi)** : compatible GitHub Pages, aucune clé ni serveur, chargement instantané, et les fiches restent modifiables par simple mise à jour du dépôt.
- **Backend et comptes** : aurait permis une progression multi-appareils, au prix d’une authentification, d’une base de données et d’un hébergement à maintenir pour une seule étudiante.
- **Répétition espacée calculée côté serveur** : plus efficace à long terme, mais hors de portée d’un site statique et inutile avant l’examen.

## Consequences

- Les scores sont liés à l’appareil et au navigateur ; vider les données du site les efface.
- Toute correction de contenu demande un commit et un redéploiement.
- Le **Quiz théorique** peut être pratiqué hors ligne après le premier chargement, à l’exception des extraits YouTube.
