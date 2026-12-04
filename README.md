# Pan Talents — maquette du futur SI de recrutement

Maquette cliquable du système d'information de recrutement **Pan Talents** : étude de cas « RH 2.0 », EP-704E Spécification de Systèmes d'Information, Polytech Marseille. Elle sert d'exemple d'interfaces graphiques pour la question II.f.

Site statique (HTML/CSS/JS, sans dépendance). Les données sont fictives et restent dans le navigateur (localStorage). « Réinitialiser la démo » (menu du compte, en haut à droite) remet tout à zéro.

## Comptes de démonstration

Chaque personne se connecte à son propre espace. Mot de passe commun : `demo`. Sur l'écran de connexion, un clic sur un compte remplit le formulaire.

| Personne | Rôle | E-mail |
|---|---|---|
| Naela Dubois | Client (Nexa Systems) | n.dubois@nexa-systems.fr |
| Reda Idrissi | Chargé d'affaires | r.idrissi@pan-talents.fr |
| Yasser Benali | Agent de recrutement (exemple pour l'équipe) | y.benali@pan-talents.fr |
| Soufiane Roux | Expert domaine | s.roux@pan-talents.fr |

## Écrans

- **Connexion** : formulaire et comptes de démonstration.
- **Accueil** : salutation, cartes « À faire », chiffres clés, dernières nouvelles.
- **Mes offres** : cartes filtrables (toutes / à faire / en cours / terminées) avec l'avancement.
- **Offre** : en-tête, étapes avec la personne responsable, bloc « À vous de jouer » ou message d'attente, candidatures avec score.
- **Nouvelle offre** (client), **Activité** (historique groupé par jour), **Mon profil**.

## Parcours couvert (nouvelle organisation)

| Étape | Qui | Écran |
|---|---|---|
| 1 | Client | Dépôt d'une offre d'emploi |
| 2 | Chargé d'affaires | Préparation : offre retravaillée en fiche de poste + mots clés (arborescence parent → sous-mots clés), puis affectation automatique à un agent du domaine |
| 3 | Agent de recrutement | Publication sur les plateformes (LinkedIn, Xing, Monster) |
| 4 | Agent de recrutement | Candidatures : extraction quotidienne ; score automatique = nb mots clés pertinents / nb mots clés de la fiche ; clôture quand le nombre est atteint ou la date limite dépassée |
| 5 | Expert domaine | Vérification : correction des mots clés extraits (le score se recalcule) |
| 6 | Agent de recrutement | Sélection au-dessus d'un seuil de score, transmission au chargé d'affaires |
| 7 | Chargé d'affaires | Proposition envoyée au client |
| 8 | Client | Décision : valider toute la liste / valider après suppression / refuser (processus relancé) |

La page Activité trace chaque événement, y compris les réponses envoyées aux candidats.

## Lancer en local

Ouvrir `index.html` dans un navigateur.
