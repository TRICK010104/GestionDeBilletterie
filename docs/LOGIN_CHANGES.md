# Revue des changements — connexion Korapass

Les marqueurs correspondants sont également présents dans `src/app/routes.tsx` et `src/index.css`.

## Code supprimé

```tsx
// REMOVED: the organizer-only login was replaced by the shared
// /connexion and /inscription flow.
```

L’ancien composant `OrganizerLoginPage` et sa route `/organisateur/connexion` ont été supprimés. Ils
ne géraient ni session, ni inscription, ni accès direct aux routes protégées.

## Code ajouté

<div style="color:#2457F5">
<pre><code>// [ADDED · BLUE] Route-level session guard for every protected screen.
function ProtectedRoutes() {
  // Lit korapass.session.
  // Redirige vers /connexion quand la session est absente.
  // Conserve l’URL initialement demandée.
}

// [ADDED · BLUE] Shared French connection and registration experience.
function AuthAccessPage({ mode }) {
// Valide les champs sans stocker le mot de passe.
// Crée le profil et la session de démonstration.
}

// [ADDED · BLUE] Local account screen and session logout action.
function AccountPage() {
// Affiche le profil local et supprime la session à la déconnexion.
}</code></pre>
</div>

## Routes ajoutées

<div style="color:#2457F5">
<pre><code>/connexion
/inscription
/compte</code></pre>
</div>

Les routes métier existantes ont été déplacées sous `ProtectedRoutes`. L’accueil `/` reste public.

## Styles ajoutés

Le bloc suivant est repéré dans `src/index.css` :

<div style="color:#2457F5">
<pre><code>/* [ADDED · BLUE] Authentication, route guard, and account surfaces. */</code></pre>
</div>

Il couvre les pages d’accès, l’état de vérification de session, le profil, la déconnexion et leurs
adaptations mobile et ordinateur.
