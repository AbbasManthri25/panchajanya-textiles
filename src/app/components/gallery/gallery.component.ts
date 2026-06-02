import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './gallery.component.html',
  styleUrl: './gallery.component.css'
})
export class GalleryComponent {
  items = [
    { label: 'Saughat Collection', sub: '300 TC King Bedset – Design 7939', bg: 'linear-gradient(135deg,#b8860b,#d4a520,#8b6914)', icon: 'fas fa-bed', tag: 'Memoir' },
    { label: 'Floral Elegance', sub: '300 TC – Design 7940 (Purple)', bg: 'linear-gradient(135deg,#4a0a6b,#6b0eaa,#2d0040)', icon: 'fas fa-bed', tag: 'Memoir' },
    { label: 'Royal Maroon', sub: '300 TC – Design 7941 (Rust)', bg: 'linear-gradient(135deg,#6b1c1c,#8b2222,#400000)', icon: 'fas fa-bed', tag: 'Memoir' },
    { label: 'Paisley Dream', sub: '300 TC – Design 7942 (Blush)', bg: 'linear-gradient(135deg,#c9947a,#e8b89e,#a0705a)', icon: 'fas fa-bed', tag: 'Memoir' },
    { label: 'White Luxury Linen', sub: '400-500 TC Percale / Sateen – Hospitality', bg: 'linear-gradient(135deg,#e8e0d0,#f5f0e8,#d0c8b8)', icon: 'fas fa-hotel', tag: 'Indo Count' },
    { label: 'Premium Bath Towels', sub: '550-630 GSM Hotel Grade Towels', bg: 'linear-gradient(135deg,#1a3a5c,#2d5a7a,#0a2040)', icon: 'fas fa-bath', tag: 'Trident' },
    { label: 'Memory Foam Pillow', sub: 'Boutique Living – 3-Layer Kooltex 300 GSM', bg: 'linear-gradient(135deg,#2d2d2d,#4a4a4a,#1a1a1a)', icon: 'fas fa-cloud', tag: 'Indo Count' },
    { label: 'Home Comforter', sub: 'Cotton Comforter – 270 GSM Polyfill', bg: 'linear-gradient(135deg,#3a6b3a,#5a8a5a,#1a4a1a)', icon: 'fas fa-layer-group', tag: 'Trident' },
    { label: 'School Uniforms', sub: 'Bulk Uniform Fabrics for Institutions', bg: 'linear-gradient(135deg,#1a3a7a,#2d5aaa,#0a1a4a)', icon: 'fas fa-graduation-cap', tag: 'Wholesale' },
  ];
}
