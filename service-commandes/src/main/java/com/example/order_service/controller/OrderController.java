package com.example.order_service.controller;

import com.example.order_service.model.OrderStatus;
import com.example.order_service.model.ReservationOrder;
import com.example.order_service.service.OrderService;
import java.util.List;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/orders")
public class OrderController {
    private final OrderService service;

    public OrderController(OrderService service) {
        this.service = service;
    }

    @PostMapping
    public ResponseEntity<ReservationOrder> createOrder(@RequestBody ReservationOrder order) {
        return ResponseEntity.ok(service.createOrder(order));
    }

    @PutMapping("/{orderId}/status/{status}")
    public ResponseEntity<ReservationOrder> updateStatus(@PathVariable Long orderId, @PathVariable OrderStatus status) {
        return ResponseEntity.ok(service.updateStatus(orderId, status));
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<List<ReservationOrder>> getOrdersByUser(@PathVariable Long userId) {
        return ResponseEntity.ok(service.findByUserId(userId));
    }
}
