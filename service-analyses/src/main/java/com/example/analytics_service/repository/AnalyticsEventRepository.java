package com.example.analytics_service.repository;

import com.example.analytics_service.model.AnalyticsEvent;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AnalyticsEventRepository extends JpaRepository<AnalyticsEvent, Long> {
    List<AnalyticsEvent> findByTrajetId(Long trajetId);
}
