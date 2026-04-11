# Service de Tarification (Pricing Service)

## 🎯 Rôle
Calcule les tarifs dynamiquement selon la classe, la date et les promotions.

## 📋 Fonctionnalités
- Calcul des prix selon la classe de voyages (Standard, Business, Premium)
- Application des réductions promotionnelles
- Gestion des codes de réduction avec validité temporelle

## 🔗 Endpoints API
- `POST /api/pricing/calculate` - Calculer le prix final

## 💾 Base de données
- Port: `8084`
- DB: `pricingdb`
- Table: `promotion`

## 📦 Entités
- `Promotion` - Code promo avec taux de réduction et dates de validité

## 📊 Exemple de calcul
Base: 25000 CFA → Business (+30%) → Promo (-15%) = 21675 CFA
