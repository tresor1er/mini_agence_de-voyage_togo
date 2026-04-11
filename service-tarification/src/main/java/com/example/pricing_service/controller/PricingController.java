package com.example.pricing_service.controller;

import com.example.pricing_service.dto.PricingRequest;
import com.example.pricing_service.service.PricingService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/pricing")
public class PricingController {
    private final PricingService service;

    public PricingController(PricingService service) {
        this.service = service;
    }

    @PostMapping("/calculate")
    public ResponseEntity<Double> calculate(@RequestBody PricingRequest request) {
        return ResponseEntity.ok(service.calculatePrice(request));
    }
}
