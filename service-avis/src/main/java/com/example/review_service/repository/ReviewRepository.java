package com.example.review_service.repository;

import com.example.review_service.model.Review;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ReviewRepository extends JpaRepository<Review, Long> {
    List<Review> findByTrajetId(Long trajetId);
}
