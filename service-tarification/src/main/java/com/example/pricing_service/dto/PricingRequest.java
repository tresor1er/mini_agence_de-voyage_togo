package com.example.pricing_service.dto;

import java.time.LocalDate;
import lombok.Data;

@Data
public class PricingRequest {
    private Long trajetId;
    private LocalDate departureDate;
    private String travelClass;
    private double basePrice;
    private String promotionCode;
}
