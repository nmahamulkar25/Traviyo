import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-carousel',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './carousel.component.html',
  styleUrls: ['./carousel.component.css']
})
export class CarouselComponent {

  slides = [
    {
      title: 'Nainital Mussoorie Haridwar',
      subtitle: 'Nainital Mussoorie Corbett',
      days: '6 Days | 22 Dec',
      price: '₹52,000',
      joiningPrice: '₹45,000',
      image: 'assets/slide1.jpeg'
    },
    {
      title: 'Goa Special Tour',
      subtitle: 'North & South Goa',
      days: '4 Days | 15 Jan',
      price: '₹30,000',
      joiningPrice: '₹25,000',
      image: 'assets/slide2.jpeg'
    },
    {
      title: 'Kashmir Paradise Tour',
      subtitle: 'Srinagar | Gulmarg | Pahalgam',
      days: '7 Days | 12 Feb',
      price: '₹60,000',
      joiningPrice: '₹52,000',
      image: 'assets/slide3.jpeg'
    }
  ];

  currentIndex = 0;

  prev() {
    this.currentIndex =
      (this.currentIndex - 1 + this.slides.length) % this.slides.length;
  }

  next() {
    this.currentIndex =
      (this.currentIndex + 1) % this.slides.length;
  }
}
