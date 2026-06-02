import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-testimonials',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './testimonials.component.html',
  styleUrl: './testimonials.component.css'
})
export class TestimonialsComponent {
  testimonials = [
    { name: 'Rajesh Kumar', biz: 'Sri Murugan Home Textiles, Madurai', text: 'Panchajanya Textiles has been our trusted supplier for over 10 years. Their Bombay Dyeing and Trident range always sells well in our store. Reliable delivery and honest pricing.', rating: 5, initials: 'RK' },
    { name: 'Priya Subramaniam', biz: 'Lakshmi Fancy Store, Coimbatore', text: 'The Memoir Saughat gift collection has been a huge hit during wedding season. Panchajanya always ensures timely bulk supply even during peak season. Excellent service!', rating: 5, initials: 'PS' },
    { name: 'Mohammed Farook', biz: 'Al-Farook Traders, Chennai', text: 'Indo Count hospitality linen is in great demand from hotels in Chennai. Panchajanya delivers on time and the quality is always consistent. Our top supplier!', rating: 5, initials: 'MF' },
    { name: 'Kavitha Rajan', biz: 'GKR School Suppliers, Trichy', text: 'We rely on Panchajanya for all our school uniform fabric needs. They handle our large orders effortlessly and the CVC fabric quality is excellent. Highly recommended!', rating: 5, initials: 'KR' },
    { name: 'Senthil Nathan', biz: 'NSR Home Furnishings, Salem', text: 'Best distributor in Tamil Nadu for premium textiles. Their team is knowledgeable, helpful, and always goes the extra mile. The Trident bedsheets are our top-selling SKU.', rating: 5, initials: 'SN' },
    { name: 'Anitha Devi', biz: 'Krishna Enterprises, Tirunelveli', text: 'Competitive pricing, genuine products, and fast delivery. What more can a retailer ask for? Panchajanya Textiles is our first choice for home textiles.', rating: 5, initials: 'AD' },
  ];

  currentIndex = 0;

  prev() {
    this.currentIndex = (this.currentIndex - 1 + this.testimonials.length) % this.testimonials.length;
  }

  next() {
    this.currentIndex = (this.currentIndex + 1) % this.testimonials.length;
  }
}
