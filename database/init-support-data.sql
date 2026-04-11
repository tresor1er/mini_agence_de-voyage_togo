-- =====================================================
-- SERVICE SUPPORT - DONNÉES DE TEST
-- =====================================================

-- Utiliser la base de données appropriée
\c voyage_support_db;

-- Créer les tables (si elles n'existent pas)
CREATE TABLE IF NOT EXISTS support_tickets (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL,
    subject VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    status VARCHAR(50) DEFAULT 'OPEN',
    response TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insérer des tickets de test
INSERT INTO support_tickets (user_id, subject, description, status, response) VALUES
(1, 'Problème de réservation', 'Je n''arrive pas à réserver un trajet pour demain. Le système affiche une erreur.', 'RESOLVED', 'Problème résolu. Votre réservation a été confirmée. Veuillez vérifier votre email.'),
(2, 'Question sur les tarifs', 'Pouvez-vous m''expliquer la différence entre les classes Standard et Premium ?', 'RESOLVED', 'La classe Premium offre plus d''espace, des repas inclus et une assurance voyage. Le tarif est justifié par ces services supplémentaires.'),
(3, 'Modification de réservation', 'Je souhaite changer la date de mon trajet Lomé-Cotonou du 20 au 21 décembre.', 'IN_PROGRESS', 'Nous traitons votre demande de modification. Vous recevrez une confirmation sous 24h.'),
(4, 'Paiement refusé', 'Mon paiement par carte bancaire a été refusé. Que puis-je faire ?', 'OPEN', NULL),
(1, 'Avis non publié', 'J''ai laissé un avis hier mais il n''apparaît pas sur le site.', 'RESOLVED', 'Votre avis a été modéré et publié. Merci pour votre retour !'),
(2, 'Question horaire', 'À quelle heure ferme la billetterie pour les départs du matin ?', 'RESOLVED', 'La billetterie ferme 2h avant le départ pour tous les trajets.');

-- Afficher les tickets créés
SELECT id, user_id, subject,
       CASE
         WHEN status = 'OPEN' THEN '🔴 Ouvert'
         WHEN status = 'IN_PROGRESS' THEN '🟡 En cours'
         WHEN status = 'RESOLVED' THEN '🟢 Résolu'
       END as status,
       LEFT(description, 40) || '...' as description_preview,
       CASE WHEN response IS NOT NULL THEN LEFT(response, 40) || '...' ELSE 'Pas de réponse' END as response_preview,
       TO_CHAR(created_at, 'DD/MM/YYYY HH24:MI') as created
FROM support_tickets
ORDER BY created_at DESC;

-- Statistiques des tickets
SELECT
    status,
    COUNT(*) as count,
    ROUND(COUNT(*) * 100.0 / (SELECT COUNT(*) FROM support_tickets), 1) as percentage
FROM support_tickets
GROUP BY status
ORDER BY count DESC;

\echo '====================================================='
\echo 'DONNÉES SUPPORT CRÉÉES AVEC SUCCÈS !'
\echo '====================================================='