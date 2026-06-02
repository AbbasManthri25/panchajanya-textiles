import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-history',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './history.component.html',
  styleUrl: './history.component.css'
})
export class HistoryComponent {
  milestones = [
    { year: '1995', title: 'Company Founded', desc: 'Panchajanya Textiles was established in Madurai, Tamil Nadu, beginning as a wholesale fabric supplier with a vision to bring premium textiles to the region.', icon: 'fas fa-store', side: 'left' },
    { year: '2000', title: 'Authorized Distributor – Bombay Dyeing', desc: 'Secured exclusive authorized distributorship for Bombay Dyeing, one of India\'s most iconic home textile brands, marking a major milestone in growth.', icon: 'fas fa-handshake', side: 'right' },
    { year: '2005', title: 'Expanded to Uniform Segment', desc: 'Diversified into school and corporate uniforms, partnering with major educational institutions and corporate organizations across Tamil Nadu.', icon: 'fas fa-tshirt', side: 'left' },
    { year: '2010', title: 'Trident & Aspire Partnership', desc: 'Became authorized distributor for Trident Group and Aspire brand, significantly expanding our premium home textile portfolio.', icon: 'fas fa-award', side: 'right' },
    { year: '2015', title: 'Indo Count & Memoir Brands', desc: 'Added Indo Count Industries and Memoir to our brand portfolio, offering hospitality-grade and specialized textile products.', icon: 'fas fa-certificate', side: 'left' },
    { year: '2020', title: 'Pan Tamil Nadu Network', desc: 'Established a robust distribution network covering all major districts of Tamil Nadu with regional offices and dealer networks.', icon: 'fas fa-network-wired', side: 'right' },
    { year: '2024', title: 'Digital Expansion', desc: 'Embracing B2B digital ordering, expanded warehouse facilities, and serving 500+ retail partners across Tamil Nadu.', icon: 'fas fa-rocket', side: 'left' }
  ];
}
