package com.example.order_service.repository;

import com.example.order_service.model.OrderStatus;
import com.example.order_service.model.ReservationOrder;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ReservationOrderRepository extends JpaRepository<ReservationOrder, Long> {
    List<ReservationOrder> findByUserId(Long userId);
    List<ReservationOrder> findByStatus(OrderStatus status);
}
