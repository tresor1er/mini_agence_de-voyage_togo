-- =====================================================
-- SERVICE RÉSERVATION - DONNÉES DE TEST
-- =====================================================

-- Utiliser la base de données appropriée
\c voyage_reservation_db;

-- Créer les tables (si elles n'existent pas)
CREATE TABLE IF NOT EXISTS trajets (
    id SERIAL PRIMARY KEY,
    departure VARCHAR(255) NOT NULL,
    destination VARCHAR(255) NOT NULL,
    departure_date TIMESTAMP NOT NULL,
    arrival_date TIMESTAMP NOT NULL,
    base_price DECIMAL(10,2) NOT NULL,
    available_seats INTEGER NOT NULL,
    total_seats INTEGER NOT NULL,
    class_type VARCHAR(50) DEFAULT 'STANDARD',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insérer des trajets de test
INSERT INTO trajets (departure, destination, departure_date, arrival_date, base_price, available_seats, total_seats, class_type) VALUES
('Lomé', 'Cotonou', '2024-12-20 08:00:00', '2024-12-20 12:00:00', 25000.00, 45, 50, 'STANDARD'),
('Lomé', 'Cotonou', '2024-12-20 14:00:00', '2024-12-20 18:00:00', 28000.00, 38, 50, 'STANDARD'),
('Lomé', 'Accra', '2024-12-21 09:00:00', '2024-12-21 11:30:00', 35000.00, 42, 50, 'STANDARD'),
('Lomé', 'Accra', '2024-12-21 15:00:00', '2024-12-21 17:30:00', 38000.00, 35, 50, 'STANDARD'),
('Lomé', 'Ouagadougou', '2024-12-22 06:00:00', '2024-12-22 10:00:00', 45000.00, 48, 50, 'STANDARD'),
('Lomé', 'Ouagadougou', '2024-12-22 16:00:00', '2024-12-22 20:00:00', 48000.00, 40, 50, 'STANDARD'),
('Lomé', 'Abidjan', '2024-12-23 07:00:00', '2024-12-23 12:00:00', 55000.00, 46, 50, 'STANDARD'),
('Lomé', 'Abidjan', '2024-12-23 13:00:00', '2024-12-23 18:00:00', 58000.00, 32, 50, 'STANDARD'),
('Cotonou', 'Lomé', '2024-12-24 10:00:00', '2024-12-24 14:00:00', 25000.00, 47, 50, 'STANDARD'),
('Accra', 'Lomé', '2024-12-25 08:00:00', '2024-12-25 10:30:00', 35000.00, 44, 50, 'STANDARD'),
-- Trajets premium
('Lomé', 'Cotonou', '2024-12-20 08:00:00', '2024-12-20 12:00:00', 45000.00, 15, 20, 'PREMIUM'),
('Lomé', 'Accra', '2024-12-21 09:00:00', '2024-12-21 11:30:00', 65000.00, 12, 20, 'PREMIUM'),
('Lomé', 'Abidjan', '2024-12-23 07:00:00', '2024-12-23 12:00:00', 85000.00, 18, 20, 'PREMIUM')
ON CONFLICT DO NOTHING;

-- Afficher les trajets créés
SELECT id, departure || ' → ' || destination as route,
       TO_CHAR(departure_date, 'DD/MM/YYYY HH24:MI') as departure,
       base_price as price,
       available_seats || '/' || total_seats as seats,
       class_type
FROM trajets
ORDER BY departure_date;

\echo '====================================================='
\echo 'DONNÉES RÉSERVATION CRÉÉES AVEC SUCCÈS !'
\echo '====================================================='