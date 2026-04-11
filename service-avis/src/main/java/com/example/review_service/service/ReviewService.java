package com.example.review_service.service;

import com.example.review_service.model.Review;
import com.example.review_service.repository.ReviewRepository;
import java.time.LocalDateTime;
import java.util.List;
import org.springframework.stereotype.Service;

@Service
public class ReviewService {
    private final ReviewRepository repository;

    public ReviewService(ReviewRepository repository) {
        this.repository = repository;
    }

    public Review saveReview(Review review) {
        review.setCreatedAt(LocalDateTime.now());
        return repository.save(review);
    }

    public List<Review> getReviewsByTrajet(Long trajetId) {
        return repository.findByTrajetId(trajetId);
    }
}
