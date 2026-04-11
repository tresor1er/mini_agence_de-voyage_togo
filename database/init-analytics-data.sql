-- =====================================================
-- SERVICE ANALYSES - DONNÉES DE TEST
-- =====================================================

-- Utiliser la base de données appropriée
\c voyage_analytics_db;

-- Créer les tables (si elles n'existent pas)
CREATE TABLE IF NOT EXISTS analytics_events (
    id SERIAL PRIMARY KEY,
    event_type VARCHAR(100) NOT NULL,
    user_id INTEGER,
    session_id VARCHAR(255),
    event_data JSONB,
    ip_address VARCHAR(45),
    user_agent TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Index pour optimiser les requêtes
CREATE INDEX IF NOT EXISTS idx_analytics_event_type ON analytics_events(event_type);
CREATE INDEX IF NOT EXISTS idx_analytics_user_id ON analytics_events(user_id);
CREATE INDEX IF NOT EXISTS idx_analytics_created_at ON analytics_events(created_at);

-- Insérer des événements d'analyse de test
INSERT INTO analytics_events (event_type, user_id, session_id, event_data, ip_address, user_agent) VALUES
('USER_LOGIN', 1, 'session_001', '{"login_method": "email", "device": "desktop", "browser": "Chrome"}', '192.168.1.100', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'),
('PAGE_VIEW', 1, 'session_001', '{"page": "/dashboard", "referrer": "/login", "duration": 120}', '192.168.1.100', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'),
('SEARCH_TRAJET', 1, 'session_001', '{"departure": "Lomé", "destination": "Cotonou", "date": "2024-12-20", "results_count": 2}', '192.168.1.100', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'),
('RESERVATION_START', 1, 'session_001', '{"trajet_id": 1, "class_type": "STANDARD", "passengers": 2}', '192.168.1.100', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'),
('RESERVATION_COMPLETE', 1, 'session_001', '{"order_id": 1, "total_amount": 50000, "payment_method": "card"}', '192.168.1.100', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'),

('USER_LOGIN', 2, 'session_002', '{"login_method": "email", "device": "mobile", "browser": "Safari"}', '192.168.1.101', 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15'),
('PAGE_VIEW', 2, 'session_002', '{"page": "/dashboard", "referrer": "/login", "duration": 95}', '192.168.1.101', 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15'),
('RESERVATION_START', 2, 'session_002', '{"trajet_id": 2, "class_type": "PREMIUM", "passengers": 1}', '192.168.1.101', 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15'),
('RESERVATION_COMPLETE', 2, 'session_002', '{"order_id": 3, "total_amount": 45000, "payment_method": "mobile"}', '192.168.1.101', 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15'),

('USER_REGISTER', NULL, 'session_003', '{"registration_method": "email", "device": "desktop", "source": "organic"}', '192.168.1.102', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'),

('PAGE_VIEW', NULL, 'session_004', '{"page": "/", "referrer": "google.com", "duration": 45}', '192.168.1.103', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'),
('SEARCH_TRAJET', NULL, 'session_004', '{"departure": "Lomé", "destination": "Accra", "date": "2024-12-21", "results_count": 2}', '192.168.1.103', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'),

('SUPPORT_TICKET_CREATED', 3, 'session_005', '{"ticket_id": 3, "subject": "Modification de réservation", "priority": "medium"}', '192.168.1.104', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'),
('REVIEW_SUBMITTED', 1, 'session_001', '{"trajet_id": 1, "rating": 5, "review_length": 85}', '192.168.1.100', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36');

-- Afficher les événements d'analyse
SELECT id, event_type,
       CASE
         WHEN user_id IS NOT NULL THEN user_id::text
         ELSE 'Anonyme'
       END as user,
       LEFT(event_data::text, 60) || '...' as event_data_preview,
       TO_CHAR(created_at, 'DD/MM/YYYY HH24:MI') as created
FROM analytics_events
ORDER BY created_at DESC
LIMIT 15;

-- Statistiques des événements
SELECT
    event_type,
    COUNT(*) as count,
    COUNT(DISTINCT user_id) as unique_users,
    COUNT(DISTINCT session_id) as unique_sessions
FROM analytics_events
GROUP BY event_type
ORDER BY count DESC;

-- Activité par jour
SELECT
    DATE(created_at) as date,
    COUNT(*) as events_count,
    COUNT(DISTINCT user_id) as active_users,
    COUNT(DISTINCT session_id) as sessions_count
FROM analytics_events
WHERE created_at >= CURRENT_DATE - INTERVAL '7 days'
GROUP BY DATE(created_at)
ORDER BY date DESC;

-- Top pages visitées
SELECT
    event_data->>'page' as page,
    COUNT(*) as visits
FROM analytics_events
WHERE event_type = 'PAGE_VIEW' AND event_data->>'page' IS NOT NULL
GROUP BY event_data->>'page'
ORDER BY visits DESC;

\echo '====================================================='
\echo 'DONNÉES ANALYSES CRÉÉES AVEC SUCCÈS !'
\echo '====================================================='