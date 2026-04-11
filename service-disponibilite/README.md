# Service de Disponibilité (Availability Service)

## 🎯 Rôle
Gère la disponibilité des places dans chaque trajet en temps réel.

## 📋 Fonctionnalités
- Vérifier les places disponibles pour un trajet
- Réserver des places et décrémenter le stock
- Gestion du nombre total et restant de sièges

## 🔗 Endpoints API
- `GET /api/availability/{trajetId}` - Vérifier la disponibilité d'un trajet
- `POST /api/availability/reserve` - Réserver des places

## 💾 Base de données
- Port: `8083`
- DB: `availabilitydb`
- Table: `trajet_availability`

## 📦 Entités
- `TrajetAvailability` - Représente la disponibilité d'un trajet
