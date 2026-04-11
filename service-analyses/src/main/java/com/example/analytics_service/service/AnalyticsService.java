package com.example.analytics_service.service;

import com.example.analytics_service.model.AnalyticsEvent;
import com.example.analytics_service.repository.AnalyticsEventRepository;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;
import org.springframework.stereotype.Service;

@Service
public class AnalyticsService {
    private final AnalyticsEventRepository repository;

    public AnalyticsService(AnalyticsEventRepository repository) {
        this.repository = repository;
    }

    public AnalyticsEvent logEvent(AnalyticsEvent event) {
        event.setCreatedAt(LocalDateTime.now());
        return repository.save(event);
    }

    public Map<Long, Long> findTopTrajets() {
        return repository.findAll().stream()
                .collect(Collectors.groupingBy(AnalyticsEvent::getTrajetId, Collectors.counting()));
    }
}
