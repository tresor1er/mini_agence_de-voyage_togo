package com.example.reservation_service.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.example.reservation_service.model.Reservation;

@Repository
public interface ReservationRepository extends JpaRepository<Reservation, String> {
}
