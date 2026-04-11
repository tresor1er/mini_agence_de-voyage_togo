-- =====================================================
-- SERVICE PROFIL UTILISATEUR - DONNÉES DE TEST
-- =====================================================

-- Utiliser la base de données appropriée
\c voyage_profile_db;

-- Créer les tables (si elles n'existent pas)
CREATE TABLE IF NOT EXISTS user_profiles (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL UNIQUE,
    full_name VARCHAR(255),
    email VARCHAR(255),
    phone VARCHAR(20),
    preferred_class VARCHAR(50) DEFAULT 'STANDARD',
    favorite_itineraries TEXT,
    payment_method VARCHAR(50) DEFAULT 'CARTE',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insérer des profils de test
INSERT INTO user_profiles (user_id, full_name, email, phone, preferred_class, favorite_itineraries, payment_method) VALUES
(1, 'Jean Dupont', 'jean.dupont@email.com', '+228 90 12 34 56', 'STANDARD', 'Lomé-Cotonou, Lomé-Accra', 'CARTE'),
(2, 'Marie Martin', 'marie.martin@email.com', '+228 91 23 45 67', 'PREMIUM', 'Lomé-Abidjan, Cotonou-Lomé', 'MOBILE'),
(3, 'Pierre Durand', 'pierre.durand@email.com', '+228 92 34 56 78', 'BUSINESS', 'Lomé-Ouagadougou', 'VIREMENT'),
(4, 'Sophie Bernard', 'sophie.bernard@email.com', '+228 93 45 67 89', 'STANDARD', 'Accra-Lomé, Lomé-Cotonou', 'ESPECES')
ON CONFLICT (user_id) DO NOTHING;

-- Afficher les profils créés
SELECT user_id, full_name, email, preferred_class, payment_method, favorite_itineraries
FROM user_profiles
ORDER BY user_id;

\echo '====================================================='
\echo 'DONNÉES PROFILS UTILISATEUR CRÉÉES AVEC SUCCÈS !'
\echo '====================================================='