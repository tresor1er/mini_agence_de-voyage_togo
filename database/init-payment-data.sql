-- =====================================================
-- SERVICE PAIEMENT - DONNÉES DE TEST
-- =====================================================

-- Utiliser la base de données appropriée
\c voyage_payment_db;

-- Créer les tables (si elles n'existent pas)
CREATE TABLE IF NOT EXISTS payments (
    id SERIAL PRIMARY KEY,
    order_id INTEGER NOT NULL UNIQUE,
    user_id INTEGER NOT NULL,
    amount DECIMAL(10,2) NOT NULL,
    currency VARCHAR(3) DEFAULT 'XOF',
    payment_method VARCHAR(50) NOT NULL, -- CARD, MOBILE, CASH, BANK_TRANSFER
    payment_status VARCHAR(50) DEFAULT 'PENDING', -- PENDING, COMPLETED, FAILED, REFUNDED
    transaction_id VARCHAR(255) UNIQUE,
    payment_date TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insérer des paiements de test
INSERT INTO payments (order_id, user_id, amount, payment_method, payment_status, transaction_id, payment_date) VALUES
(1, 1, 50000.00, 'CARD', 'COMPLETED', 'TXN_20241215_001', '2024-12-15 10:02:00'),
(2, 1, 35000.00, 'MOBILE', 'COMPLETED', 'TXN_20241216_002', '2024-12-16 14:32:00'),
(3, 2, 45000.00, 'CARD', 'COMPLETED', 'TXN_20241217_003', '2024-12-17 09:18:00'),
(4, 2, 165000.00, 'BANK_TRANSFER', 'COMPLETED', 'TXN_20241217_004', '2024-12-17 16:47:00'),
(5, 3, 45000.00, 'MOBILE', 'PENDING', NULL, NULL),
(6, 3, 50000.00, 'CARD', 'COMPLETED', 'TXN_20241218_005', '2024-12-18 13:12:00'),
(7, 4, 38000.00, 'CASH', 'COMPLETED', 'TXN_20241219_006', '2024-12-19 08:32:00'),
(8, 4, 72000.00, 'CARD', 'COMPLETED', 'TXN_20241219_007', '2024-12-19 15:47:00'),
(9, 1, 85000.00, 'CARD', 'COMPLETED', 'TXN_20241220_008', '2024-12-20 12:02:00'),
(10, 2, 70000.00, 'MOBILE', 'FAILED', 'TXN_20241220_009', '2024-12-20 17:32:00')
ON CONFLICT (order_id) DO NOTHING;

-- Afficher les paiements
SELECT p.id, p.order_id, p.user_id, p.amount,
       p.currency,
       CASE
         WHEN p.payment_method = 'CARD' THEN '💳 Carte'
         WHEN p.payment_method = 'MOBILE' THEN '📱 Mobile'
         WHEN p.payment_method = 'CASH' THEN '💵 Espèces'
         WHEN p.payment_method = 'BANK_TRANSFER' THEN '🏦 Virement'
       END as payment_method,
       CASE
         WHEN p.payment_status = 'PENDING' THEN '⏳ En attente'
         WHEN p.payment_status = 'COMPLETED' THEN '✅ Réussi'
         WHEN p.payment_status = 'FAILED' THEN '❌ Échec'
         WHEN p.payment_status = 'REFUNDED' THEN '↩️ Remboursé'
       END as status,
       p.transaction_id,
       TO_CHAR(p.payment_date, 'DD/MM/YYYY HH24:MI') as payment_date
FROM payments p
ORDER BY p.payment_date DESC NULLS LAST;

-- Statistiques des paiements
SELECT
    payment_method,
    payment_status,
    COUNT(*) as count,
    SUM(amount) as total_amount,
    ROUND(AVG(amount), 2) as avg_amount
FROM payments
GROUP BY payment_method, payment_status
ORDER BY payment_method, payment_status;

-- Résumé général des paiements
SELECT
    COUNT(*) as total_payments,
    SUM(CASE WHEN payment_status = 'COMPLETED' THEN amount ELSE 0 END) as total_successful,
    SUM(CASE WHEN payment_status = 'PENDING' THEN amount ELSE 0 END) as total_pending,
    SUM(CASE WHEN payment_status = 'FAILED' THEN amount ELSE 0 END) as total_failed,
    ROUND(AVG(amount), 2) as avg_payment_amount,
    SUM(CASE WHEN payment_status = 'COMPLETED' THEN 1 ELSE 0 END)::decimal /
    NULLIF(COUNT(*), 0) * 100 as success_rate_percent
FROM payments;

-- Paiements par méthode
SELECT
    payment_method,
    COUNT(*) as total_count,
    SUM(CASE WHEN payment_status = 'COMPLETED' THEN 1 ELSE 0 END) as successful_count,
    ROUND(
        SUM(CASE WHEN payment_status = 'COMPLETED' THEN 1 ELSE 0 END)::decimal /
        NULLIF(COUNT(*), 0) * 100, 1
    ) as success_rate_percent,
    SUM(CASE WHEN payment_status = 'COMPLETED' THEN amount ELSE 0 END) as successful_amount
FROM payments
GROUP BY payment_method
ORDER BY successful_amount DESC;

\echo '====================================================='
\echo 'DONNÉES PAIEMENT CRÉÉES AVEC SUCCÈS !'
\echo '====================================================='