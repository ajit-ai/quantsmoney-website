import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './shared/header/header.component';
import { FooterComponent } from './shared/footer/footer.component';
import { WhatsappButtonComponent } from './shared/whatsapp-button/whatsapp-button.component';

@Component({
  selector: 'qm-root',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, FooterComponent, WhatsappButtonComponent],
  template: `
    <qm-header></qm-header>
    <main class="min-h-screen">
      <router-outlet></router-outlet>
    </main>
    <qm-footer></qm-footer>
    <qm-whatsapp-button></qm-whatsapp-button>
  `,
})
export class AppComponent {}
