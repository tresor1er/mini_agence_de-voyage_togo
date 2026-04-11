#!/bin/bash

# =====================================================
# DÉMARRAGE RAPIDE DE TOUS LES SERVICES
# =====================================================
# Ce script démarre tous les services VoyageTogo
# dans l'ordre approprié avec gestion des dépendances
# =====================================================

echo "====================================================="
echo "🚀 DÉMARRAGE DE VOYAGETOGO"
echo "====================================================="

BASE_DIR="/home/lastking/Bureau/programantion-repartie"

# Fonction pour vérifier si un port est disponible
check_port() {
    local port=$1
    if lsof -Pi :$port -sTCP:LISTEN -t >/dev/null ; then
        echo "❌ Port $port déjà utilisé"
        return 1
    else
        echo "✅ Port $port disponible"
        return 0
    fi
}

# Fonction pour démarrer un service
start_service() {
    local service_name=$1
    local service_dir=$2
    local port=$3

    echo ""
    echo "🔄 Démarrage de $service_name (port: $port)..."

    # Vérifier le port
    if ! check_port $port; then
        echo "   ⏭️  Service sauté (port occupé)"
        return 1
    fi

    # Aller dans le répertoire du service
    cd "$BASE_DIR/$service_dir" || {
        echo "   ❌ Répertoire $service_dir introuvable"
        return 1
    }

    # Compiler et démarrer le service en arrière-plan
    echo "   🔨 Compilation en cours..."
    mvn clean compile -q >/dev/null 2>&1

    if [ $? -ne 0 ]; then
        echo "   ❌ Erreur de compilation"
        return 1
    fi

    echo "   🚀 Démarrage du service..."
    nohup mvn spring-boot:run -q > "service.log" 2>&1 &

    # Attendre que le service démarre (timeout 30s)
    local count=0
    while [ $count -lt 30 ]; do
        if lsof -Pi :$port -sTCP:LISTEN -t >/dev/null ; then
            echo "   ✅ $service_name démarré avec succès (PID: $!)"
            return 0
        fi
        sleep 1
        ((count++))
    done

    echo "   ❌ Timeout: service non démarré"
    return 1
}

# Services dans l'ordre de démarrage (dépendances)
SERVICES=(
    "Authentification:authentification-service:8081"
    "Réservation:reservation-service:8082"
    "Disponibilité:service-disponibilite:8083"
    "Tarification:service-tarification:8084"
    "Commandes:service-commandes:8085"
    "Facturation:facturation-service:8086"
    "Profil Utilisateur:service-profil-utilisateur:8087"
    "Avis:service-avis:8088"
    "Support:service-support:8089"
    "Analyses:service-analyses:8090"
    "Notifications:service-notifications:8091"
    "Paiement:paiement-service:8080"
)

# Démarrer chaque service
started_services=()
failed_services=()

for service_info in "${SERVICES[@]}"; do
    IFS=':' read -r display_name service_dir port <<< "$service_info"

    if start_service "$display_name" "$service_dir" "$port"; then
        started_services+=("$display_name (port $port)")
    else
        failed_services+=("$display_name (port $port)")
    fi
done

# Résumé
echo ""
echo "====================================================="
echo "📊 RÉSULTATS DU DÉMARRAGE"
echo "====================================================="

echo "✅ Services démarrés (${#started_services[@]}):"
for service in "${started_services[@]}"; do
    echo "   • $service"
done

if [ ${#failed_services[@]} -gt 0 ]; then
    echo ""
    echo "❌ Services en échec (${#failed_services[@]}):"
    for service in "${failed_services[@]}"; do
        echo "   • $service"
    done
fi

echo ""
echo "🌐 Services disponibles:"
echo "   Frontend:    http://localhost:5173"
echo "   API Gateway: http://localhost:8070 (si configuré)"

if [ ${#started_services[@]} -gt 0 ]; then
    echo ""
    echo "🎉 Application prête ! Ouvrez http://localhost:5173"
else
    echo ""
    echo "❌ Aucun service n'a pu démarrer. Vérifiez les logs."
fi

echo "====================================================="

# Fonction de nettoyage (Ctrl+C)
cleanup() {
    echo ""
    echo "🛑 Arrêt des services..."
    pkill -f "spring-boot:run" 2>/dev/null
    echo "✅ Services arrêtés"
    exit 0
}

# Gestion du signal d'arrêt
trap cleanup SIGINT SIGTERM

# Attendre indéfiniment
echo ""
echo "💡 Appuyez sur Ctrl+C pour arrêter tous les services"
wait