-- =====================================================
-- SERVICE DISPONIBILITÉ - DONNÉES DE TEST
-- =====================================================

-- Utiliser la base de données appropriée
\c voyage_availability_db;

-- Créer les tables (si elles n'existent pas)
CREATE TABLE IF NOT EXISTS availability (
    id SERIAL PRIMARY KEY,
    trajet_id INTEGER NOT NULL,
    departure_date DATE NOT NULL,
    available_seats INTEGER NOT NULL,
    total_seats INTEGER NOT NULL,
    status VARCHAR(50) DEFAULT 'AVAILABLE', -- AVAILABLE, LIMITED, FULL
    last_updated TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(trajet_id, departure_date)
);

-- Insérer des données de disponibilité
INSERT INTO availability (trajet_id, departure_date, available_seats, total_seats, status) VALUES
-- Trajets Lomé-Cotonou (trajet_id: 1, 2)
(1, '2024-12-20', 45, 50, 'AVAILABLE'),
(1, '2024-12-21', 48, 50, 'AVAILABLE'),
(1, '2024-12-22', 42, 50, 'AVAILABLE'),
(1, '2024-12-23', 35, 50, 'LIMITED'),
(2, '2024-12-20', 38, 50, 'AVAILABLE'),
(2, '2024-12-21', 41, 50, 'AVAILABLE'),
(2, '2024-12-22', 45, 50, 'AVAILABLE'),

-- Trajets Lomé-Accra (trajet_id: 3, 4)
(3, '2024-12-21', 42, 50, 'AVAILABLE'),
(3, '2024-12-22', 38, 50, 'AVAILABLE'),
(3, '2024-12-23', 45, 50, 'AVAILABLE'),
(4, '2024-12-21', 35, 50, 'LIMITED'),
(4, '2024-12-22', 40, 50, 'AVAILABLE'),
(4, '2024-12-23', 32, 50, 'LIMITED'),

-- Trajets Lomé-Ouagadougou (trajet_id: 5, 6)
(5, '2024-12-22', 48, 50, 'AVAILABLE'),
(5, '2024-12-23', 42, 50, 'AVAILABLE'),
(5, '2024-12-24', 45, 50, 'AVAILABLE'),
(6, '2024-12-22', 40, 50, 'AVAILABLE'),
(6, '2024-12-23', 38, 50, 'AVAILABLE'),
(6, '2024-12-24', 42, 50, 'AVAILABLE'),

-- Trajets Lomé-Abidjan (trajet_id: 7, 8)
(7, '2024-12-23', 46, 50, 'AVAILABLE'),
(7, '2024-12-24', 38, 50, 'AVAILABLE'),
(7, '2024-12-25', 42, 50, 'AVAILABLE'),
(8, '2024-12-23', 32, 50, 'LIMITED'),
(8, '2024-12-24', 35, 50, 'LIMITED'),
(8, '2024-12-25', 40, 50, 'AVAILABLE'),

-- Trajets retour Cotonou-Lomé (trajet_id: 9)
(9, '2024-12-24', 47, 50, 'AVAILABLE'),
(9, '2024-12-25', 42, 50, 'AVAILABLE'),
(9, '2024-12-26', 45, 50, 'AVAILABLE'),

-- Trajets retour Accra-Lomé (trajet_id: 10)
(10, '2024-12-25', 44, 50, 'AVAILABLE'),
(10, '2024-12-26', 38, 50, 'AVAILABLE'),
(10, '2024-12-27', 42, 50, 'AVAILABLE'),

-- Trajets premium (trajet_id: 11-13)
(11, '2024-12-20', 15, 20, 'AVAILABLE'),
(11, '2024-12-21', 18, 20, 'AVAILABLE'),
(12, '2024-12-21', 12, 20, 'LIMITED'),
(12, '2024-12-22', 16, 20, 'AVAILABLE'),
(13, '2024-12-23', 18, 20, 'AVAILABLE'),
(13, '2024-12-24', 14, 20, 'LIMITED')
ON CONFLICT (trajet_id, departure_date) DO NOTHING;

-- Afficher la disponibilité
SELECT a.id, a.trajet_id,
       TO_CHAR(a.departure_date, 'DD/MM/YYYY') as date,
       a.available_seats || '/' || a.total_seats as seats,
       ROUND((a.available_seats::decimal / a.total_seats::decimal) * 100, 1) || '%' as availability_percent,
       CASE
         WHEN a.status = 'AVAILABLE' THEN '🟢 Disponible'
         WHEN a.status = 'LIMITED' THEN '🟡 Limité'
         WHEN a.status = 'FULL' THEN '🔴 Complet'
       END as status,
       TO_CHAR(a.last_updated, 'DD/MM/YYYY HH24:MI') as last_updated
FROM availability a
ORDER BY a.departure_date, a.trajet_id;

-- Statistiques de disponibilité
SELECT
    CASE
        WHEN ROUND((available_seats::decimal / total_seats::decimal) * 100, 1) >= 80 THEN '80-100%'
        WHEN ROUND((available_seats::decimal / total_seats::decimal) * 100, 1) >= 60 THEN '60-79%'
        WHEN ROUND((available_seats::decimal / total_seats::decimal) * 100, 1) >= 40 THEN '40-59%'
        WHEN ROUND((available_seats::decimal / total_seats::decimal) * 100, 1) >= 20 THEN '20-39%'
        ELSE '< 20%'
    END as availability_range,
    COUNT(*) as count
FROM availability
GROUP BY
    CASE
        WHEN ROUND((available_seats::decimal / total_seats::decimal) * 100, 1) >= 80 THEN '80-100%'
        WHEN ROUND((available_seats::decimal / total_seats::decimal) * 100, 1) >= 60 THEN '60-79%'
        WHEN ROUND((available_seats::decimal / total_seats::decimal) * 100, 1) >= 40 THEN '40-59%'
        WHEN ROUND((available_seats::decimal / total_seats::decimal) * 100, 1) >= 20 THEN '20-39%'
        ELSE '< 20%'
    END
ORDER BY availability_range;

-- Disponibilité par trajet
SELECT
    trajet_id,
    COUNT(*) as dates_available,
    MIN(available_seats) as min_seats,
    MAX(available_seats) as max_seats,
    ROUND(AVG(available_seats), 1) as avg_seats,
    SUM(CASE WHEN status = 'FULL' THEN 1 ELSE 0 END) as full_dates,
    SUM(CASE WHEN status = 'LIMITED' THEN 1 ELSE 0 END) as limited_dates
FROM availability
GROUP BY trajet_id
ORDER BY trajet_id;

\echo '====================================================='
\echo 'DONNÉES DISPONIBILITÉ CRÉÉES AVEC SUCCÈS !'
\echo '====================================================='