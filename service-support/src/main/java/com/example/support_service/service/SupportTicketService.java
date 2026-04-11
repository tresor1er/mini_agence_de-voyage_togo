package com.example.support_service.service;

import com.example.support_service.model.SupportTicket;
import com.example.support_service.repository.SupportTicketRepository;
import java.time.LocalDateTime;
import java.util.List;
import org.springframework.stereotype.Service;

@Service
public class SupportTicketService {
    private final SupportTicketRepository repository;

    public SupportTicketService(SupportTicketRepository repository) {
        this.repository = repository;
    }

    public SupportTicket createTicket(SupportTicket ticket) {
        ticket.setStatus(com.example.support_service.model.TicketStatus.OPEN);
        ticket.setCreatedAt(LocalDateTime.now());
        return repository.save(ticket);
    }

    public SupportTicket updateTicket(Long ticketId, SupportTicket update) {
        SupportTicket ticket = repository.findById(ticketId)
                .orElseThrow(() -> new IllegalArgumentException("Ticket introuvable"));
        ticket.setResponse(update.getResponse());
        ticket.setStatus(update.getStatus());
        return repository.save(ticket);
    }

    public List<SupportTicket> listTickets() {
        return repository.findAll();
    }
}
