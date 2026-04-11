package com.example.facturation_service.service;

import com.example.facturation_service.model.Invoice;
import com.example.facturation_service.repository.InvoiceRepository;
import java.time.LocalDateTime;
import java.util.List;
import org.springframework.stereotype.Service;

@Service
public class FacturationService {
    private final InvoiceRepository repository;

    public FacturationService(InvoiceRepository repository) {
        this.repository = repository;
    }

    public Invoice createInvoice(Invoice invoice) {
        invoice.setIssuedAt(LocalDateTime.now());
        invoice.setStatus("ISSUED");
        return repository.save(invoice);
    }

    public List<Invoice> getInvoicesByUser(Long userId) {
        return repository.findByUserId(userId);
    }
}
