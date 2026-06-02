import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-brands',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './brands.component.html',
  styleUrl: './brands.component.css'
})
export class BrandsComponent {
  scrollToContact() {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  }

  brands = [
    {
      name: 'Bombay Dyeing',
      tagline: 'India\'s Oldest Textile Brand',
      est: 'Since 1879',
      color: '#C41E3A',
      accent: '#ffeef1',
      icon: 'fas fa-crown',
      products: ['Premium Bedsheets', 'Towels', 'Home Furnishings', 'Terry Towels'],
      description: 'One of India\'s most iconic and trusted home textile brands with over 140 years of legacy. Known for premium quality bedsheets, towels, and home furnishings.'
    },
    {
      name: 'Trident',
      tagline: 'Complete Home Textile Solutions',
      est: 'Global Leader',
      color: '#1a3a5c',
      accent: '#e8f0f8',
      icon: 'fas fa-gem',
      products: ['Luxury Bedsheets', 'Bath Towels', 'Comforters', 'Pillow Covers'],
      description: 'A global leader in home textile manufacturing with international presence. Premium range of bedsheets, bath towels, and complete home linen solutions.'
    },
    {
      name: 'Indo Count',
      tagline: 'Complete Comfort',
      est: 'Since 1991',
      color: '#C9A84C',
      accent: '#fdf7ea',
      icon: 'fas fa-globe',
      products: ['300 TC Bedsets', 'Bath Linen', 'Comforters', 'Hospitality Linen'],
      description: 'World\'s largest home textile manufacturer exporting to 50+ countries. Boutique Living and Layers brands offer premium bedding and hospitality linen solutions.'
    },
    {
      name: 'Aspire',
      tagline: 'Quality You Can Feel',
      est: 'Premium Range',
      color: '#2d5a27',
      accent: '#edf5ec',
      icon: 'fas fa-leaf',
      products: ['Bedsheets', 'Pillow Covers', 'Blankets', 'Dohars'],
      description: 'A premium textile brand offering high-quality home textiles with a focus on comfort and durability. Excellent value for money range for everyday use.'
    },
    {
      name: 'Memoir',
      tagline: 'A Gift of Comfort',
      est: 'Gifting Specialist',
      color: '#6B1C6B',
      accent: '#f5eaf5',
      icon: 'fas fa-gift',
      products: ['Gift Sets', 'Premium Bedsheets', 'Saughat Collection', 'Bridal Sets'],
      description: 'Specialized in premium gifting textile solutions. The Saughat collection — "A gift of comfort for your forever together" — is ideal for weddings and special occasions.'
    }
  ];
}
