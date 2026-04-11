# 🚐 VoyageTogo - Architecture Microservices

## 📋 Vue d'ensemble
Système de réservation de trajets interurbains basé sur une architecture microservices Spring Boot.

---

## 🏗️ Architecture des Microservices

### Core Services (Métier)

#### 1. **Availability Service** (Port 8083)
Gère la disponibilité des places par trajet.
- Vérifie les places libres
- Réserve des sièges
- Décrémente le stock

#### 2. **Pricing Service** (Port 8084)
Calcule les tarifs dynamiques.
- Classe de voyage (Standard/Business/Premium)
- Codes promotionnels
- Tarification en temps réel

#### 3. **Order Service** (Port 8085)
Orchestre les réservations.
- Création de commandes
- Suivi du statut (PENDING → CONFIRMED → CANCELED)
- Historique utilisateur

#### 4. **Facturation Service** (Port 8086)
Gère les factures et paiements.
- Génération de factures
- Historique des paiements
- Statuts de facturation

#### 5. **User Profile Service** (Port 8087)
Profils et préférences utilisateurs.
- Données personnelles
- Préférences de voyage
- Moyens de paiement
- Itinéraires favoris

#### 6. **Review Service** (Port 8088)
Avis et notes des voyageurs.
- Notes (1-5 étoiles)
- Commentaires
- Évaluation des compagnies

#### 7. **Support Service** (Port 8089)
Support client par tickets.
- Tickets (OPEN → IN_PROGRESS → RESOLVED)
- Chat support
- FAQ

#### 8. **Analytics Service** (Port 8090)
Données et statistiques d'usage.
- Événements utilisateurs
- Trajets populaires
- Taux de conversion

### Support Services

#### 9. **Email/SMS Service** (Port 8091)
Notifications et alertes.
- Confirmation de réservation
- Avis de paiement
- Alertes SMS

#### 10. **Gateway Service** (Port 8070)
Point d'entrée unique pour le front-end.
- Routage des requêtes
- Agrégation des services
- Authentification centralisée

---

## 🗄️ Bases de données
Chaque service a sa propre base PostgreSQL :
- `availabilitydb`
- `pricingdb`
- `orderdb`
- `facturationdb`
- `userprofiledb`
- `reviewdb`
- `supportdb`
- `analyticsdb`

---

## 🔄 Flux utilisateur type

```
1. Authentification (authentification-service)
   ↓
2. Recherche de trajets (reservation-service / availability-service)
   ↓
3. Sélection et calcul du prix (pricing-service)
   ↓
4. Création de commande (order-service)
   ↓
5. Paiement (paiement-service)
   ↓
6. Facturation (facturation-service)
   ↓
7. Notification (email-service / notification-service)
   ↓
8. Support si besoin (support-service)
```

---

## 🚀 Démarrage des services

```bash
# Availability Service
mvn -f availability-service/pom.xml spring-boot:run

# Pricing Service
mvn -f pricing-service/pom.xml spring-boot:run

# Order Service
mvn -f order-service/pom.xml spring-boot:run

# Facturation Service
mvn -f facturation-service/pom.xml spring-boot:run

# User Profile Service
mvn -f user-profile-service/pom.xml spring-boot:run

# Review Service
mvn -f review-service/pom.xml spring-boot:run

# Support Service
mvn -f support-service/pom.xml spring-boot:run

# Analytics Service
mvn -f analytics-service/pom.xml spring-boot:run

# Email Service
mvn -f email-service/pom.xml spring-boot:run

# Gateway Service (dernière)
mvn -f gateway-service/pom.xml spring-boot:run
```

---

## 📱 Services existants

- **authentification-service** (Port 8081) - Gestion des utilisateurs et JWT
- **reservation-service** (Port 8082) - Réservations
- **notification-service** - Notifications
- **paiement-service** - Paiements
- **frontend** (Vite + React) - Interface utilisateur

---

## 🔌 Points d'intégration avec le frontend

Le frontend (Vite + React) communique via :
- **Gateway Service** sur le port 8070 (recommandé)
- Ou directement avec les services individuels

URL de base : `http://localhost:8070/api/gateway`

---

## 📊 Structure des données

### Commande type (Order)
```json
{
  "id": 1,
  "userId": 123,
  "trajetId": 456,
  "seats": 2,
  "totalPrice": 50000,
  "status": "CONFIRMED",
  "createdAt": "2026-04-11T17:00:00"
}
```

### Facture type (Invoice)
```json
{
  "id": 1,
  "orderId": 1,
  "userId": 123,
  "amount": 50000,
  "issuedAt": "2026-04-11T17:00:00",
  "status": "ISSUED"
}
```

---

## 🛠️ Technologies

- **Framework** : Spring Boot 4.0.3
- **JDK** : 21
- **ORM** : JPA/Hibernate
- **DB** : PostgreSQL
- **Build** : Maven

---

## 📝 Notes importantes

1. Chaque service est **indépendant** et peut fonctionner isolément
2. Les services **partagent** le même pattern (Controller → Service → Repository)
3. Utilisez le **Gateway Service** pour centraliser les appels depuis le frontend
4. Les données sont **isolées** par service (Database per Service pattern)

---

## 🔒 Sécurité

- Token d'authentification requis pour la plupart des services
- Headers HTTP appliqués (Content-Type, Authorization)
- Isolation des données par utilisateur dans les requêtes

---

Pour plus de détails, consultez le README de chaque service.
