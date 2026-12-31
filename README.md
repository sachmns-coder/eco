# Mon budget

Un site pour suivre ses dépenses et ne pas dépasser son budget du mois.

**Site :** https://sachmns-coder.github.io/eco/

- Limite de dépenses par jour, recalculée selon ce qui reste
- Test « Je peux l'acheter ? »
- Dépenses habituelles à noter en un appui, et liste d'envies avec 2 jours de réflexion
- Plus de 70 défis avec points et niveaux, et un bilan chaque mois
- S'installe comme une appli sur téléphone et s'ouvre sans réseau
- Catégories, graphiques, historique des mois et objectif d'économies
- Mêmes données sur tous les appareils, avec la connexion Google

## Fichiers

- `index.html` : tout le site
- `manifest.webmanifest`, `sw.js` et `icone-*.png` : l'installation sur téléphone et l'ouverture sans réseau
- `firestore.rules` : les règles de sécurité de la base Firebase. Chaque personne n'accède qu'à ses propres données. Si tu modifies ce fichier, recopie-le dans Firebase > Firestore > Règles.
