# Appels API nécessaires

Le contrat OpenAPI est absent du dépôt. Les opérations ci-dessous sont des besoins fonctionnels à ajouter au contrat, pas des endpoints implémentés ou supposés.

## Acheteur

- Lister et rechercher les événements publiés
- Lire le détail d’un événement et ses disponibilités
- Lire les pass disponibles, leurs prix et leur capacité restante
- Démarrer une réservation avec un pass et une quantité
- Lire la date d’expiration d’une réservation
- Identifier l’acheteur par SMS ou e-mail
- Envoyer et vérifier un code de connexion
- Enregistrer les participants d’une réservation
- Lire les billets d’une réservation
- Lister les billets de l’acheteur connecté

## Paiement, phase suivante

- Démarrer un paiement Mobile Money ou carte
- Lire le statut d’un paiement en attente
- Afficher un résultat confirmé, refusé ou expiré

## Organisateur

- Identifier l’organisateur par SMS ou e-mail
- Créer un brouillon d’événement
- Modifier le type et les détails d’un événement
- Créer et modifier les pass et leurs prix
- Lire le récapitulatif puis publier l’événement
- Lire les indicateurs et les ventes d’un événement
- Valider un billet à partir de son contenu QR

## Informations attendues dans le contrat

Avant de brancher le client généré et MSW, le contrat doit préciser au minimum :

- les chemins, méthodes, paramètres et codes d’erreur de chaque opération ;
- les schémas d’événement, pass, réservation, participant, paiement et billet ;
- la représentation monétaire en FCFA ;
- la date serveur de début et d’expiration d’une réservation ;
- la règle de quantité d’un pass Duo et l’association aux deux participants ;
- le contenu opaque à transmettre lors d’un scan, sans exposer de donnée sensible ;
- la stratégie d’authentification et de renouvellement de session ;
- les règles de pagination et de filtrage.
