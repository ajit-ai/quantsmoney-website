import { Component } from '@angular/core';

@Component({
  selector: 'qm-whatsapp-button',
  standalone: true,
  template: `
    <a
      href="https://wa.me/919876543210?text=Hi%20Quantsmoney%2C%20I%27d%20like%20to%20start%20a%20SIP."
      target="_blank"
      rel="noopener"
      aria-label="Chat with Quantsmoney on WhatsApp"
      class="fixed bottom-5 right-5 z-50 flex items-center justify-center w-14 h-14 rounded-full bg-signal-600 shadow-lg shadow-signal-600/30 hover:scale-105 transition-transform"
    >
      <svg width="26" height="26" viewBox="0 0 24 24" fill="white">
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.29-1.39a9.9 9.9 0 0 0 4.75 1.21h.01c5.46 0 9.9-4.45 9.9-9.91C21.96 6.45 17.5 2 12.04 2Zm5.8 14.03c-.24.68-1.4 1.3-1.94 1.38-.5.08-1.12.11-1.8-.11-.42-.13-.96-.31-1.65-.6-2.9-1.25-4.79-4.17-4.94-4.36-.14-.2-1.18-1.57-1.18-2.99 0-1.42.75-2.12 1.01-2.41.27-.29.58-.36.78-.36.19 0 .39 0 .56.01.18.01.42-.07.65.5.24.58.82 2 .89 2.14.07.15.12.32.02.51-.1.19-.15.31-.3.48-.15.17-.31.37-.44.5-.15.14-.3.3-.13.58.17.28.75 1.24 1.62 2.01 1.12.99 2.06 1.3 2.34 1.44.28.14.44.12.61-.07.17-.19.72-.83.91-1.11.19-.28.38-.24.63-.14.26.09 1.64.77 1.92.91.28.14.47.21.54.33.07.13.07.72-.17 1.4Z"/>
      </svg>
    </a>
  `,
})
export class WhatsappButtonComponent {}
