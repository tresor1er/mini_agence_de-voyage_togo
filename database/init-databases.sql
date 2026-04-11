-- =====================================================
-- VOYAGETOGO - INITIALISATION DES BASES DE DONNÉES
-- =====================================================
-- Ce script crée toutes les bases de données nécessaires
-- pour l'application VoyageTogo
-- =====================================================

-- Créer les bases de données pour chaque service
CREATE DATABASE IF NOT EXISTS voyage_auth_db;
CREATE DATABASE IF NOT EXISTS voyage_reservation_db;
CREATE DATABASE IF NOT EXISTS voyage_availability_db;
CREATE DATABASE IF NOT EXISTS voyage_pricing_db;
CREATE DATABASE IF NOT EXISTS voyage_order_db;
CREATE DATABASE IF NOT EXISTS voyage_billing_db;
CREATE DATABASE IF NOT EXISTS voyage_profile_db;
CREATE DATABASE IF NOT EXISTS voyage_review_db;
CREATE DATABASE IF NOT EXISTS voyage_support_db;
CREATE DATABASE IF NOT EXISTS voyage_analytics_db;
CREATE DATABASE IF NOT EXISTS voyage_notification_db;
CREATE DATABASE IF NOT EXISTS voyage_payment_db;

-- Créer un utilisateur pour l'application
CREATE USER IF NOT EXISTS voyage_user WITH PASSWORD 'voyage2024';

-- Donner les permissions à l'utilisateur
GRANT ALL PRIVILEGES ON DATABASE voyage_auth_db TO voyage_user;
GRANT ALL PRIVILEGES ON DATABASE voyage_reservation_db TO voyage_user;
GRANT ALL PRIVILEGES ON DATABASE voyage_availability_db TO voyage_user;
GRANT ALL PRIVILEGES ON DATABASE voyage_pricing_db TO voyage_user;
GRANT ALL PRIVILEGES ON DATABASE voyage_order_db TO voyage_user;
GRANT ALL PRIVILEGES ON DATABASE voyage_billing_db TO voyage_user;
GRANT ALL PRIVILEGES ON DATABASE voyage_profile_db TO voyage_user;
GRANT ALL PRIVILEGES ON DATABASE voyage_review_db TO voyage_user;
GRANT ALL PRIVILEGES ON DATABASE voyage_support_db TO voyage_user;
GRANT ALL PRIVILEGES ON DATABASE voyage_analytics_db TO voyage_user;
GRANT ALL PRIVILEGES ON DATABASE voyage_notification_db TO voyage_user;
GRANT ALL PRIVILEGES ON DATABASE voyage_payment_db TO voyage_user;

-- Afficher les bases de données créées
\list

-- Instructions pour la configuration
\echo '====================================================='
\echo 'BASES DE DONNÉES CRÉÉES AVEC SUCCÈS !'
\echo '====================================================='
\echo 'Prochaines étapes :'
\echo '1. Modifier les fichiers application.properties de chaque service'
\echo '2. Exécuter les scripts init-data.sql pour chaque service'
\echo '3. Démarrer les services Spring Boot'
\echo '====================================================='