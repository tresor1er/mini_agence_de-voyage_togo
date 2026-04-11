# Service de Facturation (Facturation Service)

## 🎯 Rôle
Génère et gère les factures et reçus de paiement pour chaque commande.

## 📋 Fonctionnalités
- Génération automatique de factures
- Stockage de l'historique des paiements
- Récupération des factures par utilisateur
- Statut de facturation (ISSUED, PAID, PENDING)

## 🔗 Endpoints API
- `POST /api/invoices` - Créer une facture
- `GET /api/invoices/user/{userId}` - Récupérer les factures d'un utilisateur

## 💾 Base de données
- Port: `8086`
- DB: `facturationdb`
- Table: `invoice`

## 📦 Entités
- `Invoice` - Facture avec montant et date d'émission

## 📝 Informations de facture
- ID facture
- Montant TTC
- Date d'émission
- Statut (ISSUED/PAID/PENDING)
