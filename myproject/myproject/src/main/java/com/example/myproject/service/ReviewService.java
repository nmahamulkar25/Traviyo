package com.example.myproject.service;

import java.util.List;

import com.example.myproject.model.Review;

public interface ReviewService {
    Review saveReview(Review review);
    List<Review> getAllReviews();
}