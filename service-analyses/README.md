# Service d'Analytics (Analytics Service)

## 🎯 Rôle
Collecte et analyse les données d'usage pour les tableaux de bord et statistiques.

## 📋 Fonctionnalités
- Enregistrement des événements utilisateur
- Analyse des trajets les plus populaires
- Statistiques de conversion et d'usage
- Logs de tous les mouvements utilisateurs

## 🔗 Endpoints API
- `POST /api/analytics/events` - Enregistrer un événement
- `GET /api/analytics/top-trajets` - Récupérer les trajets les plus demandés

## 💾 Base de données
- Port: `8090`
- DB: `analyticsdb`
- Table: `analytics_event`

## 📦 Entités
- `AnalyticsEvent` - Événement d'utilisation (vue, clic, réservation, etc.)

## 📊 Types d'événements
- `VIEW` - Page visualisée
- `CLICK` - Clic sur un trajet
- `SEARCH` - Recherche effectuée
- `BOOK` - Réservation effectuée
- `CANCEL` - Annulation
