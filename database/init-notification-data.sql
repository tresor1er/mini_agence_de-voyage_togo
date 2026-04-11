-- =====================================================
-- SERVICE NOTIFICATIONS - DONNÉES DE TEST
-- =====================================================

-- Utiliser la base de données appropriée
\c voyage_notification_db;

-- Créer les tables (si elles n'existent pas)
CREATE TABLE IF NOT EXISTS notifications (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL,
    type VARCHAR(50) NOT NULL, -- EMAIL, SMS
    subject VARCHAR(255),
    message TEXT NOT NULL,
    recipient VARCHAR(255) NOT NULL,
    status VARCHAR(50) DEFAULT 'PENDING', -- PENDING, SENT, FAILED
    sent_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insérer des notifications de test
INSERT INTO notifications (user_id, type, subject, message, recipient, status, sent_at) VALUES
(1, 'EMAIL', 'Confirmation de réservation', 'Votre réservation pour Lomé → Cotonou a été confirmée. Numéro de commande: ORD-001. Montant: 50,000 FCFA.', 'jean.dupont@email.com', 'SENT', '2024-12-15 10:05:00'),
(1, 'EMAIL', 'Facture disponible', 'Votre facture INV-2024-000001 est maintenant disponible. Vous pouvez la consulter dans votre espace client.', 'jean.dupont@email.com', 'SENT', '2024-12-15 10:10:00'),
(2, 'EMAIL', 'Réservation confirmée', 'Votre réservation premium pour Lomé → Cotonou a été confirmée. Merci de votre confiance.', 'marie.martin@email.com', 'SENT', '2024-12-17 09:20:00'),
(2, 'SMS', 'Code de confirmation', 'Votre code de confirmation est: 123456. Valable 10 minutes.', '+22891234567', 'SENT', '2024-12-17 09:25:00'),
(3, 'EMAIL', 'Rappel de voyage', 'Rappel: Votre trajet Lomé → Ouagadougou est prévu demain à 06:00. Présentez-vous 30 min avant le départ.', 'pierre.durand@email.com', 'SENT', '2024-12-19 20:00:00'),
(4, 'EMAIL', 'Modification de réservation', 'Votre demande de modification de réservation a été reçue. Nous vous contacterons sous 24h.', 'sophie.bernard@email.com', 'SENT', '2024-12-19 08:35:00'),
(1, 'EMAIL', 'Avis reçu', 'Merci pour votre avis sur le trajet Lomé → Abidjan. Votre retour nous aide à améliorer notre service.', 'jean.dupont@email.com', 'SENT', '2024-12-20 12:05:00'),
(2, 'EMAIL', 'Offre spéciale', 'Réservez maintenant et bénéficiez de 15% de réduction sur tous les trajets premium !', 'marie.martin@email.com', 'PENDING', NULL),
(3, 'SMS', 'Arrivée imminente', 'Votre bus arrive dans 10 minutes à l''arrêt demandé.', '+22892345678', 'PENDING', NULL),
(4, 'EMAIL', 'Enquête de satisfaction', 'Aidez-nous à améliorer nos services en répondant à cette courte enquête.', 'sophie.bernard@email.com', 'PENDING', NULL)
ON CONFLICT DO NOTHING;

-- Afficher les notifications créées
SELECT n.id, n.user_id, n.type,
       CASE
         WHEN n.type = 'EMAIL' THEN '📧'
         WHEN n.type = 'SMS' THEN '📱'
       END as icon,
       LEFT(n.subject, 30) || CASE WHEN LENGTH(n.subject) > 30 THEN '...' ELSE '' END as subject,
       LEFT(n.message, 50) || '...' as message_preview,
       n.recipient,
       CASE
         WHEN n.status = 'PENDING' THEN '⏳ En attente'
         WHEN n.status = 'SENT' THEN '✅ Envoyée'
         WHEN n.status = 'FAILED' THEN '❌ Échec'
       END as status,
       TO_CHAR(n.created_at, 'DD/MM/YYYY HH24:MI') as created
FROM notifications n
ORDER BY n.created_at DESC;

-- Statistiques des notifications
SELECT
    type,
    status,
    COUNT(*) as count
FROM notifications
GROUP BY type, status
ORDER BY type, status;

-- Résumé général
SELECT
    COUNT(*) as total_notifications,
    SUM(CASE WHEN status = 'SENT' THEN 1 ELSE 0 END) as sent_count,
    SUM(CASE WHEN status = 'PENDING' THEN 1 ELSE 0 END) as pending_count,
    SUM(CASE WHEN type = 'EMAIL' THEN 1 ELSE 0 END) as email_count,
    SUM(CASE WHEN type = 'SMS' THEN 1 ELSE 0 END) as sms_count
FROM notifications;

\echo '====================================================='
\echo 'DONNÉES NOTIFICATIONS CRÉÉES AVEC SUCCÈS !'
\echo '====================================================='