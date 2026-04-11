-- =====================================================
-- SERVICE AVIS - DONNÉES DE TEST
-- =====================================================

-- Utiliser la base de données appropriée
\c voyage_review_db;

-- Créer les tables (si elles n'existent pas)
CREATE TABLE IF NOT EXISTS reviews (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL,
    trajet_id INTEGER NOT NULL,
    rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
    comment TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(user_id, trajet_id)
);

-- Insérer des avis de test
INSERT INTO reviews (user_id, trajet_id, rating, comment) VALUES
(1, 1, 5, 'Excellent trajet, très confortable et ponctuel. Le chauffeur était très professionnel.'),
(1, 3, 4, 'Bon voyage, quelques embouteillages mais globalement satisfaisant.'),
(2, 2, 5, 'Service premium impeccable. Le confort était au rendez-vous.'),
(2, 7, 4, 'Très bon trajet, personnel accueillant et véhicule propre.'),
(3, 5, 3, 'Trajet correct mais un peu cher pour la qualité proposée.'),
(3, 9, 4, 'Retour agréable, chauffeur expérimenté.'),
(4, 4, 5, 'Parfait ! Ponctualité et confort au top.'),
(4, 6, 4, 'Bon service, recommande pour les voyages d''affaires.'),
(1, 8, 5, 'Exceptionnel ! Service premium qui vaut le prix.'),
(2, 10, 4, 'Très satisfaite du trajet retour.')
ON CONFLICT (user_id, trajet_id) DO NOTHING;

-- Afficher les avis créés
SELECT r.id, r.user_id, r.trajet_id, r.rating,
       CASE
         WHEN r.rating = 5 THEN '⭐⭐⭐⭐⭐ Excellent'
         WHEN r.rating = 4 THEN '⭐⭐⭐⭐ Bon'
         WHEN r.rating = 3 THEN '⭐⭐⭐ Correct'
         WHEN r.rating = 2 THEN '⭐⭐ Moyen'
         ELSE '⭐ Faible'
       END as rating_text,
       LEFT(r.comment, 50) || '...' as comment_preview,
       TO_CHAR(r.created_at, 'DD/MM/YYYY') as date
FROM reviews r
ORDER BY r.created_at DESC;

-- Statistiques des avis
SELECT
    COUNT(*) as total_reviews,
    ROUND(AVG(rating), 2) as average_rating,
    MIN(rating) as min_rating,
    MAX(rating) as max_rating
FROM reviews;

\echo '====================================================='
\echo 'DONNÉES AVIS CRÉÉES AVEC SUCCÈS !'
\echo '====================================================='