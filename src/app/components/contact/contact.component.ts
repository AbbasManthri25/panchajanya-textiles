import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css'
})
export class ContactComponent {
  form = { name: '', phone: '', business: '', message: '' };
  submitted = false;

  offices = [
    {
      city: 'Madurai', label: 'Head Office',
      address: '123 Textile Market Street, Madurai – 625 001, Tamil Nadu',
      phone: '+91 98940 XXXXX', phone2: '+91 98941 XXXXX',
      email: 'madurai@panchajanyatextiles.com',
      icon: 'fas fa-building'
    },
    {
      city: 'Chennai', label: 'Chennai Office',
      address: '45 Anna Salai, Nungambakkam, Chennai – 600 034, Tamil Nadu',
      phone: '+91 98942 XXXXX', phone2: '',
      email: 'chennai@panchajanyatextiles.com',
      icon: 'fas fa-map-marker-alt'
    }
  ];

  submitForm() {
    this.submitted = true;
    setTimeout(() => { this.submitted = false; this.form = { name: '', phone: '', business: '', message: '' }; }, 4000);
  }
}
