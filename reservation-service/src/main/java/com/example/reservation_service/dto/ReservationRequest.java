package com.example.reservation_service.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ReservationRequest {
    private String trajetId;
    private String utilisateurId;
    private Integer nombreSieges;
}
