# 🚀 Guide de Démarrage Rapide - VoyageTogo

## ⚡ Installation & Démarrage en 5 minutes

### 1️⃣ Prérequis système

Assurez-vous d'avoir installé :
- **Java 21+** (`java -version`)
- **Maven 3.6+** (`mvn -version`)
- **Node.js 18+** (`node -version`)
- **PostgreSQL 12+** (`psql --version`)

### 2️⃣ Configuration des bases de données

```bash
# Installation automatique de toutes les bases et données
./database/init-all-data.sh
```

**Résultat attendu :**
- 12 bases de données créées
- Utilisateur `voyage_user` configuré
- Données de test insérées

### 3️⃣ Configuration automatique des services

```bash
# Configuration automatique de tous les application.properties
./configure-services.sh
```

**Résultat attendu :**
- Tous les services configurés avec PostgreSQL
- Ports dédiés assignés
- Configuration CORS activée

### 4️⃣ Démarrage de l'application complète

```bash
# Démarrage automatique de tous les services
./start-all-services.sh
```

**Ou démarrage manuel :**

**Terminal 1 - Frontend :**
```bash
cd frontend
npm install
npm run dev
```

**Terminal 2 - Services backend :**
```bash
./start-all-services.sh
```

### 5️⃣ Accès à l'application

- **Frontend** : http://localhost:5173
- **API Gateway** : http://localhost:8070 (optionnel)

---

## 🔌 Vérification des Services

### Tester le statut des services

```bash
# Vérifier que tous les ports sont ouverts
for port in 8080 8081 8082 8083 8084 8085 8086 8087 8088 8089 8090 8091; do
  if lsof -Pi :$port -sTCP:LISTEN -t >/dev/null; then
    echo "✅ Port $port: OUVERT"
  else
    echo "❌ Port $port: FERMÉ"
  fi
done
```

### Tester les APIs

```bash
# Test de l'authentification
curl -X POST http://localhost:8081/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email": "jean.dupont@email.com", "motDePasse": "password123"}'

# Test des trajets
curl http://localhost:8082/api/trajets

# Test de la disponibilité
curl http://localhost:8083/api/availability/trajet/1
```

---

## 📋 Comptes de test

| Email | Mot de passe | Rôle |
|-------|-------------|------|
| jean.dupont@email.com | password123 | Utilisateur |
| marie.martin@email.com | password123 | Utilisateur |
| admin@voyagetogo.com | password123 | Administrateur |

---

## 🛑 Arrêt de l'application

```bash
# Arrêt propre de tous les services
./stop-all-services.sh

# Ou arrêt manuel
pkill -f "spring-boot:run"
pkill -f "vite"
```

---

## 🔧 Dépannage rapide

### Problème : "Port déjà utilisé"
```bash
# Identifier le processus
lsof -ti:8081 | xargs kill -9

# Ou arrêter tous les services
./stop-all-services.sh
```

### Problème : "Connexion refusée à PostgreSQL"
```bash
# Vérifier que PostgreSQL fonctionne
sudo systemctl status postgresql

# Redémarrer si nécessaire
sudo systemctl restart postgresql

# Vérifier la configuration
./database/init-all-data.sh
```

### Problème : "Erreur de compilation Maven"
```bash
# Nettoyer et recompiler
cd service-problematic
mvn clean compile

# Vérifier les dépendances
mvn dependency:tree
```

### Problème : "CORS error dans le navigateur"
- ✅ Vérifié : Tous les services ont CORS configuré
- Vérifier que le frontend accède à `localhost` (pas `127.0.0.1`)

---

## 📊 Architecture des services

```
Frontend (React/Vite) :5173
├── Authentification     :8081
├── Réservation         :8082
├── Disponibilité       :8083
├── Tarification        :8084
├── Commandes           :8085
├── Facturation         :8086
├── Profil Utilisateur  :8087
├── Avis               :8088
├── Support             :8089
├── Analyses            :8090
├── Notifications       :8091
└── Paiement            :8080
```

---

## 🎯 Flux utilisateur complet

1. **Inscription/Connexion** → Service Authentification
2. **Consultation des trajets** → Service Réservation
3. **Vérification disponibilité** → Service Disponibilité
4. **Calcul du prix** → Service Tarification
5. **Réservation** → Service Commandes
6. **Paiement** → Service Paiement
7. **Facturation** → Service Facturation
8. **Notification** → Service Notifications
9. **Avis** → Service Avis
10. **Support** → Service Support
11. **Analytics** → Service Analyses

---

## 📚 Scripts disponibles

| Script | Description |
|--------|-------------|
| `./database/init-all-data.sh` | Initialisation complète des BD |
| `./configure-services.sh` | Configuration automatique des services |
| `./start-all-services.sh` | Démarrage de tous les services |
| `./stop-all-services.sh` | Arrêt de tous les services |

---

## 🔍 Logs et monitoring

### Logs des services
```bash
# Logs en temps réel
tail -f service-disponibilite/service.log

# Tous les logs
find . -name "service.log" -exec tail -20 {} \;
```

### Statistiques des données
```sql
-- Connexion à une base
PGPASSWORD=voyage2024 psql -h localhost -U voyage_user -d voyage_auth_db

-- Nombre d'utilisateurs
SELECT COUNT(*) FROM users;

-- Nombre de réservations
SELECT COUNT(*) FROM orders;

-- Chiffre d'affaires
SELECT SUM(total_amount) FROM payments WHERE status = 'COMPLETED';
```

---

## 🚀 Déploiement en production

### Variables d'environnement
```bash
export SPRING_PROFILES_ACTIVE=production
export POSTGRES_HOST=your-prod-db-host
export POSTGRES_PASSWORD=your-secure-password
export JWT_SECRET=your-256-bit-secret
```

### Build pour production
```bash
# Frontend
cd frontend && npm run build

# Services (exemple)
cd service-disponibilite
mvn clean package -DskipTests
java -jar target/*.jar
```

---

## 📞 Support

En cas de problème :
1. Vérifier les logs : `tail -f service-*/service.log`
2. Tester les connexions : `curl http://localhost:PORT/health`
3. Vérifier PostgreSQL : `pg_isready -h localhost`
4. Redémarrer proprement : `./stop-all-services.sh && ./start-all-services.sh`

---

**Prêt à voyager ?** 🚀 Lancez `./start-all-services.sh` et ouvrez http://localhost:5173 !
