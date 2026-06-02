import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css'
})
export class ProductsComponent {
  activeTab = 'home';

  categories = [
    { id: 'home', label: 'Home Textiles', icon: 'fas fa-home' },
    { id: 'uniform', label: 'Uniforms', icon: 'fas fa-tshirt' },
    { id: 'fabric', label: 'Fabrics', icon: 'fas fa-scroll' },
    { id: 'bath', label: 'Bath Linen', icon: 'fas fa-bath' },
  ];

  products: Record<string, any[]> = {
    home: [
      { icon: 'fas fa-bed', name: 'King Bedsheet Sets', desc: '300 TC & above, 100% cotton, digital print. 1+4 set with pillow covers. Multiple designs (7939, 7940, 7941, 7942 and more).', tag: 'Best Seller', color: '#7B1A1A' },
      { icon: 'fas fa-cloud', name: 'Blankets & Dohars', desc: 'Premium blankets for comfort and warmth. Dohar AC blankets for all-season use. Available in various GSM and sizes.', tag: 'Popular', color: '#C5973A' },
      { icon: 'fas fa-couch', name: 'Home Furnishings', desc: 'Complete home textile solutions — comforters, quilts, mattress protectors, cushion covers and premium home décor items.', tag: 'Premium', color: '#2c5364' },
      { icon: 'fas fa-layer-group', name: 'Comforters & Quilts', desc: 'Luxury and premium comforters in polyfill and recycled polyfill. 228 TC stripe, 200 TC percale, 270 GSM and above.', tag: 'New', color: '#5a1212' },
    ],
    uniform: [
      { icon: 'fas fa-graduation-cap', name: 'School Uniforms', desc: 'Durable school uniform fabrics in standard and custom colors. Bulk supply to educational institutions across Tamil Nadu.', tag: 'Bulk Available', color: '#1a3a5c' },
      { icon: 'fas fa-building', name: 'Corporate Uniforms', desc: 'Professional corporate and office uniform fabrics. Custom color and design solutions for organizations and enterprises.', tag: 'Custom Orders', color: '#2d5a27' },
      { icon: 'fas fa-hard-hat', name: 'Industrial Workwear', desc: 'Heavy-duty workwear and industrial uniform fabrics. Fire-resistant and safety standard compliant fabrics for industrial use.', tag: 'Specialized', color: '#7B1A1A' },
      { icon: 'fas fa-user-md', name: 'Medical & Hospitality', desc: 'Sanitary and hygienic uniform fabrics for hospitals, hotels, and service sectors. Comfortable and easy-maintenance fabrics.', tag: 'Service Sector', color: '#C5973A' },
    ],
    fabric: [
      { icon: 'fas fa-circle-notch', name: 'Cotton Knitted Fabrics', desc: 'Premium 100% cotton knitted fabrics for garment and textile manufacturing. Available in various GSM and finishes.', tag: 'Wholesale', color: '#7B1A1A' },
      { icon: 'fas fa-project-diagram', name: 'Crochet Fabrics', desc: 'Traditional and modern crochet fabrics for fashion and decorative applications. Bulk supply for manufacturers.', tag: 'Traditional', color: '#C5973A' },
      { icon: 'fas fa-dharmachakra', name: 'Lungis & Dhotis', desc: 'Authentic Tamil Nadu lungi and dhoti fabrics. Traditional checkered and plain designs in cotton and blended varieties.', tag: 'Traditional', color: '#8B4513' },
      { icon: 'fas fa-th', name: 'Blended & Technical Fabrics', desc: 'CVC, polyester-cotton blend fabrics for varied applications. Technical fabrics for industrial and specialized use.', tag: 'Industrial', color: '#2c3e50' },
    ],
    bath: [
      { icon: 'fas fa-bath', name: 'Premium Bath Towels', desc: 'Hotel and home-grade bath towels from 450 GSM to 630 GSM. 100% cotton combed yarn. Available in multiple sizes.', tag: 'Hotel Grade', color: '#7B1A1A' },
      { icon: 'fas fa-soap', name: 'Hand & Face Towels', desc: 'Soft hand towels and face towels. Available in basic (450 GSM) and premium (550 GSM) ranges.', tag: 'Popular', color: '#C5973A' },
      { icon: 'fas fa-user-tie', name: 'Bathrobes', desc: 'Luxury Waffle Terry (335 GSM) and Terry (410 GSM) bathrobes. Unisex, one-size-fits-all for hotels and spas.', tag: 'Luxury', color: '#2c5364' },
      { icon: 'fas fa-swimming-pool', name: 'Pool & SPA Towels', desc: 'Large pool towels (92x183 cm) and SPA towels in 550 GSM. Available in 3 colorways for hospitality sector.', tag: 'Hospitality', color: '#1a4a2e' },
    ]
  };

  setTab(id: string) { this.activeTab = id; }
}
