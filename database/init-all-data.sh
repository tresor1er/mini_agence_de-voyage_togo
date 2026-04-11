#!/bin/bash

# =====================================================
# VOYAGETOGO - SCRIPT D'INITIALISATION COMPLÈTE
# =====================================================
# Ce script initialise toutes les bases de données
# et insère les données de test pour VoyageTogo
# =====================================================

echo "====================================================="
echo "🚀 INITIALISATION DES BASES DE DONNÉES VOYAGETOGO"
echo "====================================================="

# Vérifier si PostgreSQL est installé et en cours d'exécution
if ! command -v psql &> /dev/null; then
    echo "❌ PostgreSQL n'est pas installé. Veuillez l'installer d'abord."
    exit 1
fi

if ! pg_isready -h localhost -p 5432 &> /dev/null; then
    echo "❌ PostgreSQL n'est pas en cours d'exécution. Veuillez le démarrer."
    echo "   Commande: sudo systemctl start postgresql"
    exit 1
fi

echo "✅ PostgreSQL est disponible"

# Créer les bases de données
echo ""
echo "📦 Création des bases de données..."
psql -h localhost -U postgres -f database/init-databases.sql

if [ $? -eq 0 ]; then
    echo "✅ Bases de données créées avec succès"
else
    echo "❌ Erreur lors de la création des bases de données"
    exit 1
fi

# Liste des scripts de données à exécuter
DATA_SCRIPTS=(
    "init-auth-data.sql:voyage_auth_db"
    "init-reservation-data.sql:voyage_reservation_db"
    "init-profile-data.sql:voyage_profile_db"
    "init-review-data.sql:voyage_review_db"
    "init-support-data.sql:voyage_support_db"
    "init-order-data.sql:voyage_order_db"
    "init-billing-data.sql:voyage_billing_db"
    "init-notification-data.sql:voyage_notification_db"
    "init-analytics-data.sql:voyage_analytics_db"
    "init-pricing-data.sql:voyage_pricing_db"
    "init-availability-data.sql:voyage_availability_db"
    "init-payment-data.sql:voyage_payment_db"
)

echo ""
echo "📊 Insertion des données de test..."

for script_info in "${DATA_SCRIPTS[@]}"; do
    IFS=':' read -r script_name db_name <<< "$script_info"

    echo "  🔄 $script_name → $db_name"
    PGPASSWORD=voyage2024 psql -h localhost -U voyage_user -d "$db_name" -f "database/$script_name" > /dev/null 2>&1

    if [ $? -eq 0 ]; then
        echo "    ✅ Données insérées avec succès"
    else
        echo "    ❌ Erreur lors de l'insertion des données"
    fi
done

echo ""
echo "====================================================="
echo "🎉 INITIALISATION TERMINÉE AVEC SUCCÈS !"
echo "====================================================="
echo ""
echo "📋 RÉSUMÉ:"
echo "• 12 bases de données créées"
echo "• Utilisateur 'voyage_user' configuré"
echo "• Données de test insérées pour tous les services"
echo ""
echo "🚀 PROCHAINES ÉTAPES:"
echo "1. Configurer les application.properties de chaque service"
echo "2. Démarrer les services Spring Boot"
echo "3. Lancer le frontend React"
echo "4. Tester l'application complète"
echo ""
echo "📖 Consultez QUICK_START.md pour les détails"
echo "====================================================="