# Service d'Email et SMS (Email/Notification Service)

## 🎯 Rôle
Envoie des notifications par email et SMS pour les événements importants.

## 📋 Fonctionnalités
- Envoi d'emails de confirmation de réservation
- Envoi de SMS de notification
- Avis de paiement et facture
- Annulation et modifications

## 🔗 Endpoints API
- `POST /api/notifications/email` - Envoyer un email
- `POST /api/notifications/sms` - Envoyer un SMS

## 💾 Configuration
- Port: `8091`
- Serveur SMTP: localhost:1025
- Mode: Sandbox (test)

## 📦 DTOs
- `EmailRequest` - Email avec destinataire, sujet, corps
- `SmsRequest` - SMS avec numéro téléphone et message

## 📧 Cas d'utilisation
- Confirmation de réservation
- Paiement reçu
- Facture générée
- Ticket support créé
- Annulation validée
- Rappel 24h avant voyage
