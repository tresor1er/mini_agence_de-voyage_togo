package com.example.reservation_service.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Entity
@Getter
@Setter
@Table(name = "reservations")
public class Reservation {
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private String id;

    private String trajetId;
    private String utilisateurId;
    private Integer nombreSieges;
    private String statut; // e.g. "EN_ATTENTE", "CONFIRMEE", "ANNULEE"
}
