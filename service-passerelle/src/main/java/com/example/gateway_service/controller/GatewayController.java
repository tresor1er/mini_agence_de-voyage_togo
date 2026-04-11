package com.example.gateway_service.controller;

import com.example.gateway_service.service.GatewayService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/gateway")
public class GatewayController {
    private final GatewayService gatewayService;

    public GatewayController(GatewayService gatewayService) {
        this.gatewayService = gatewayService;
    }

    @GetMapping("/availability/{trajetId}")
    public ResponseEntity<String> getAvailability(@PathVariable Long trajetId) {
        return gatewayService.forwardToAvailability(trajetId);
    }

    @PostMapping("/orders")
    public ResponseEntity<String> createOrder(@RequestBody String payload) {
        return gatewayService.forwardOrder(payload);
    }

    @PostMapping("/email")
    public ResponseEntity<String> sendEmail(@RequestBody String payload) {
        return gatewayService.forwardEmail(payload);
    }
}
