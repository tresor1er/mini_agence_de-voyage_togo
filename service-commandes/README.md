# Service de Commandes (Order Service)

## 🎯 Rôle
Orchestre la création et le suivi des réservations de trajets.

## 📋 Fonctionnalités
- Création de commandes de réservation
- Suivi du statut des commandes (PENDING → CONFIRMED → CANCELED)
- Historique des commandes par utilisateur
- Calcul du prix total

## 🔗 Endpoints API
- `POST /api/orders` - Créer une nouvelle commande
- `GET /api/orders/user/{userId}` - Récupérer les commandes d'un utilisateur
- `PUT /api/orders/{orderId}/status/{status}` - Mettre à jour le statut

## 💾 Base de données
- Port: `8085`
- DB: `orderdb`
- Table: `reservation_order`

## 📦 Entités
- `ReservationOrder` - Commande de réservation avec statut
- `OrderStatus` - Enum: PENDING, CONFIRMED, CANCELED

## 📊 Cycle de vie
PENDING (créée) → CONFIRMED (paiement ok) → CANCELED (annulation)
