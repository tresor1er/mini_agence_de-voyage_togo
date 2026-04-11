package com.example.paiement_service.service;

import com.example.paiement_service.dto.PaiementRequest;
import com.example.paiement_service.model.Paiement;
import com.example.paiement_service.repository.PaiementRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
public class PaiementService {

    @Autowired
    private PaiementRepository paiementRepository;

    public Paiement traiterPaiement(PaiementRequest request) {
        Paiement paiement = new Paiement();
        paiement.setReservationId(request.getReservationId());
        paiement.setMontant(request.getMontant());
        paiement.setDatePaiement(LocalDateTime.now());
        
        // Simulating simple payment logic
        if (request.getMontant() != null && request.getMontant() > 0) {
            paiement.setStatut("REUSSI");
        } else {
            paiement.setStatut("ECHOUE");
        }
        
        return paiementRepository.save(paiement);
    }
}
