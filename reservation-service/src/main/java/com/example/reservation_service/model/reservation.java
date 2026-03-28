package com.example.reservation_service.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Entity
@Getter
@Setter
@Table(name = "reservation", uniqueConstraints = {
    @UniqueConstraint(columnNames = {"trajetId", "nombreSiegesTotal"}),
    @UniqueConstraint(columnNames = {"cleIdempotence"})
})
public class reservation {
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private String id;

    private String email;
    private String motDePasse;
    private String nomComplet;
}