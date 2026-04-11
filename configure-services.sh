#!/bin/bash

# =====================================================
# CONFIGURATION AUTOMATIQUE DES SERVICES
# =====================================================
# Ce script configure automatiquement les fichiers
# application.properties de tous les services
# =====================================================

echo "====================================================="
echo "⚙️ CONFIGURATION AUTOMATIQUE DES SERVICES"
echo "====================================================="

BASE_DIR="/home/lastking/Bureau/programantion-repartie"

# Configuration pour chaque service
declare -A SERVICES_CONFIG=(
    ["authentification-service"]="voyage_auth_db:8081"
    ["reservation-service"]="voyage_reservation_db:8082"
    ["service-disponibilite"]="voyage_availability_db:8083"
    ["service-tarification"]="voyage_pricing_db:8084"
    ["service-commandes"]="voyage_order_db:8085"
    ["facturation-service"]="voyage_billing_db:8086"
    ["service-profil-utilisateur"]="voyage_profile_db:8087"
    ["service-avis"]="voyage_review_db:8088"
    ["service-support"]="voyage_support_db:8089"
    ["service-analyses"]="voyage_analytics_db:8090"
    ["service-notifications"]="voyage_notification_db:8091"
    ["paiement-service"]="voyage_payment_db:8080"
)

# Fonction pour créer le fichier application.properties
create_application_properties() {
    local service_dir=$1
    local db_name=$2
    local port=$3
    local props_file="$BASE_DIR/$service_dir/src/main/resources/application.properties"

    echo "📝 Configuration de $service_dir (port: $port, DB: $db_name)"

    # Créer le répertoire si nécessaire
    mkdir -p "$(dirname "$props_file")"

    # Créer le fichier application.properties
    cat > "$props_file" << EOF
# Configuration de la base de données
spring.datasource.url=jdbc:postgresql://localhost:5432/$db_name
spring.datasource.username=voyage_user
spring.datasource.password=voyage2024
spring.datasource.driver-class-name=org.postgresql.Driver

# Configuration JPA/Hibernate
spring.jpa.database-platform=org.hibernate.dialect.PostgreSQLDialect
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=false
spring.jpa.properties.hibernate.format_sql=true

# Configuration du serveur
server.port=$port
server.servlet.context-path=/

# Configuration de logging
logging.level.root=INFO
logging.level.com.example=DEBUG
logging.level.org.springframework.web=DEBUG
logging.level.org.hibernate.SQL=DEBUG
logging.level.org.hibernate.type.descriptor.sql.BasicBinder=TRACE

# Configuration JWT (pour les services qui en ont besoin)
app.jwt.secret=mySecretKey1234567890123456789012345678901234567890
app.jwt.expiration=86400000

# Configuration CORS
app.cors.allowed-origins=http://localhost:5173,http://localhost:3000,http://127.0.0.1:5173
app.cors.allowed-methods=GET,POST,PUT,DELETE,OPTIONS
app.cors.allowed-headers=*
app.cors.allow-credentials=true

# Configuration email (pour le service de notifications)
spring.mail.host=smtp.gmail.com
spring.mail.port=587
spring.mail.username=votre-email@gmail.com
spring.mail.password=votre-mot-de-passe-app
spring.mail.properties.mail.smtp.auth=true
spring.mail.properties.mail.smtp.starttls.enable=true

# Configuration Redis (optionnel, pour le cache)
# spring.redis.host=localhost
# spring.redis.port=6379
# spring.cache.type=redis
EOF

    echo "  ✅ $props_file créé"
}

# Configurer chaque service
for service in "${!SERVICES_CONFIG[@]}"; do
    IFS=':' read -r db_name port <<< "${SERVICES_CONFIG[$service]}"
    create_application_properties "$service" "$db_name" "$port"
    echo ""
done

echo "====================================================="
echo "🎉 CONFIGURATION TERMINÉE !"
echo "====================================================="
echo ""
echo "📋 Tous les services ont été configurés avec :"
echo "• Connexion PostgreSQL (voyage_user/voyage2024)"
echo "• Ports dédiés"
echo "• Configuration CORS"
echo "• Logging détaillé"
echo "• Configuration JWT"
echo ""
echo "🚀 Vous pouvez maintenant démarrer les services !"
echo "   Exemple: cd service-disponibilite && mvn spring-boot:run"
echo "====================================================="