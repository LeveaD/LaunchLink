import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: 'var(--brand-primary)',
          'primary-hover': 'var(--brand-primary-hover)',
          'primary-light': 'var(--brand-primary-light)',
          secondary: 'var(--brand-secondary)',
          cyan: 'var(--accent-cyan)',
        },
        dark: {
          primary: 'var(--bg-dark-primary)',
          secondary: 'var(--bg-dark-secondary)',
          card: 'var(--surface-dark-card)',
          hover: 'var(--surface-dark-hover)',
        },
        light: {
          primary: 'var(--bg-light-primary)',
          secondary: 'var(--bg-light-secondary)',
          muted: 'var(--surface-light-muted)',
        },
      },
      fontFamily: {
        display: ['Plus Jakarta Sans', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
    },
  },
  plugins: [],
} satisfies Config;

