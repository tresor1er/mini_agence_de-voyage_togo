# 🌍 Mini Agence de Voyage Togo - Plateforme de Réservation

![Bannière du Projet](https://via.placeholder.com/1200x300.png?text=Mini+Agence+de+Voyage+Togo)

## 📌 À propos du Projet

Ce projet est une plateforme complète et moderne de gestion de réservations de voyages, conçue avec une architecture **Microservices** robuste (Spring Boot) et une interface utilisateur en 3D/immersive (React).

L'objectif principal de cette application est de numériser et de faciliter la réservation de trajets de bus, tout en gérant l'ensemble des opérations d'une agence de voyage : comptes utilisateurs, tarification dynamique, paiements sécurisés et notifications en temps réel.

---

## 🚀 Fonctionnalités Principales

- **🛡️ Authentification & Sécurité :** Gestion des utilisateurs, Inscription, Connexion sécurisées.
- **🚌 Réservation de Trajets :** Consultation des disponibilités et réservation de billets de bus/voyage.
- **💳 Système de Paiement :** Traitement des paiements pour valider les réservations.
- **📧 Notifications :** Envoi de notifications système aux utilisateurs pour confirmer leurs actions.
- **💰 Tarification & Promotions :** Gestion des prix dynamiques et des offres promotionnelles.
- **🙋 Support Client :** Création et suivi de tickets de support pour l'aide aux voyageurs.
- **🌐 Interface Frontend Moderne :** Application Web dynamique, stylisée en noir et bleu pour une expérience Premium.

---

## 🏗️ Architecture du Projet

Le backend est divisé en plusieurs microservices autonomes pour garantir l'évolutivité (scalabilité) et faciliter la maintenance :

- `authentification-service` : Gère les comptes et la sécurité.
- `reservation-service` : Gère le catalogue de trajets et les réservations.
- `paiement-service` : Valide et enregistre les transactions financières.
- `notification-service` : S'occupe de l'envoi des messages.
- `service-passerelle` (API Gateway) : Point d'entrée unique pour acheminer les requêtes du frontend vers les microservices.
- `service-tarification`, `service-profil-utilisateur`, `service-support`, etc.

**Technologies Backend :** Java, Spring Boot, Spring Cloud, PostgreSQL, Maven.
**Technologies Frontend :** React.js, CSS Vanilla/Moderne.

---

## 📸 Aperçu du Projet (Screenshots)

*(Vous pouvez ajouter ici vos propres captures d'écran en remplaçant les liens d'espace réservé ci-dessous par les images de votre application !)*

| Page d'Accueil | Espace Utilisateur |
| :---: | :---: |
| ![Accueil](https://via.placeholder.com/400x250.png?text=Apercu+Application) | ![Dashboard](https://via.placeholder.com/400x250.png?text=Tableau+de+Bord) |

---

## 💻 Comment lancer le projet localement ?

### Prérequis
- Java 17+
- Node.js & npm (pour le frontend)
- PostgreSQL (Serveur de Base de données en cours d'exécution)

### Étapes d'installation

1. **Cloner le projet**
   ```bash
   git clone https://github.com/tresor1er/mini_agence_de-voyage_togo.git
   cd mini_agence_de-voyage_togo
   ```

2. **Démarrer les Microservices Backend**
   Vous pouvez utiliser le script fourni pour démarrer tous les services en même temps :
   ```bash
   chmod +x start-all-services.sh
   ./start-all-services.sh
   ```

3. **Démarrer le Frontend React**
   ```bash
   cd frontend
   npm install
   npm start
   ```
   L'application web sera alors accessible sur `http://localhost:3000`.

---

## 🔗 Démonstration en Ligne / Projet Live

Vous pouvez déployer **gratuitement** et en un clic l'interface utilisateur (Frontend) sur Vercel grâce à ce bouton :

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/tresor1er/mini_agence_de-voyage_togo&root-directory=frontend)

> **🌟 Lien vers l'application :** [https://mini-agence-de-voyage-togo.vercel.app](https://mini-agence-de-voyage-togo.vercel.app)

> 🚧 **Information concernant l'hébergement Backend :** Le déploiement complet d'une architecture à plusieurs microservices (Spring Boot, PostgreSQL) nécessite des serveurs dédiés (AWS, Google Cloud, Render). Le code source présent sur ce dépôt est complet et prêt pour la production.

---
**Développé avec passion pour faciliter les voyages au Togo ! 🇹🇬**
