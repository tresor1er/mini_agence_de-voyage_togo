package com.example.availability_service.service;

import com.example.availability_service.model.TrajetAvailability;
import com.example.availability_service.repository.TrajetAvailabilityRepository;
import java.util.Optional;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AvailabilityService {
    private final TrajetAvailabilityRepository repository;

    public AvailabilityService(TrajetAvailabilityRepository repository) {
        this.repository = repository;
    }

    public Optional<TrajetAvailability> getAvailability(Long trajetId) {
        return repository.findByTrajetId(trajetId);
    }

    @Transactional
    public TrajetAvailability reserveSeats(Long trajetId, int seats) {
        TrajetAvailability availability = repository.findByTrajetId(trajetId)
                .orElseThrow(() -> new IllegalArgumentException("Trajet non trouvé"));
        if (availability.getAvailableSeats() < seats) {
            throw new IllegalArgumentException("Places insuffisantes");
        }
        availability.setAvailableSeats(availability.getAvailableSeats() - seats);
        return repository.save(availability);
    }
}
