# Pan Talents · ATS — maquette du futur SI

Maquette cliquable du système d'information de recrutement **Pan Talents** : étude de cas « RH 2.0 », EP-704E Spécification de Systèmes d'Information, Polytech Marseille. Elle sert d'exemple d'interfaces graphiques pour la question II.f.

Site statique (HTML/CSS/JS, sans dépendance). Les données sont fictives et restent dans le navigateur (localStorage). Le bouton **Réinitialiser** remet la démo à zéro.

## Parcours couvert (nouvelle organisation)

| Étape | Rôle | Écran |
|---|---|---|
| 1 | Compte client | Dépôt d'une offre d'emploi |
| 2 | Chargé d'affaires | Offre retravaillée en fiche de poste + mots clés (arborescence parent → sous-mots clés), puis affectation automatique à un AgR du domaine |
| 3 | Agent de recrutement | Publication sur les plateformes (LinkedIn, Xing, Monster) |
| 4 | Agent de recrutement | Extraction quotidienne des candidatures ; score automatique = nb mots clés pertinents / nb mots clés de la fiche ; clôture quand le nombre est atteint ou la date limite dépassée |
| 5 | Expert Domaine | Correction des mots clés extraits (le score se recalcule) |
| 6 | Agent de recrutement | Sélection au-dessus d'un seuil de score, transmission au ChAf |
| 7 | Chargé d'affaires | Envoi de la proposition au client |
| 8 | Compte client | Valider toute la liste / valider après suppression / refuser (processus relancé) |

Le journal à droite trace chaque événement, y compris les avis envoyés aux candidats.

## Lancer en local

Ouvrir `index.html` dans un navigateur.
