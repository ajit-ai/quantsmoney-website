import { Component, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { RouterLink } from '@angular/router';

interface LeadForm {
  name: string;
  mobile: string;
  email: string;
  city: string;
  budget: string;
}

@Component({
  selector: 'qm-contact',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './contact.component.html',
})
export class ContactComponent {
  submitted = signal(false);

  model: LeadForm = {
    name: '',
    mobile: '',
    email: '',
    city: '',
    budget: '10,000 - 25,000 / month',
  };

  budgetOptions = [
    'Under ₹10,000 / month',
    '₹10,000 - ₹25,000 / month',
    '₹25,000 - ₹50,000 / month',
    '₹50,000+ / month',
    'Lumpsum ₹5L+',
  ];

  onSubmit(form: NgForm) {
    if (form.invalid) return;
    // In production this would POST to a lead-capture endpoint.
    this.submitted.set(true);
  }

  waHref(): string {
    const msg = `Hi Quantsmoney, I'd like to schedule a consultation. Name: ${
      this.model.name || '—'
    }, City: ${this.model.city || '—'}, Budget: ${this.model.budget}.`;
    return `https://wa.me/919876543210?text=${encodeURIComponent(msg)}`;
  }
}
