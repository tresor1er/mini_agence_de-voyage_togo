package com.example.paiement_service.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import java.time.LocalDateTime;

@Entity
@Getter
@Setter
@Table(name = "paiements")
public class Paiement {
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private String id;

    private String reservationId;
    private Double montant;
    private LocalDateTime datePaiement;
    private String statut; // REUSSI, ECHOUE
}
