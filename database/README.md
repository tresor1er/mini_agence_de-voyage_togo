# 🗄️ Configuration des Bases de Données - VoyageTogo

## 📋 Vue d'ensemble

Chaque microservice VoyageTogo utilise sa propre base de données PostgreSQL pour assurer l'isolation des données et l'indépendance des services.

## 🗃️ Bases de données requises

| Service | Base de données | Port | Description |
|---------|----------------|------|-------------|
| Authentification | `voyage_auth_db` | 8081 | Utilisateurs et authentification |
| Réservation | `voyage_reservation_db` | 8082 | Trajets et réservations |
| Disponibilité | `voyage_availability_db` | 8083 | Disponibilité des places |
| Tarification | `voyage_pricing_db` | 8084 | Règles de tarification |
| Commandes | `voyage_order_db` | 8085 | Gestion des commandes |
| Facturation | `voyage_billing_db` | 8086 | Factures et paiements |
| Profil Utilisateur | `voyage_profile_db` | 8087 | Profils utilisateurs |
| Avis | `voyage_review_db` | 8088 | Système d'avis |
| Support | `voyage_support_db` | 8089 | Tickets de support |
| Analyses | `voyage_analytics_db` | 8090 | Logs et analytics |
| Notifications | `voyage_notification_db` | 8091 | Emails et SMS |
| Paiement | `voyage_payment_db` | 8080 | Transactions de paiement |

## 🚀 Installation rapide

### 1. Installer PostgreSQL

```bash
# Ubuntu/Debian
sudo apt update
sudo apt install postgresql postgresql-contrib

# CentOS/RHEL
sudo yum install postgresql-server postgresql-contrib
sudo postgresql-setup initdb

# macOS (avec Homebrew)
brew install postgresql
brew services start postgresql

# Démarrer le service
sudo systemctl start postgresql  # Linux
brew services start postgresql   # macOS
```

### 2. Créer l'utilisateur et les bases de données

```bash
# Se connecter en tant que superutilisateur PostgreSQL
sudo -u postgres psql

# Dans l'invite PostgreSQL, exécuter:
\i database/init-databases.sql
\q
```

### 3. Insérer les données de test

```bash
# Exécuter le script d'initialisation complet
./database/init-all-data.sh
```

## ⚙️ Configuration manuelle (alternative)

### Créer l'utilisateur

```sql
-- Se connecter à PostgreSQL
sudo -u postgres psql

-- Créer l'utilisateur
CREATE USER voyage_user WITH PASSWORD 'voyage2024';
ALTER USER voyage_user CREATEDB;

-- Quitter
\q
```

### Créer les bases de données manuellement

```sql
-- Se connecter à PostgreSQL
sudo -u postgres psql

-- Créer chaque base de données
CREATE DATABASE voyage_auth_db;
CREATE DATABASE voyage_reservation_db;
CREATE DATABASE voyage_availability_db;
CREATE DATABASE voyage_pricing_db;
CREATE DATABASE voyage_order_db;
CREATE DATABASE voyage_billing_db;
CREATE DATABASE voyage_profile_db;
CREATE DATABASE voyage_review_db;
CREATE DATABASE voyage_support_db;
CREATE DATABASE voyage_analytics_db;
CREATE DATABASE voyage_notification_db;
CREATE DATABASE voyage_payment_db;

-- Donner les permissions
GRANT ALL PRIVILEGES ON DATABASE voyage_auth_db TO voyage_user;
GRANT ALL PRIVILEGES ON DATABASE voyage_reservation_db TO voyage_user;
-- ... répéter pour chaque base

-- Quitter
\q
```

### Insérer les données manuellement

```bash
# Pour chaque service, exécuter le script correspondant
PGPASSWORD=voyage2024 psql -h localhost -U voyage_user -d voyage_auth_db -f database/init-auth-data.sql
PGPASSWORD=voyage2024 psql -h localhost -U voyage_user -d voyage_reservation_db -f database/init-reservation-data.sql
# ... répéter pour chaque script
```

## 🔧 Configuration des services Spring Boot

Mettre à jour le fichier `src/main/resources/application.properties` de chaque service :

### Service Authentification (8081)
```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/voyage_auth_db
spring.datasource.username=voyage_user
spring.datasource.password=voyage2024
spring.jpa.hibernate.ddl-auto=update
server.port=8081
```

### Service Réservation (8082)
```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/voyage_reservation_db
spring.datasource.username=voyage_user
spring.datasource.password=voyage2024
spring.jpa.hibernate.ddl-auto=update
server.port=8082
```

### Service Disponibilité (8083)
```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/voyage_availability_db
spring.datasource.username=voyage_user
spring.datasource.password=voyage2024
spring.jpa.hibernate.ddl-auto=update
server.port=8083
```

