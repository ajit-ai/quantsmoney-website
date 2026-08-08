# Quantsmoney — Angular Site

An AMFI-registered mutual fund distributor site: live SIP/Lumpsum/Retirement/ELSS
calculators, fund category explorer, lead-capture contact form, and full
SEBI/AMFI/DPDP regulatory pages (Disclaimer, Privacy Policy, Terms of Service).

## Run it

```bash
npm install
npm start
```

Then open http://localhost:4200.

## Build for production

```bash
npm run build
```

Output goes to `dist/quantsmoney/browser`.

## Structure

- `src/app/shared/` — header, footer, floating WhatsApp button, and the
  reusable SIP calculator widget (used on both the homepage hero and the
  Calculators page).
- `src/app/pages/` — one folder per route: home, calculators, about, contact,
  disclaimer, privacy-policy, terms-of-service.
- `tailwind.config.js` — the design tokens (colors, fonts) for the "quant
  terminal" visual identity: navy ink panels, mono figures for every rupee/%
  value, blue/green accents.

## Notes / things to personalize before going live

- Replace the placeholder ARN (`ARN-184920`), EUIN, phone number, WhatsApp
  number, email, and office address throughout `header`, `footer`, `contact`,
  and `about` with your real registration details.
- The contact form currently just shows a success state client-side — wire
  `onSubmit()` in `contact.component.ts` to your actual lead-capture endpoint.
- Calculator formulas (SIP/Lumpsum compounding, retirement corpus, ELSS 80C)
  are implemented in each page's `.component.ts` and are illustrative —
  double-check assumptions (e.g. real-rate retirement math) against your own
  methodology before publishing.
