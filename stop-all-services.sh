#!/bin/bash

# =====================================================
# ARRÊT DE TOUS LES SERVICES VOYAGETOGO
# =====================================================

echo "====================================================="
echo "🛑 ARRÊT DE TOUS LES SERVICES VOYAGETOGO"
echo "====================================================="

# Fonction pour arrêter les processus Java
stop_java_processes() {
    echo "🔍 Recherche des processus Spring Boot..."

    # Trouver tous les processus Java avec spring-boot:run
    local pids=$(pgrep -f "spring-boot:run")

    if [ -z "$pids" ]; then
        echo "✅ Aucun processus Spring Boot trouvé"
        return 0
    fi

    echo "📋 Processus trouvés:"
    for pid in $pids; do
        local cmd=$(ps -p $pid -o cmd= | head -1)
        echo "   • PID $pid: $cmd"
    done

    echo ""
    echo "🛑 Arrêt des processus..."
    kill $pids 2>/dev/null

    # Attendre que les processus s'arrêtent
    local count=0
    while [ $count -lt 10 ] && pgrep -f "spring-boot:run" >/dev/null; do
        sleep 1
        ((count++))
    done

    # Forcer l'arrêt si nécessaire
    if pgrep -f "spring-boot:run" >/dev/null; then
        echo "⚠️  Forçage de l'arrêt..."
        pkill -9 -f "spring-boot:run" 2>/dev/null
    fi

    echo "✅ Tous les services arrêtés"
}

# Fonction pour vérifier les ports
check_ports() {
    echo ""
    echo "🔍 Vérification des ports..."

    local ports=(8080 8081 8082 8083 8084 8085 8086 8087 8088 8089 8090 8091 8070)
    local occupied_ports=()

    for port in "${ports[@]}"; do
        if lsof -Pi :$port -sTCP:LISTEN -t >/dev/null 2>&1; then
            occupied_ports+=($port)
        fi
    done

    if [ ${#occupied_ports[@]} -eq 0 ]; then
        echo "✅ Tous les ports sont libres"
    else
        echo "⚠️  Ports encore occupés: ${occupied_ports[*]}"
        echo "   Utilisez 'lsof -ti:$port | xargs kill -9' pour forcer la fermeture"
    fi
}

# Fonction pour nettoyer les logs
clean_logs() {
    echo ""
    echo "🧹 Nettoyage des fichiers de log..."

    local log_count=$(find /home/lastking/Bureau/programantion-repartie -name "service.log" -type f | wc -l)

    if [ $log_count -gt 0 ]; then
        find /home/lastking/Bureau/programantion-repartie -name "service.log" -type f -delete
        echo "✅ $log_count fichier(s) de log supprimé(s)"
    else
        echo "✅ Aucun fichier de log trouvé"
    fi
}

# Exécuter les fonctions
stop_java_processes
check_ports
clean_logs

echo ""
echo "====================================================="
echo "🎉 ARRÊT TERMINÉ !"
echo "====================================================="
echo ""
echo "💡 Pour redémarrer: ./start-all-services.sh"
echo "💡 Pour vérifier les logs: tail -f service-directory/service.log"
echo "====================================================="