### Service Tarification (8084)
```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/voyage_pricing_db
spring.datasource.username=voyage_user
spring.datasource.password=voyage2024
spring.jpa.hibernate.ddl-auto=update
server.port=8084
```

### Service Commandes (8085)
```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/voyage_order_db
spring.datasource.username=voyage_user
spring.datasource.password=voyage2024
spring.jpa.hibernate.ddl-auto=update
server.port=8085
```

### Service Facturation (8086)
```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/voyage_billing_db
spring.datasource.username=voyage_user
spring.datasource.password=voyage2024
spring.jpa.hibernate.ddl-auto=update
server.port=8086
```

### Service Profil Utilisateur (8087)
```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/voyage_profile_db
spring.datasource.username=voyage_user
spring.datasource.password=voyage2024
spring.jpa.hibernate.ddl-auto=update
server.port=8087
```

### Service Avis (8088)
```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/voyage_review_db
spring.datasource.username=voyage_user
spring.datasource.password=voyage2024
spring.jpa.hibernate.ddl-auto=update
server.port=8088
```

### Service Support (8089)
```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/voyage_support_db
spring.datasource.username=voyage_user
spring.datasource.password=voyage2024
spring.jpa.hibernate.ddl-auto=update
server.port=8089
```

### Service Analyses (8090)
```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/voyage_analytics_db
spring.datasource.username=voyage_user
spring.datasource.password=voyage2024
spring.jpa.hibernate.ddl-auto=update
server.port=8090
```

### Service Notifications (8091)
```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/voyage_notification_db
spring.datasource.username=voyage_user
spring.datasource.password=voyage2024
spring.jpa.hibernate.ddl-auto=update
server.port=8091
```

### Service Paiement (8080)
```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/voyage_payment_db
spring.datasource.username=voyage_user
spring.datasource.password=voyage2024
spring.jpa.hibernate.ddl-auto=update
server.port=8080
```

## 🧪 Données de test incluses

Chaque script de données crée :

- **Utilisateurs** : 5 comptes de test avec différents rôles
- **Trajets** : 13 trajets avec différentes classes (Standard, Premium, Business)
- **Réservations** : 10 commandes avec différents statuts
- **Factures** : Factures correspondantes aux commandes
- **Avis** : Évaluations des trajets par les utilisateurs
- **Tickets support** : Demandes d'assistance
- **Paiements** : Transactions avec différents moyens de paiement
- **Événements analytics** : Logs d'activité utilisateur
- **Règles de tarification** : Configuration des prix par route et classe
- **Disponibilité** : Places disponibles par trajet et date

## 🔍 Vérification de l'installation

### Tester la connexion aux bases

```bash
# Tester chaque base de données
PGPASSWORD=voyage2024 psql -h localhost -U voyage_user -d voyage_auth_db -c "SELECT COUNT(*) FROM users;"

# Vérifier que toutes les tables sont créées
PGPASSWORD=voyage2024 psql -h localhost -U voyage_user -d voyage_auth_db -c "\dt"
```

### Compter les enregistrements

```sql
-- Nombre d'utilisateurs
SELECT COUNT(*) FROM users;

-- Nombre de trajets
SELECT COUNT(*) FROM trajets;

-- Nombre de réservations
SELECT COUNT(*) FROM orders;

-- Nombre d'avis
SELECT COUNT(*) FROM reviews;
```

## 🚨 Dépannage

### Erreur de connexion
```bash
# Vérifier que PostgreSQL est en cours d'exécution
sudo systemctl status postgresql

# Vérifier les logs PostgreSQL
sudo tail -f /var/log/postgresql/postgresql-*.log
```

### Erreur d'authentification
```sql
-- Changer le mot de passe de l'utilisateur
ALTER USER voyage_user PASSWORD 'voyage2024';
```

### Base de données inexistante
```sql
-- Recréer une base de données
DROP DATABASE IF EXISTS voyage_auth_db;
CREATE DATABASE voyage_auth_db;
GRANT ALL PRIVILEGES ON DATABASE voyage_auth_db TO voyage_user;
```

### Tables manquantes
```bash
# Réexécuter le script de données
PGPASSWORD=voyage2024 psql -h localhost -U voyage_user -d voyage_auth_db -f database/init-auth-data.sql
```

## 📊 Statistiques des données de test

Après l'initialisation complète, vous devriez avoir :

- **5 utilisateurs** (1 admin, 4 clients)
- **13 trajets** (différentes routes et classes)
- **10 commandes** (différents statuts)
- **10 factures** (liées aux commandes)
- **10 avis** (sur différents trajets)
- **6 tickets support** (différents statuts)
- **10 paiements** (différents moyens)
- **15 événements analytics**
- **6 règles de tarification**
- **30+ disponibilités** (par trajet et date)

---

**Configuration terminée ?** Consultez `QUICK_START.md` pour démarrer l'application !