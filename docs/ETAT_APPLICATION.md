# Rapport d’état de l’application

## 1. Résumé exécutif

**État global : prototype front-end navigable, non prêt pour la production.**

L’application présente désormais les parcours complets acheteur et organisateur sous forme de prototype interactif. Les formulaires, brouillons d’événements, billets et QR sont persistés dans `localStorage`. Aucun appel backend, client généré depuis OpenAPI, mock MSW, mécanisme d’authentification réel, paiement réel ou test automatisé n’est actuellement présent.

Le projet permet donc :

- de présenter et valider l’expérience visuelle ;
- de parcourir une démonstration du catalogue au paiement puis au billet ;
- de saisir les participants et générer deux QR pour un pass Duo ;
- de créer et publier localement un événement ;
- de présenter un tableau de ventes et une simulation de scan ;
- de commencer la construction des écrans avec des composants et tokens partagés.

Le projet ne permet pas encore :

- d’effectuer une réservation persistante côté serveur ;
- de recevoir réellement un code par SMS ou e-mail ;
- de publier un événement sur le backend ;
- de débiter réellement un compte Mobile Money ou une carte ;
- de scanner réellement un QR avec la caméra ;
- de fonctionner comme une PWA installable et fiable hors ligne ;
- de garantir les parcours par des tests automatisés.

## 2. Périmètre technique actuel

### Socle installé

| Élément        | État         | Détail                                                                               |
| -------------- | ------------ | ------------------------------------------------------------------------------------ |
| React          | Présent      | React 19                                                                             |
| TypeScript     | Présent      | TypeScript 5.7 en mode strict                                                        |
| Vite           | Présent      | Vite 8                                                                               |
| Tailwind CSS   | Présent      | Tailwind CSS 4, mais l’interface actuelle utilise principalement du CSS dédié        |
| Routage        | Présent      | React Router 7 en mode Data Router                                                   |
| Icônes         | Présent      | Lucide React                                                                         |
| QR             | Présent      | QR SVG généré côté client avec `qrcode.react`                                        |
| Design system  | Partiel      | Tokens, composants de base et page de documentation disponibles                      |
| Client OpenAPI | Absent       | Aucun fichier `docs/api/openapi.yaml` dans le dépôt                                  |
| MSW            | Absent       | Aucun mock serveur ni handler                                                        |
| PWA            | Absent       | Aucun manifest applicatif ni service worker                                          |
| Tests          | Absents      | Aucun test de composant, d’intégration ou end-to-end                                 |
| Backend        | Non connecté | Proxy `/api` configuré vers `http://localhost:8080`, mais aucun appel n’est effectué |

### Organisation réelle du projet

L’application se trouve actuellement à la racine du dépôt et non dans un sous-dossier `frontend/`.

```text
src/
├── App.tsx
├── app/
│   └── routes.tsx
├── design-system/
│   ├── components.tsx
│   ├── DesignSystemPage.tsx
│   ├── design-system.css
│   ├── showcase.css
│   └── tokens.css
├── index.css
└── main.tsx
```

## 3. Routes disponibles

| Route                                 | Écran                          | Nature actuelle                                                |
| ------------------------------------- | ------------------------------ | -------------------------------------------------------------- |
| `/`                                   | Catalogue                      | Démonstration locale avec recherche côté navigateur            |
| `/connexion` | Connexion | Session locale sans stockage du mot de passe |
| `/inscription` | Inscription | Profil local et validation des champs |
| `/compte` | Compte | Profil, accès aux billets et déconnexion |
| `/evenements/:eventId`                | Détail événement               | Charge un événement de démonstration ou publié localement      |
| `/reservation/pass`                   | Choix du pass                  | Solo ou Duo, conservé localement                               |
| `/reservation/connexion`              | Coordonnée acheteur            | Téléphone ou e-mail conservé localement                        |
| `/reservation/participants`           | Participants                   | Un ou deux noms selon le pass                                  |
| `/reservation/paiement`               | Paiement                       | Simulation MTN, Orange ou carte avec quatre résultats visibles |
| `/reservation/:reservationId/billets` | Billets avec QR                | Un ou deux QR générés selon le pass                            |
| `/mes-billets`                        | Mes billets                    | Relit les billets stockés dans le navigateur                   |
| `/organisateur`                       | Tableau des ventes             | Indicateurs simulés et événements locaux                       |
| `/organisateur/evenements/nouveau/*`  | Création événement             | Assistant complet avec publication locale                      |
| `/organisateur/scanner`               | Scanner                        | Saisie et validation simulée d’un code                         |
| `/design-system`                      | Documentation du design system | Fonctionnelle                                                  |
| Toute autre route                     | Page introuvable               | Fonctionnelle                                                  |

## 4. État du parcours organisateur

