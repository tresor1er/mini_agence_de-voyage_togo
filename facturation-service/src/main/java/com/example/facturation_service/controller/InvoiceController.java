package com.example.facturation_service.controller;

import com.example.facturation_service.model.Invoice;
import com.example.facturation_service.service.FacturationService;
import java.util.List;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/invoices")
public class InvoiceController {
    private final FacturationService service;

    public InvoiceController(FacturationService service) {
        this.service = service;
    }

    @PostMapping
    public ResponseEntity<Invoice> createInvoice(@RequestBody Invoice invoice) {
        return ResponseEntity.ok(service.createInvoice(invoice));
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<List<Invoice>> getInvoices(@PathVariable Long userId) {
        return ResponseEntity.ok(service.getInvoicesByUser(userId));
    }
}
