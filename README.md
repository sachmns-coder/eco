# Mon budget

Un site pour suivre ses dépenses et ne pas dépasser son budget du mois.

**Site :** https://sachmns-coder.github.io/eco/

- Limite de dépenses par jour, recalculée selon ce qui reste
- Test « Je peux l'acheter ? »
- Catégories, graphiques, historique des mois et objectif d'économies
- Mêmes données sur tous les appareils, avec la connexion Google

## Fichiers

- `index.html` : tout le site
- `firestore.rules` : les règles de sécurité de la base Firebase. Chaque personne n'accède qu'à ses propres données. Si tu modifies ce fichier, recopie-le dans Firebase > Firestore > Règles.
