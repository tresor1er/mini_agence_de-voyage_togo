package com.example.paiement_service.controller;

import com.example.paiement_service.dto.PaiementRequest;
import com.example.paiement_service.model.Paiement;
import com.example.paiement_service.service.PaiementService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/paiements")
public class PaiementController {

    @Autowired
    private PaiementService paiementService;

    @PostMapping
    public ResponseEntity<Paiement> effectuerPaiement(@RequestBody PaiementRequest request) {
        return ResponseEntity.ok(paiementService.traiterPaiement(request));
    }
}
