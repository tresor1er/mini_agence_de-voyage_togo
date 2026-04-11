package com.example.availability_service.controller;

import com.example.availability_service.model.TrajetAvailability;
import com.example.availability_service.service.AvailabilityService;
import java.util.Map;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/availability")
public class AvailabilityController {
    private final AvailabilityService service;

    public AvailabilityController(AvailabilityService service) {
        this.service = service;
    }

    @GetMapping("/{trajetId}")
    public ResponseEntity<TrajetAvailability> getAvailability(@PathVariable Long trajetId) {
        return service.getAvailability(trajetId)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping("/reserve")
    public ResponseEntity<TrajetAvailability> reserveSeats(@RequestBody Map<String, Object> payload) {
        Long trajetId = Long.valueOf(payload.get("trajetId").toString());
        int seats = Integer.parseInt(payload.get("seats").toString());
        return ResponseEntity.ok(service.reserveSeats(trajetId, seats));
    }
}
