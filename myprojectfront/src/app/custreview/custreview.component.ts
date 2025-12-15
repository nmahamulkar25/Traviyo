import { Component } from '@angular/core';
import { ReviewService } from '../services/review.service';
import { Review } from '../model/review';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-custreview',
  standalone: true,
  imports: [CommonModule, FormsModule,RouterLink],
  templateUrl: './custreview.component.html',
  styleUrl: './custreview.component.css'
})
export class CustreviewComponent {
r: Review = new Review();
ratings: number[] = [1, 2, 3, 4, 5];
successMessage: string = '';
errorMessage: string = '';

constructor(private reviewService: ReviewService) { }

submitReview(): void {
this.reviewService.saveReview(this.r).subscribe({
next: (data) => {
this.successMessage = 'Thank you! Your review has been submitted.';
this.errorMessage = '';
this.r = new Review(); // Reset form
}
});
}
}
