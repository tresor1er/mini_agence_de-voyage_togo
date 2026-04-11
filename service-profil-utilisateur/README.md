# Service de Profil Utilisateur (User Profile Service)

## 🎯 Rôle
Stocke et gère les profils utilisateurs, préférences et moyens de paiement.

## 📋 Fonctionnalités
- Créer et mettre à jour le profil utilisateur
- Gérer les préférences (classe de voyage préférée)
- Stocker les itinéraires favoris
- Enregistrer le moyen de paiement

## 🔗 Endpoints API
- `POST /api/profiles` - Créer/mettre à jour un profil
- `GET /api/profiles/user/{userId}` - Récupérer le profil d'un utilisateur

## 💾 Base de données
- Port: `8087`
- DB: `userprofiledb`
- Table: `user_profile`

## 📦 Entités
- `UserProfile` - Profil complet d'un utilisateur

## 👤 Informations du profil
- Nom complet
- Email
- Téléphone
- Classe de voyage préférée
- Itinéraires favoris
- Moyen de paiement
