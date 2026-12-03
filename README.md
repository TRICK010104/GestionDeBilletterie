# Gestion de Billetterie

Interface mobile de billetterie en français pour les acheteurs et les organisateurs.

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
- `/evenements/douala-music-night` : détail et choix du pass
- `/reservation/demo/billets` : billet avec QR disponible hors ligne une fois chargé
- `/mes-billets` : billet enregistré
- `/organisateur` : tableau des ventes
- `/organisateur/scanner` : scanner et résultat de validation simulé
- `/design-system` : documentation vivante des tokens, composants et états

## Design system

Le design system Ticketi se trouve dans `src/design-system/` :

- `tokens.css` : couleurs sémantiques, typographie, espaces, rayons, élévations et thèmes ;
- `components.tsx` : boutons, badges, cartes, champs, typographie et états système ;
- `design-system.css` : styles des composants ;
- `DesignSystemPage.tsx` et `showcase.css` : documentation interactive.

Les composants applicatifs doivent utiliser les tokens `--ds-*`. Les anciens noms de variables sont conservés comme alias pendant la migration des écrans existants.

Les données affichées sont uniquement des données de démonstration locales. Elles ne constituent pas un contrat backend.

## API

En développement, les requêtes vers `/api` sont transmises à `http://localhost:8080`.

Le fichier `docs/api/openapi.yaml` n’est pas présent dans le dépôt. La génération du client et les handlers MSW restent donc volontairement bloqués. Voir [`docs/API_CALLS.md`](docs/API_CALLS.md) pour le contrat à valider avant intégration.
