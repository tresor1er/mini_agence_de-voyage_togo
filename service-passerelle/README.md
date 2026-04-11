# Service Passerelle (Gateway Service)

## 🎯 Rôle
Point d'entrée unique pour le front-end. Relaie les requêtes vers les microservices appropriés.

## 📋 Fonctionnalités
- Routage des requêtes vers les services
- Authentification centralisée
- Agrégation des réponses
- Gestion des erreurs de communication

## 🔗 Endpoints API
- `GET /api/gateway/availability/{trajetId}` - Relai vers availability-service
- `POST /api/gateway/orders` - Relai vers order-service
- `POST /api/gateway/email` - Relai vers email-service

## 🔌 Services relayés
- Availability Service (8083)
- Order Service (8085)
- Pricing Service (8084)
- Facturation Service (8086)
- User Profile Service (8087)
- Review Service (8088)
- Support Service (8089)
- Analytics Service (8090)
- Email Service (8091)

## 📡 Port
Port: `8070`

## 🔐 Sécurité
- Token d'authentification: `Bearer gateway-token`
- Headers applicatifs
