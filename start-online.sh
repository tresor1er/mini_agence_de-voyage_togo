#!/bin/bash

# Configuration des couleurs
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${BLUE}=== Préparation du Pont Internet (Tunnel) pour Mini Togo ===${NC}"

# 1. Vérification et installation globale de localtunnel si absent
if ! command -v lt &> /dev/null
then
    echo -e "${YELLOW}Installation de localtunnel...${NC}"
    npm install -g localtunnel
fi

# 2. Installation des dépendances du proxy
echo -e "${YELLOW}Installation des paquets du proxy...${NC}"
cd api-proxy
npm install

# 3. Lancement du proxy en arrière-plan
echo -e "${GREEN}Démarrage du Serveur Proxy API...${NC}"
node server.js &
PROXY_PID=$!

echo -e "${GREEN}Le Proxy est en cours d'exécution sur le port 8080 (PID: $PROXY_PID)${NC}"

# Fonction pour gérer l'arrêt propre (CTRL+C)
cleanup() {
    echo -e "\n${YELLOW}Fermeture du pont Internet et arrêt du Proxy...${NC}"
    kill $PROXY_PID
    exit 0
}
trap cleanup SIGINT SIGTERM

echo -e "\n${BLUE}=== Connexion à Internet via LocalTunnel ===${NC}"
echo -e "Patientez un instant... Si vous voyez une erreur, fermez et relancez le script."
echo -e "⚠️ Pour arrêter la connexion, tapez ${YELLOW}CTRL + C${NC}"

# Demander le tunnel avec le sous-domaine spécifique
npx localtunnel --port 8080 --subdomain minitogo-api
