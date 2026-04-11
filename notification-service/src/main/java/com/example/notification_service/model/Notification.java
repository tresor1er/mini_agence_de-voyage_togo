package com.example.notification_service.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import java.time.LocalDateTime;

@Entity
@Getter
@Setter
@Table(name = "notifications")
public class Notification {
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private String id;

    private String destinataireEmail;
    private String message;
    private String type; // e.g. "RESERVATION", "PAIEMENT"
    private LocalDateTime dateEnvoi;
}
