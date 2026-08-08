import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home.component').then((m) => m.HomeComponent),
    title: 'Quantsmoney | Smart, Data-Led Mutual Fund Investing',
  },
  {
    path: 'calculators',
    loadComponent: () =>
      import('./pages/calculators/calculators.component').then((m) => m.CalculatorsComponent),
    title: 'Calculators | Quantsmoney',
  },
  {
    path: 'about',
    loadComponent: () => import('./pages/about/about.component').then((m) => m.AboutComponent),
    title: 'About Us | Quantsmoney',
  },
  {
    path: 'contact',
    loadComponent: () =>
      import('./pages/contact/contact.component').then((m) => m.ContactComponent),
    title: 'Contact & Start Investing | Quantsmoney',
  },
  {
    path: 'disclaimer',
    loadComponent: () =>
      import('./pages/disclaimer/disclaimer.component').then((m) => m.DisclaimerComponent),
    title: 'Disclaimer | Quantsmoney',
  },
  {
    path: 'privacy-policy',
    loadComponent: () =>
      import('./pages/privacy-policy/privacy-policy.component').then(
        (m) => m.PrivacyPolicyComponent
      ),
    title: 'Privacy Policy | Quantsmoney',
  },
  {
    path: 'terms-of-service',
    loadComponent: () =>
      import('./pages/terms-of-service/terms-of-service.component').then(
        (m) => m.TermsOfServiceComponent
      ),
    title: 'Terms of Service | Quantsmoney',
  },
  { path: '**', redirectTo: '' },
];
