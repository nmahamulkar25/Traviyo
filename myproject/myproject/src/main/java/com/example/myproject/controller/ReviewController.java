package com.example.myproject.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.myproject.model.Review;
import com.example.myproject.service.ReviewService;

@RestController
@RequestMapping("/api/reviews")
@CrossOrigin(origins="http://localhost:4200")   
public class ReviewController {

    @Autowired
    private ReviewService reviewService;

    
    @PostMapping
    public Review saveReview(@RequestBody Review review) {
        return reviewService.saveReview(review);
    }

  
    @GetMapping
    public List<Review> getAllReviews() {
        return reviewService.getAllReviews();
    }
}