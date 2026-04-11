-- =====================================================
-- SERVICE COMMANDES - DONNÉES DE TEST
-- =====================================================

-- Utiliser la base de données appropriée
\c voyage_order_db;

-- Créer les tables (si elles n'existent pas)
CREATE TABLE IF NOT EXISTS orders (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL,
    trajet_id INTEGER NOT NULL,
    number_of_passengers INTEGER NOT NULL,
    class_type VARCHAR(50) NOT NULL,
    total_price DECIMAL(10,2) NOT NULL,
    status VARCHAR(50) DEFAULT 'PENDING',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insérer des commandes de test
INSERT INTO orders (user_id, trajet_id, number_of_passengers, class_type, total_price, status) VALUES
(1, 1, 2, 'STANDARD', 50000.00, 'COMPLETED'),
(1, 3, 1, 'STANDARD', 35000.00, 'COMPLETED'),
(2, 2, 1, 'PREMIUM', 45000.00, 'CONFIRMED'),
(2, 7, 3, 'STANDARD', 165000.00, 'COMPLETED'),
(3, 5, 1, 'STANDARD', 45000.00, 'PENDING'),
(3, 9, 2, 'STANDARD', 50000.00, 'COMPLETED'),
(4, 4, 1, 'STANDARD', 38000.00, 'CONFIRMED'),
(4, 6, 1, 'BUSINESS', 72000.00, 'COMPLETED'),
(1, 8, 1, 'PREMIUM', 85000.00, 'COMPLETED'),
(2, 10, 2, 'STANDARD', 70000.00, 'PENDING')
ON CONFLICT DO NOTHING;

-- Afficher les commandes créées
SELECT o.id, o.user_id, o.trajet_id, o.number_of_passengers as passengers,
       o.class_type, o.total_price as price,
       CASE
         WHEN o.status = 'PENDING' THEN '⏳ En attente'
         WHEN o.status = 'CONFIRMED' THEN '✅ Confirmée'
         WHEN o.status = 'COMPLETED' THEN '🏁 Terminée'
         WHEN o.status = 'CANCELLED' THEN '❌ Annulée'
       END as status,
       TO_CHAR(o.created_at, 'DD/MM/YYYY HH24:MI') as created
FROM orders o
ORDER BY o.created_at DESC;

-- Statistiques des commandes
SELECT
    status,
    COUNT(*) as count,
    SUM(total_price) as total_amount,
    ROUND(AVG(total_price), 2) as avg_amount
FROM orders
GROUP BY status
ORDER BY count DESC;

-- Total général
SELECT
    COUNT(*) as total_orders,
    SUM(total_price) as total_revenue,
    ROUND(AVG(total_price), 2) as avg_order_value,
    SUM(number_of_passengers) as total_passengers
FROM orders;

\echo '====================================================='
\echo 'DONNÉES COMMANDES CRÉÉES AVEC SUCCÈS !'
\echo '====================================================='