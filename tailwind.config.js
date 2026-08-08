/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,ts}"],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#0A0E17',
          900: '#0A0E17',
          800: '#111726',
          700: '#1A2236',
        },
        surface: '#F6F7FA',
        panel: '#FFFFFF',
        line: '#E3E7EE',
        quant: {
          DEFAULT: '#2D4BFF',
          50: '#EEF1FF',
          600: '#2D4BFF',
          700: '#2138CC',
        },
        signal: {
          DEFAULT: '#00B37E',
          50: '#E6F9F2',
          600: '#00B37E',
        },
        amber: {
          DEFAULT: '#FFAF1D',
          50: '#FFF6E5',
        },
        muted: '#5B6472',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"IBM Plex Sans"', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      backgroundImage: {
        'grid-faint': 'linear-gradient(to right, rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.045) 1px, transparent 1px)',
      },
      backgroundSize: {
        'grid-24': '24px 24px',
      },
    },
  },
  plugins: [],
}
