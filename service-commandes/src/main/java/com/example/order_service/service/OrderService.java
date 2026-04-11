package com.example.order_service.service;

import com.example.order_service.model.OrderStatus;
import com.example.order_service.model.ReservationOrder;
import com.example.order_service.repository.ReservationOrderRepository;
import java.time.LocalDateTime;
import java.util.List;
import org.springframework.stereotype.Service;

@Service
public class OrderService {
    private final ReservationOrderRepository repository;

    public OrderService(ReservationOrderRepository repository) {
        this.repository = repository;
    }

    public ReservationOrder createOrder(ReservationOrder order) {
        order.setStatus(OrderStatus.PENDING);
        order.setCreatedAt(LocalDateTime.now());
        return repository.save(order);
    }

    public ReservationOrder updateStatus(Long orderId, OrderStatus status) {
        ReservationOrder order = repository.findById(orderId)
                .orElseThrow(() -> new IllegalArgumentException("Commande introuvable"));
        order.setStatus(status);
        return repository.save(order);
    }

    public List<ReservationOrder> findByUserId(Long userId) {
        return repository.findByUserId(userId);
    }
}
