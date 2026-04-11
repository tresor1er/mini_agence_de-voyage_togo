-- =====================================================
-- SERVICE AUTHENTIFICATION - DONNÉES DE TEST
-- =====================================================

-- Utiliser la base de données appropriée
\c voyage_auth_db;

-- Créer les tables (si elles n'existent pas)
CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    nom VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    mot_de_passe VARCHAR(255) NOT NULL,
    telephone VARCHAR(20),
    role VARCHAR(50) DEFAULT 'USER',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insérer des données de test
INSERT INTO users (nom, email, mot_de_passe, telephone, role) VALUES
('Jean Dupont', 'jean.dupont@email.com', '$2a$10$encrypted_password_hash', '+228 90 12 34 56', 'USER'),
('Marie Martin', 'marie.martin@email.com', '$2a$10$encrypted_password_hash', '+228 91 23 45 67', 'USER'),
('Pierre Durand', 'pierre.durand@email.com', '$2a$10$encrypted_password_hash', '+228 92 34 56 78', 'USER'),
('Sophie Bernard', 'sophie.bernard@email.com', '$2a$10$encrypted_password_hash', '+228 93 45 67 89', 'USER'),
('Admin System', 'admin@voyagetogo.com', '$2a$10$encrypted_password_hash', '+228 99 99 99 99', 'ADMIN')
ON CONFLICT (email) DO NOTHING;

-- Afficher les utilisateurs créés
SELECT id, nom, email, role, created_at FROM users ORDER BY id;

\echo '====================================================='
\echo 'DONNÉES AUTHENTIFICATION CRÉÉES AVEC SUCCÈS !'
\echo '====================================================='