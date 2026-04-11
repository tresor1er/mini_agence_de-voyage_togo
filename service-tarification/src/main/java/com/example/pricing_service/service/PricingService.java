package com.example.pricing_service.service;

import com.example.pricing_service.dto.PricingRequest;
import com.example.pricing_service.model.Promotion;
import com.example.pricing_service.repository.PromotionRepository;
import java.util.Optional;
import org.springframework.stereotype.Service;

@Service
public class PricingService {
    private final PromotionRepository repository;

    public PricingService(PromotionRepository repository) {
        this.repository = repository;
    }

    public double calculatePrice(PricingRequest request) {
        double multiplier = switch (request.getTravelClass().toLowerCase()) {
            case "premium" -> 1.5;
            case "business" -> 1.3;
            default -> 1.0;
        };
        double price = request.getBasePrice() * multiplier;
        Optional<Promotion> promotion = findValidPromotion(request.getPromotionCode(), request.getDepartureDate());
        if (promotion.isPresent()) {
            price *= 1 - promotion.get().getDiscountRate();
        }
        return Math.round(price * 100.0) / 100.0;
    }

    private Optional<Promotion> findValidPromotion(String code, java.time.LocalDate date) {
        if (code == null || code.isBlank()) {
            return Optional.empty();
        }
        return repository.findAll().stream()
                .filter(p -> p.getCode().equalsIgnoreCase(code))
                .filter(p -> !date.isBefore(p.getValidFrom()) && !date.isAfter(p.getValidUntil()))
                .findFirst();
    }
}
