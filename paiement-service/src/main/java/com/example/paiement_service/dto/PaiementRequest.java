package com.example.paiement_service.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class PaiementRequest {
    private String reservationId;
    private Double montant;
}
