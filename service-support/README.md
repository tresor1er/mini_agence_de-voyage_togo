# Service de Support (Support Service)

## 🎯 Rôle
Gère le support client via tickets, chat et FAQ.

## 📋 Fonctionnalités
- Créer des tickets de support
- Suivi du statut des tickets (OPEN → IN_PROGRESS → RESOLVED)
- Réponse du support client
- Historique des tickets

## 🔗 Endpoints API
- `POST /api/support/tickets` - Créer un ticket de support
- `GET /api/support/tickets` - Lister tous les tickets
- `PUT /api/support/tickets/{ticketId}` - Mettre à jour/répondre à un ticket

## 💾 Base de données
- Port: `8089`
- DB: `supportdb`
- Table: `support_ticket`

## 📦 Entités
- `SupportTicket` - Ticket d'assistance
- `TicketStatus` - Enum: OPEN, IN_PROGRESS, RESOLVED

## 📞 Cycle de vie d'un ticket
OPEN (créé) → IN_PROGRESS (assigné) → RESOLVED (réponse fournie)
