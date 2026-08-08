import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

function formatINR(value: number): string {
  const rounded = Math.round(value);
  return '₹' + rounded.toLocaleString('en-IN');
}

@Component({
  selector: 'qm-sip-calculator',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './sip-calculator.component.html',
})
export class SipCalculatorComponent {
  monthly = signal(15000);
  rate = signal(12);
  years = signal(15);

  readonly minMonthly = 500;
  readonly maxMonthly = 100000;
  readonly minRate = 5;
  readonly maxRate = 25;
  readonly minYears = 1;
  readonly maxYears = 30;

  months = computed(() => this.years() * 12);
  monthlyRate = computed(() => this.rate() / 12 / 100);

  invested = computed(() => this.monthly() * this.months());

  futureValue = computed(() => {
    const p = this.monthly();
    const i = this.monthlyRate();
    const n = this.months();
    if (i === 0) return p * n;
    return p * ((Math.pow(1 + i, n) - 1) / i) * (1 + i);
  });

  gains = computed(() => this.futureValue() - this.invested());

  gainsPct = computed(() => {
    const fv = this.futureValue();
    return fv === 0 ? 0 : (this.gains() / fv) * 100;
  });

  // SVG donut geometry: circumference-based stroke-dasharray for gains arc
  readonly radius = 70;
  circumference = computed(() => 2 * Math.PI * this.radius);
  gainsArc = computed(() => (this.gainsPct() / 100) * this.circumference());

  investedDisplay = computed(() => formatINR(this.invested()));
  gainsDisplay = computed(() => formatINR(this.gains()));
  futureValueDisplay = computed(() => formatINR(this.futureValue()));

  waLink = computed(() => {
    const msg = `Hi Quantsmoney, I'd like to start a SIP of ₹${this.monthly().toLocaleString(
      'en-IN'
    )}/month for ${this.years()} years (target: ${this.futureValueDisplay()}).`;
    return `https://wa.me/919876543210?text=${encodeURIComponent(msg)}`;
  });

  setMonthly(v: string | number) {
    this.monthly.set(Number(v));
  }
  setRate(v: string | number) {
    this.rate.set(Number(v));
  }
  setYears(v: string | number) {
    this.years.set(Number(v));
  }
}