| Écran demandé         | État                 | Observation                                             |
| --------------------- | -------------------- | ------------------------------------------------------- |
| O1 Accueil            | Prototype interactif | Tableau de bord et événements créés localement          |
| O2 Connexion par code | Prototype partiel    | Coordonnée saisie localement, aucun code réel           |
| O3 Type d’événement   | Prototype interactif | Quatre types sélectionnables                            |
| O5 Détails            | Prototype interactif | Formulaire persistant localement                        |
| O6 Pass et prix       | Prototype interactif | Prix Solo, Duo et capacité                              |
| O7 Récapitulatif      | Prototype interactif | Aperçu avant publication                                |
| O8 Confirmation       | Prototype interactif | Publication dans le catalogue local                     |
| O9 Tableau des ventes | Prototype visuel     | Chiffres et commandes encore simulés                    |
| O10 Scanner           | Simulation visuelle  | Pas d’accès caméra, de décodage QR ou de validation API |

## 5. État du parcours acheteur

| Écran demandé           | État                  | Observation                                               |
| ----------------------- | --------------------- | --------------------------------------------------------- |
| B1 Catalogue            | Prototype fonctionnel | Recherche locale, état vide et événement complet visibles |
| B2 Page événement       | Prototype fonctionnel | Contenu fixe, pas de chargement par identifiant           |
| B3 Choix du pass        | Prototype fonctionnel | Choix Solo/Duo local et calcul visuel du total            |
| B4 Connexion            | Prototype interactif  | Téléphone ou e-mail stocké localement                     |
| B5 Participants         | Prototype interactif  | Un ou deux noms selon le pass                             |
| B6 Paiement             | Simulation complète   | Choix MTN, Orange ou carte, sans débit réel               |
| B7 Résultat du paiement | Simulation complète   | En attente, confirmé, refusé et expiré                    |
| B8 Billets avec QR      | Prototype interactif  | Un QR par participant, persisté localement                |
| B9 Mes billets          | Prototype interactif  | Relit les QR du navigateur, sans compte serveur           |

## 6. Conformité aux comportements demandés

| Comportement                        | État                     | Limite actuelle                                                                                                         |
| ----------------------------------- | ------------------------ | ----------------------------------------------------------------------------------------------------------------------- |
| Compte à rebours de 10 minutes      | Partiel                  | Démarre au chargement de la page billet, pas au moment réel de la réservation ; il n’est pas basé sur une heure serveur |
| Chargement                          | Design system uniquement | Le composant existe dans la documentation, mais les écrans métier ne l’utilisent pas                                    |
| État vide                           | Partiel                  | Présent pour la recherche du catalogue                                                                                  |
| Erreur                              | Design system uniquement | Aucun échec API réel n’est géré                                                                                         |
| Événement complet                   | Présent visuellement     | Un événement est marqué « Complet », mais la navigation reste possible                                                  |
| Paiement en attente                 | Présent en simulation    | Écran « Validez sur votre téléphone » sans fournisseur réel                                                             |
| Paiement refusé, expiré ou confirmé | Présent en simulation    | Résultat choisi explicitement dans la démo                                                                              |
| Pass Duo avec deux noms             | Présent localement       | Deux champs persistés dans le navigateur                                                                                |
| Pass Duo avec deux QR               | Présent localement       | Deux valeurs QR distinctes après confirmation                                                                           |
| QR disponible hors ligne            | Partiel                  | Valeur persistée dans `localStorage`, mais l’application elle-même n’est pas encore mise en cache par une PWA           |
| Protection contre le double envoi   | Partiel                  | Le bouton Réserver est désactivé après le premier clic ; les autres futures actions ne sont pas encore couvertes        |
| Réseau instable                     | Non implémenté           | Aucun retry, cache, mode dégradé ou synchronisation différée                                                            |

## 7. Design system

### Éléments disponibles

- tokens de couleur sémantiques ;
- thèmes clair et sombre ;
- familles typographiques et échelle de texte ;
- échelle d’espacement ;
- rayons et élévations ;
- boutons et liens d’action ;
- badges ;
- cartes ;
- champs texte ;
- titres et textes ;
- états chargement, vide, erreur, hors ligne et succès ;
- verrou de marque Korapass ;
- page de documentation à `/design-system`.

### Niveau d’adoption

Le design system est disponible mais n’est pas encore la seule source de composants de l’application. Les écrans historiques utilisent encore des éléments HTML et classes CSS propres. Les anciens tokens ont été reliés aux nouveaux tokens par des alias afin d’éviter une régression visuelle pendant la migration.

## 8. Données et API

### Situation actuelle

