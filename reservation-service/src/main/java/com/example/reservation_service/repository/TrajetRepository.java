package com.example.reservation_service.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.example.reservation_service.model.Trajet;

@Repository
public interface TrajetRepository extends JpaRepository<Trajet, String> {
}
