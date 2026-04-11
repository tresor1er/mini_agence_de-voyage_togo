-- =====================================================
-- SERVICE FACTURATION - DONNÉES DE TEST
-- =====================================================

-- Utiliser la base de données appropriée
\c voyage_billing_db;

-- Créer les tables (si elles n'existent pas)
CREATE TABLE IF NOT EXISTS invoices (
    id SERIAL PRIMARY KEY,
    order_id INTEGER NOT NULL UNIQUE,
    invoice_number VARCHAR(50) UNIQUE NOT NULL,
    user_id INTEGER NOT NULL,
    total_amount DECIMAL(10,2) NOT NULL,
    status VARCHAR(50) DEFAULT 'PENDING',
    issued_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    due_date TIMESTAMP DEFAULT (CURRENT_TIMESTAMP + INTERVAL '30 days'),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Fonction pour générer le numéro de facture
CREATE OR REPLACE FUNCTION generate_invoice_number()
RETURNS VARCHAR(50) AS $$
DECLARE
    year_part VARCHAR(4);
    sequence_part VARCHAR(6);
BEGIN
    year_part := TO_CHAR(CURRENT_DATE, 'YYYY');
    -- Simuler une séquence (en production, utiliser une vraie séquence)
    sequence_part := LPAD(CAST((RANDOM() * 999999)::INT AS VARCHAR), 6, '0');
    RETURN 'INV-' || year_part || '-' || sequence_part;
END;
$$ LANGUAGE plpgsql;

-- Insérer des factures de test
INSERT INTO invoices (order_id, invoice_number, user_id, total_amount, status, issued_date, due_date) VALUES
(1, generate_invoice_number(), 1, 50000.00, 'PAID', '2024-12-15 10:00:00', '2025-01-14 10:00:00'),
(2, generate_invoice_number(), 1, 35000.00, 'PAID', '2024-12-16 14:30:00', '2025-01-15 14:30:00'),
(3, generate_invoice_number(), 2, 45000.00, 'PENDING', '2024-12-17 09:15:00', '2025-01-16 09:15:00'),
(4, generate_invoice_number(), 2, 165000.00, 'PAID', '2024-12-17 16:45:00', '2025-01-16 16:45:00'),
(5, generate_invoice_number(), 3, 45000.00, 'PENDING', '2024-12-18 11:20:00', '2025-01-17 11:20:00'),
(6, generate_invoice_number(), 3, 50000.00, 'PAID', '2024-12-18 13:10:00', '2025-01-17 13:10:00'),
(7, generate_invoice_number(), 4, 38000.00, 'PENDING', '2024-12-19 08:30:00', '2025-01-18 08:30:00'),
(8, generate_invoice_number(), 4, 72000.00, 'PAID', '2024-12-19 15:45:00', '2025-01-18 15:45:00'),
(9, generate_invoice_number(), 1, 85000.00, 'PAID', '2024-12-20 12:00:00', '2025-01-19 12:00:00'),
(10, generate_invoice_number(), 2, 70000.00, 'PENDING', '2024-12-20 17:30:00', '2025-01-19 17:30:00')
ON CONFLICT (order_id) DO NOTHING;

-- Afficher les factures créées
SELECT i.id, i.invoice_number, i.order_id, i.user_id,
       i.total_amount as amount,
       CASE
         WHEN i.status = 'PENDING' THEN '⏳ En attente'
         WHEN i.status = 'PAID' THEN '💰 Payée'
         WHEN i.status = 'OVERDUE' THEN '⚠️ En retard'
       END as status,
       TO_CHAR(i.issued_date, 'DD/MM/YYYY') as issued,
       TO_CHAR(i.due_date, 'DD/MM/YYYY') as due_date
FROM invoices i
ORDER BY i.issued_date DESC;

-- Statistiques des factures
SELECT
    status,
    COUNT(*) as count,
    SUM(total_amount) as total_amount,
    ROUND(AVG(total_amount), 2) as avg_amount
FROM invoices
GROUP BY status
ORDER BY count DESC;

-- Total général
SELECT
    COUNT(*) as total_invoices,
    SUM(total_amount) as total_billed,
    ROUND(AVG(total_amount), 2) as avg_invoice,
    SUM(CASE WHEN status = 'PAID' THEN total_amount ELSE 0 END) as total_paid,
    SUM(CASE WHEN status = 'PENDING' THEN total_amount ELSE 0 END) as total_pending
FROM invoices;

\echo '====================================================='
\echo 'DONNÉES FACTURATION CRÉÉES AVEC SUCCÈS !'
\echo '====================================================='