- aucun contrat OpenAPI n’est présent ;
- aucun client TypeScript n’est généré ;
- aucune requête HTTP n’est exécutée ;
- les données de démonstration sont persistées uniquement dans `localStorage` ;
- une session de démonstration protège les routes côté interface ;
- aucun mot de passe n’est conservé dans `localStorage` ;
- aucune authentification sécurisée côté serveur n’est encore présente ;
- aucun mock MSW n’est présent ;
- les événements, ventes, utilisateurs et QR restent des données locales de démonstration.

Le fichier [`API_CALLS.md`](./API_CALLS.md) documente les opérations attendues sans inventer leurs chemins, méthodes ou schémas.

### Blocage contractuel

Le développement des intégrations doit rester bloqué jusqu’à la fourniture de `docs/api/openapi.yaml` ou la validation explicite d’un nouveau contrat. Ce contrat doit notamment couvrir :

- événements et pass ;
- réservation et date d’expiration serveur ;
- connexion par code ;
- participants ;
- billets et QR ;
- statistiques organisateur ;
- validation au scan ;
- paiement Mobile Money et carte dans la phase suivante.

## 9. Qualité, accessibilité et performance

### Points positifs

- compilation TypeScript et Vite fonctionnelle ;
- navigation clavier partiellement prise en charge avec un focus visible ;
- champs documentés dans le design system avec labels, aide et erreur ;
- zones tactiles principales d’au moins 44 px ;
- mise en page mobile-first et adaptations pour écrans plus larges ;
- prise en charge de `prefers-reduced-motion` ;
- thèmes clair et sombre disponibles.

### Limites

- aucun audit automatisé d’accessibilité ;
- aucun test avec lecteur d’écran ;
- aucun test aux largeurs cibles ;
- aucun test sur appareil mobile réel ;
- aucune vérification de la caméra ;
- aucun test hors ligne réel ;
- bundle JavaScript principal supérieur à 500 kB selon l’avertissement Vite ;
- plusieurs écrans sont regroupés dans un seul fichier `routes.tsx`, ce qui limitera la maintenabilité ;
- les routes ne sont pas chargées à la demande.

## 10. Tests et validation

### État actuel

Aucune infrastructure de test n’est installée :

- pas de Vitest ;
- pas de React Testing Library ;
- pas de Playwright ou Cypress ;
- pas de tests de composants ;
- pas de tests des états chargement, vide, erreur et complet ;
- pas de tests d’accessibilité automatisés.

### Vérification disponible

La seule validation automatisée actuellement disponible est :

```bash
pnpm build
```

Elle vérifie la compilation TypeScript et la génération du bundle de production, mais pas le comportement utilisateur.

## 11. Risques principaux

1. **Contrat API absent** : les écrans ne peuvent pas être reliés au backend sans inventer des formats.
2. **Fausse impression de complétude** : les ventes, billets et scans semblent fonctionnels, mais sont simulés.
3. **Hors ligne non garanti** : l’affichage du QR n’est pas soutenu par une vraie stratégie PWA.
4. **Sécurité non définie** : authentification, session et contenu du QR ne sont pas spécifiés.
5. **Réservation non fiable** : le compte à rebours est local et peut être réinitialisé par un rechargement.
6. **Absence de tests** : chaque évolution peut introduire une régression non détectée.
7. **Design system partiellement adopté** : deux styles de construction coexistent encore.

## 12. Prochaines étapes recommandées

### Priorité 1 — Rendre le socle intégrable

1. Fournir ou valider `docs/api/openapi.yaml`.
2. Générer les types et le client API.
3. Installer MSW et créer les réponses à partir des schémas OpenAPI.
4. Installer Vitest et React Testing Library.
5. Ajouter les composants de gestion des états aux écrans métier.

### Priorité 2 — Terminer le parcours gratuit

1. Relier O2 et B4 au service réel d’envoi et de vérification des codes.
2. Relier l’assistant organisateur au contrat API.
3. Remplacer la réservation locale par une expiration serveur.
4. Charger B9 depuis le compte authentifié.
5. Relier O10 à la caméra, au décodage QR et à la validation API.

### Priorité 3 — PWA et résilience réseau

1. Ajouter le manifest et le service worker.
2. Mettre en cache l’interface et les QR déjà chargés.
3. Définir les stratégies de retry et de mode hors ligne.
4. Tester sur réseaux lents et appareils Android courants.

### Priorité 4 — Paiement

Après validation complète du parcours gratuit :

1. choix MTN Mobile Money, Orange Money ou carte ;
2. écran « Validez sur votre téléphone » ;
3. attente contrôlée du résultat ;
4. résultats confirmé, refusé et expiré ;
5. protection contre les doubles soumissions et reprises idempotentes.

## 13. Définition de l’état actuel

Le produit doit être présenté comme :

> **Un prototype d’interface mobile navigable, prêt pour la validation UX et la préparation du contrat API, mais pas encore comme une application de billetterie opérationnelle.**
