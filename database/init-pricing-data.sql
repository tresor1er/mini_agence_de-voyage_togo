-- =====================================================
-- SERVICE TARIFICATION - DONNÉES DE TEST
-- =====================================================

-- Utiliser la base de données appropriée
\c voyage_pricing_db;

-- Créer les tables (si elles n'existent pas)
CREATE TABLE IF NOT EXISTS pricing_rules (
    id SERIAL PRIMARY KEY,
    route VARCHAR(255) NOT NULL, -- ex: "Lomé-Cotonou"
    base_price DECIMAL(10,2) NOT NULL,
    class_multipliers JSONB NOT NULL, -- {"STANDARD": 1.0, "PREMIUM": 1.8, "BUSINESS": 2.5}
    seasonal_adjustments JSONB, -- ajustements saisonniers
    demand_factors JSONB, -- facteurs de demande
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insérer des règles de tarification
INSERT INTO pricing_rules (route, base_price, class_multipliers, seasonal_adjustments, demand_factors) VALUES
('Lomé-Cotonou', 25000.00,
 '{"STANDARD": 1.0, "PREMIUM": 1.8, "BUSINESS": 2.5}',
 '{"holiday": 1.3, "weekend": 1.1, "weekday": 1.0}',
 '{"high": 1.2, "medium": 1.1, "low": 1.0}'),

('Lomé-Accra', 35000.00,
 '{"STANDARD": 1.0, "PREMIUM": 1.8, "BUSINESS": 2.5}',
 '{"holiday": 1.25, "weekend": 1.15, "weekday": 1.0}',
 '{"high": 1.25, "medium": 1.1, "low": 1.0}'),

('Lomé-Ouagadougou', 45000.00,
 '{"STANDARD": 1.0, "PREMIUM": 1.8, "BUSINESS": 2.5}',
 '{"holiday": 1.2, "weekend": 1.1, "weekday": 1.0}',
 '{"high": 1.15, "medium": 1.05, "low": 1.0}'),

('Lomé-Abidjan', 55000.00,
 '{"STANDARD": 1.0, "PREMIUM": 1.8, "BUSINESS": 2.5}',
 '{"holiday": 1.35, "weekend": 1.2, "weekday": 1.0}',
 '{"high": 1.3, "medium": 1.15, "low": 1.0}'),

('Cotonou-Lomé', 25000.00,
 '{"STANDARD": 1.0, "PREMIUM": 1.8, "BUSINESS": 2.5}',
 '{"holiday": 1.3, "weekend": 1.1, "weekday": 1.0}',
 '{"high": 1.2, "medium": 1.1, "low": 1.0}'),

('Accra-Lomé', 35000.00,
 '{"STANDARD": 1.0, "PREMIUM": 1.8, "BUSINESS": 2.5}',
 '{"holiday": 1.25, "weekend": 1.15, "weekday": 1.0}',
 '{"high": 1.25, "medium": 1.1, "low": 1.0}')
ON CONFLICT DO NOTHING;

-- Afficher les règles de tarification
SELECT pr.id, pr.route, pr.base_price as base_price,
       pr.class_multipliers->>'STANDARD' as standard_mult,
       pr.class_multipliers->>'PREMIUM' as premium_mult,
       pr.class_multipliers->>'BUSINESS' as business_mult,
       pr.seasonal_adjustments->>'holiday' as holiday_adj,
       pr.demand_factors->>'high' as high_demand_adj,
       pr.is_active
FROM pricing_rules pr
ORDER BY pr.route;

-- Exemples de calculs de prix
SELECT
    pr.route,
    pr.base_price as base_price,
    ROUND(pr.base_price * (pr.class_multipliers->>'STANDARD')::decimal, 2) as standard_price,
    ROUND(pr.base_price * (pr.class_multipliers->>'PREMIUM')::decimal, 2) as premium_price,
    ROUND(pr.base_price * (pr.class_multipliers->>'BUSINESS')::decimal, 2) as business_price,
    ROUND(pr.base_price * (pr.class_multipliers->>'PREMIUM')::decimal * (pr.seasonal_adjustments->>'holiday')::decimal, 2) as premium_holiday_price,
    ROUND(pr.base_price * (pr.class_multipliers->>'PREMIUM')::decimal * (pr.demand_factors->>'high')::decimal, 2) as premium_high_demand_price
FROM pricing_rules pr
ORDER BY pr.route;

\echo '====================================================='
\echo 'DONNÉES TARIFICATION CRÉÉES AVEC SUCCÈS !'
\echo '====================================================='