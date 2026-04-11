package com.example.paiement_service.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.example.paiement_service.model.Paiement;

@Repository
public interface PaiementRepository extends JpaRepository<Paiement, String> {
}
