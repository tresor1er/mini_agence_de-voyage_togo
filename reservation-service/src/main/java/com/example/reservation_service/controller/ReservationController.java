package com.example.reservation_service.controller;

import com.example.reservation_service.dto.ReservationRequest;
import com.example.reservation_service.model.Reservation;
import com.example.reservation_service.model.Trajet;
import com.example.reservation_service.service.ReservationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
public class ReservationController {

    @Autowired
    private ReservationService reservationService;

    @GetMapping("/trajets")
    public ResponseEntity<List<Trajet>> listerTrajets() {
        return ResponseEntity.ok(reservationService.listerTrajets());
    }

    @PostMapping("/trajets")
    public ResponseEntity<String> ajouterTrajet(@RequestBody Trajet trajet) {
        reservationService.ajouterTrajet(trajet);
        return ResponseEntity.ok("Trajet ajouté avec succès");
    }

    @PostMapping("/reservations")
    public ResponseEntity<Reservation> reserver(@RequestBody ReservationRequest request) {
        return ResponseEntity.ok(reservationService.reserver(request));
    }
}
