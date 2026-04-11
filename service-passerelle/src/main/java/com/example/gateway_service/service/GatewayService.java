package com.example.gateway_service.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

@Service
public class GatewayService {
    private final RestTemplate restTemplate;

    @Value("${service.availability}")
    private String availabilityUrl;

    @Value("${service.order}")
    private String orderUrl;

    @Value("${service.email}")
    private String emailUrl;

    public GatewayService(RestTemplate restTemplate) {
        this.restTemplate = restTemplate;
    }

    public ResponseEntity<String> forwardToAvailability(Long trajetId) {
        String url = availabilityUrl + "/api/availability/" + trajetId;
        return restTemplate.exchange(url, HttpMethod.GET, new HttpEntity<>(buildHeaders()), String.class);
    }

    public ResponseEntity<String> forwardOrder(String payload) {
        String url = orderUrl + "/api/orders";
        return restTemplate.postForEntity(url, new HttpEntity<>(payload, buildHeaders()), String.class);
    }

    public ResponseEntity<String> forwardEmail(String payload) {
        String url = emailUrl + "/api/notifications/email";
        return restTemplate.postForEntity(url, new HttpEntity<>(payload, buildHeaders()), String.class);
    }

    private HttpHeaders buildHeaders() {
        HttpHeaders headers = new HttpHeaders();
        headers.set("Authorization", "Bearer gateway-token");
        headers.set("Content-Type", "application/json");
        return headers;
    }
}
