import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ReviewService {

  private apiUrl = 'http://localhost:9000/reviews'; 

  constructor(private http: HttpClient) {}

  // 👉 Get all reviews
  getAllReviews(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  // 👉 Save a new review
  saveReview(review: any): Observable<any> {
    return this.http.post<any>(this.apiUrl, review);
  }
}
