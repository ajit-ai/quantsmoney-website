import { Component, computed, signal } from '@angular/core';
import { NgClass } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SipCalculatorComponent } from '../../shared/sip-calculator/sip-calculator.component';

function inr(value: number): string {
  return '₹' + Math.round(value).toLocaleString('en-IN');
}

type Tab = 'sip' | 'lumpsum' | 'retirement' | 'elss';

@Component({
  selector: 'qm-calculators',
  standalone: true,
  imports: [FormsModule, NgClass, SipCalculatorComponent],
  templateUrl: './calculators.component.html',
})
export class CalculatorsComponent {
  tab = signal<Tab>('sip');

  tabs: { id: Tab; label: string }[] = [
    { id: 'sip', label: 'SIP Calculator' },
    { id: 'lumpsum', label: 'Lumpsum Calculator' },
    { id: 'retirement', label: 'Retirement Calculator' },
    { id: 'elss', label: 'ELSS Tax-Saving Estimator' },
  ];

  setTab(t: Tab) {
    this.tab.set(t);
  }

  // ---------- LUMPSUM ----------
  lsAmount = signal(500000);
  lsRate = signal(12);
  lsYears = signal(10);

  lsFutureValue = computed(() => this.lsAmount() * Math.pow(1 + this.lsRate() / 100, this.lsYears()));
  lsGains = computed(() => this.lsFutureValue() - this.lsAmount());
  lsAmountDisplay = computed(() => inr(this.lsAmount()));
  lsFutureValueDisplay = computed(() => inr(this.lsFutureValue()));
  lsGainsDisplay = computed(() => inr(this.lsGains()));

  // ---------- RETIREMENT ----------
  rCurrentAge = signal(30);
  rRetireAge = signal(60);
  rLifeExpectancy = signal(85);
  rMonthlyExpense = signal(50000);
  rInflation = signal(6);
  rPostReturn = signal(8);

  rYearsToRetirement = computed(() => Math.max(this.rRetireAge() - this.rCurrentAge(), 0));
  rRetirementYears = computed(() => Math.max(this.rLifeExpectancy() - this.rRetireAge(), 1));

  rFutureMonthlyExpense = computed(
    () => this.rMonthlyExpense() * Math.pow(1 + this.rInflation() / 100, this.rYearsToRetirement())
  );

  rAnnualExpenseAtRetirement = computed(() => this.rFutureMonthlyExpense() * 12);

  rRealRate = computed(() => {
    const post = this.rPostReturn() / 100;
    const inf = this.rInflation() / 100;
    return (1 + post) / (1 + inf) - 1;
  });

  rCorpusRequired = computed(() => {
    const r = this.rRealRate();
    const n = this.rRetirementYears();
    const a = this.rAnnualExpenseAtRetirement();
    if (Math.abs(r) < 1e-6) return a * n;
    return a * ((1 - Math.pow(1 + r, -n)) / r);
  });

  // Monthly SIP needed to reach the corpus by retirement (nominal pre-retirement return = rPostReturn)
  rRequiredMonthlySip = computed(() => {
    const i = this.rPostReturn() / 12 / 100;
    const n = this.rYearsToRetirement() * 12;
    const fv = this.rCorpusRequired();
    if (n <= 0) return fv;
    if (i === 0) return fv / n;
    const factor = ((Math.pow(1 + i, n) - 1) / i) * (1 + i);
    return fv / factor;
  });

  rFutureMonthlyExpenseDisplay = computed(() => inr(this.rFutureMonthlyExpense()));
  rCorpusRequiredDisplay = computed(() => inr(this.rCorpusRequired()));
  rRequiredMonthlySipDisplay = computed(() => inr(this.rRequiredMonthlySip()));

  // ---------- ELSS ----------
  eMode = signal<'sip' | 'lumpsum'>('sip');
  eSipAmount = signal(12500); // monthly, defaults to 1.5L/yr
  eLumpsumAmount = signal(150000);
  eRate = signal(12);
  eYears = signal(10);
  eSlab = signal(30);

  eAnnualInvestment = computed(() =>
    this.eMode() === 'sip' ? this.eSipAmount() * 12 : this.eLumpsumAmount()
  );

  eEligibleFor80C = computed(() => Math.min(this.eAnnualInvestment(), 150000));
  eTaxSaved = computed(() => this.eEligibleFor80C() * (this.eSlab() / 100));

  eFutureValue = computed(() => {
    if (this.eMode() === 'lumpsum') {
      return this.eLumpsumAmount() * Math.pow(1 + this.eRate() / 100, this.eYears());
    }
    const p = this.eSipAmount();
    const i = this.eRate() / 12 / 100;
    const n = this.eYears() * 12;
    if (i === 0) return p * n;
    return p * ((Math.pow(1 + i, n) - 1) / i) * (1 + i);
  });

  eInvested = computed(() =>
    this.eMode() === 'sip' ? this.eSipAmount() * this.eYears() * 12 : this.eLumpsumAmount()
  );

  eTaxSavedDisplay = computed(() => inr(this.eTaxSaved()));
  eFutureValueDisplay = computed(() => inr(this.eFutureValue()));
  eInvestedDisplay = computed(() => inr(this.eInvested()));
}
