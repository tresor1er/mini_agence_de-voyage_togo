package com.example.support_service.controller;

import com.example.support_service.model.SupportTicket;
import com.example.support_service.service.SupportTicketService;
import java.util.List;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/support")
public class SupportTicketController {
    private final SupportTicketService service;

    public SupportTicketController(SupportTicketService service) {
        this.service = service;
    }

    @PostMapping("/tickets")
    public ResponseEntity<SupportTicket> createTicket(@RequestBody SupportTicket ticket) {
        return ResponseEntity.ok(service.createTicket(ticket));
    }

    @PutMapping("/tickets/{ticketId}")
    public ResponseEntity<SupportTicket> updateTicket(@PathVariable Long ticketId, @RequestBody SupportTicket ticket) {
        return ResponseEntity.ok(service.updateTicket(ticketId, ticket));
    }

    @GetMapping("/tickets")
    public ResponseEntity<List<SupportTicket>> listTickets() {
        return ResponseEntity.ok(service.listTickets());
    }
}
