package com.example.analytics_service.controller;

import com.example.analytics_service.model.AnalyticsEvent;
import com.example.analytics_service.service.AnalyticsService;
import java.util.Map;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/analytics")
public class AnalyticsController {
    private final AnalyticsService service;

    public AnalyticsController(AnalyticsService service) {
        this.service = service;
    }

    @PostMapping("/events")
    public ResponseEntity<AnalyticsEvent> logEvent(@RequestBody AnalyticsEvent event) {
        return ResponseEntity.ok(service.logEvent(event));
    }

    @GetMapping("/top-trajets")
    public ResponseEntity<Map<Long, Long>> topTrajets() {
        return ResponseEntity.ok(service.findTopTrajets());
    }
}
