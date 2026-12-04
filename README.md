# Korapass

Interface mobile de billetterie en français pour les acheteurs et les organisateurs.

> L’état détaillé des fonctionnalités, limites et prochaines étapes est disponible dans le [rapport d’état de l’application](docs/ETAT_APPLICATION.md).

## Démarrer

Prérequis : Node.js et pnpm selon `.mise.toml`.

```bash
pnpm install
pnpm dev
```

Dans Figma Make, le serveur de développement est déjà lancé et les modifications sont rechargées automatiquement.

## Vérifier la compilation

```bash
pnpm build
```

## Parcours disponibles

- `/` : catalogue et recherche
- `/connexion` : connexion à la session locale
- `/inscription` : création d’un profil local
- `/compte` : profil, billets, événements et déconnexion
- `/evenements/:eventId` : détail d’un événement
- `/reservation/pass` : choix Solo ou Duo
- `/reservation/connexion` : téléphone ou e-mail
- `/reservation/participants` : saisie des participants
- `/reservation/paiement` : simulation Mobile Money ou carte
- `/reservation/demo/billets` : un ou deux billets avec QR
- `/mes-billets` : billet enregistré
- `/organisateur` : tableau des ventes
- `/organisateur/connexion` : connexion locale de démonstration
- `/organisateur/evenements/nouveau/*` : création guidée d’un événement
- `/organisateur/ventes` : détail des ventes
- `/organisateur/scanner` : scanner et résultat de validation simulé
- `/design-system` : documentation vivante des tokens, composants et états

## Données locales de démonstration

Les formulaires acheteur et organisateur enregistrent automatiquement leur saisie dans `localStorage`.
Un événement publié réapparaît dans le catalogue du même navigateur. Un pass Duo génère deux
participants et deux QR distincts après confirmation locale du paiement.

Ces données ne sont pas envoyées à un serveur et peuvent être supprimées depuis les outils du
navigateur. Les écrans de paiement et de scan indiquent explicitement qu’il s’agit d’une simulation.

## Session locale et routes protégées

Seules les routes `/`, `/connexion` et `/inscription` sont publiques. Les pages métier sont regroupées
sous un garde React Router qui lit `korapass.session` dans `localStorage`.

Lorsqu’une personne sans session ouvre une page protégée, le garde conserve l’URL demandée puis la
redirige vers `/connexion`. Après une connexion ou une inscription valide, la session est créée sans
enregistrer le mot de passe et l’utilisateur revient sur son URL initiale. Sans URL initiale, il arrive
sur `/compte`.

Le bouton « Se déconnecter » de `/compte` supprime uniquement `korapass.session`. Les brouillons et
billets locaux restent disponibles pour une prochaine connexion.

Cette protection organise l’expérience du prototype. Elle ne remplace pas l’authentification et les
autorisations qui devront être appliquées par le backend.

## Design system

Le design system Korapass se trouve dans `src/design-system/` :

- `tokens.css` : couleurs sémantiques, typographie, espaces, rayons, élévations et thèmes ;
- `components.tsx` : boutons, badges, cartes, champs, typographie et états système ;
- `design-system.css` : styles des composants ;
- `DesignSystemPage.tsx` et `showcase.css` : documentation interactive.

Les composants applicatifs doivent utiliser les tokens `--ds-*`. Les anciens noms de variables sont conservés comme alias pendant la migration des écrans existants.

Les données affichées sont uniquement des données de démonstration locales. Elles ne constituent pas un contrat backend.

## API

En développement, les requêtes vers `/api` sont transmises à `http://localhost:8080`.

Le fichier `docs/api/openapi.yaml` n’est pas présent dans le dépôt. La génération du client et les handlers MSW restent donc volontairement bloqués. Voir [`docs/API_CALLS.md`](docs/API_CALLS.md) pour le contrat à valider avant intégration.
