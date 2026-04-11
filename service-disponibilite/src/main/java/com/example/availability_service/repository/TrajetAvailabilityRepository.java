package com.example.availability_service.repository;

import com.example.availability_service.model.TrajetAvailability;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface TrajetAvailabilityRepository extends JpaRepository<TrajetAvailability, Long> {
    Optional<TrajetAvailability> findByTrajetId(Long trajetId);
}
