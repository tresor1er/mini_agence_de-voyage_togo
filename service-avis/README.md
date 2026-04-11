# Service d'Avis (Review Service)

## 🎯 Rôle
Permet aux voyageurs de laisser des avis et des notes sur les trajets et compagnies.

## 📋 Fonctionnalités
- Créer des avis avec note et commentaire
- Récupérer les avis d'un trajet
- Moyenne des notes pour évaluation de la compagnie

## 🔗 Endpoints API
- `POST /api/reviews` - Créer un nouvel avis
- `GET /api/reviews/trajet/{trajetId}` - Récupérer tous les avis d'un trajet

## 💾 Base de données
- Port: `8088`
- DB: `reviewdb`
- Table: `review`

## 📦 Entités
- `Review` - Avis avec note (1-5 étoiles) et commentaire

## ⭐ Structure d'un avis
- Note (1-5)
- Commentaire libre
- Auteur (userId)
- Trajet concerné
- Date de création
