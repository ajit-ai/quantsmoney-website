import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SipCalculatorComponent } from '../../shared/sip-calculator/sip-calculator.component';

interface Category {
  name: string;
  desc: string;
  tags: string[];
  accent: string;
}

@Component({
  selector: 'qm-home',
  standalone: true,
  imports: [RouterLink, SipCalculatorComponent],
  templateUrl: './home.component.html',
})
export class HomeComponent {
  categories: Category[] = [
    {
      name: 'Equity Funds',
      desc: 'Long-horizon growth engines for wealth creation.',
      tags: ['High Growth', 'Small Cap', 'Flexi Cap', 'Large & Mid Cap'],
      accent: 'bg-quant-50 text-quant-700',
    },
    {
      name: 'Debt & Liquid Funds',
      desc: 'Low-volatility capital preservation and emergency reserves.',
      tags: ['Liquid', 'Ultra Short', 'Corporate Bond'],
      accent: 'bg-signal-50 text-signal-600',
    },
    {
      name: 'Tax Saving (ELSS)',
      desc: 'Save up to ₹46,800 under Sec 80C with a 3-year lock-in.',
      tags: ['80C Eligible', '3-Yr Lock-in'],
      accent: 'bg-amber-50 text-amber-600',
    },
    {
      name: 'Hybrid Funds',
      desc: 'Balanced equity-debt mix for steadier long-term compounding.',
      tags: ['Aggressive', 'Conservative', 'Balanced Advantage'],
      accent: 'bg-quant-50 text-quant-700',
    },
    {
      name: 'Index & Passive Funds',
      desc: 'Low-cost tracking of Nifty 50 and Sensex benchmarks.',
      tags: ['Nifty 50', 'Sensex', 'Nifty Next 50'],
      accent: 'bg-signal-50 text-signal-600',
    },
  ];

  amcs = [
    'SBI Mutual Fund',
    'HDFC Mutual Fund',
    'ICICI Prudential',
    'Axis Mutual Fund',
    'Nippon India',
    'Kotak Mutual Fund',
    'Mirae Asset',
    'Parag Parikh (PPFAS)',
  ];

  trustBadges = ['Zero Advisory Fee', '100% Paperless Onboarding', 'Regulated by SEBI & AMFI'];
}
