import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          yellow: 'rgb(var(--brand-yellow) / <alpha-value>)',
          orange: 'rgb(var(--brand-brown-yellow) / <alpha-value>)',
          red: 'rgb(var(--brand-scarlet) / <alpha-value>)',
          choc: 'rgb(var(--brand-dark) / <alpha-value>)',
          cream: 'rgb(var(--brand-tile) / <alpha-value>)',
          soft: 'rgb(var(--brand-potato) / <alpha-value>)',
          crimson: 'rgb(var(--brand-crimson) / <alpha-value>)',
          scarlet: 'rgb(var(--brand-scarlet) / <alpha-value>)',
          charred: 'rgb(var(--brand-charred) / <alpha-value>)',
          potato: 'rgb(var(--brand-potato) / <alpha-value>)',
          tile: 'rgb(var(--brand-tile) / <alpha-value>)',
        },
      },
      fontFamily: {
        display: ['var(--font-fredoka)', 'Fredoka', 'ui-rounded', 'system-ui', 'sans-serif'],
        sans: ['var(--font-poppins)', 'Poppins', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        pop: '0 5px 0 0 rgb(var(--brand-dark))',
        card: '0 10px 30px -12px rgb(var(--brand-dark) / .25)',
      },
      keyframes: {
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-14px)' } },
        friesFloat: {
          '0%,100%': { transform: 'translateY(6px) scale(1)' },
          '50%': { transform: 'translateY(-12px) scale(1.035)' },
        },
        friesShadow: {
          '0%,100%': { transform: 'scaleX(1)', opacity: '.3' },
          '50%': { transform: 'scaleX(.78)', opacity: '.18' },
        },
        riseIn: { from: { opacity: '0', transform: 'translateY(14px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        glassDrift: { from: { transform: 'translate(-18%,-12%) scale(1)' }, to: { transform: 'translate(18%,12%) scale(1.15)' } },
        glassSheen: { '0%,45%': { transform: 'translateX(-130%)' }, '100%': { transform: 'translateX(130%)' } },
        spinSlow: { to: { transform: 'rotate(360deg)' } },
        pulseRing: { '0%': { transform: 'scale(1)', opacity: '.6' }, '100%': { transform: 'scale(1.7)', opacity: '0' } },
      },
      animation: {
        float: 'float 4s ease-in-out infinite',
        'rise-in': 'riseIn 0.5s cubic-bezier(0.22, 1, 0.36, 1) both',
        'fries-float': 'friesFloat 3.6s ease-in-out infinite',
        'fries-shadow': 'friesShadow 3.6s ease-in-out infinite',
        'glass-drift': 'glassDrift 7s cubic-bezier(0.37,0,0.63,1) infinite alternate',
        'glass-sheen': 'glassSheen 6.5s ease-in-out infinite',
        'spin-slow': 'spinSlow 40s linear infinite',
        'spin-slower': 'spinSlow 70s linear infinite reverse',
        'pulse-ring': 'pulseRing 2s ease-out infinite',
      },
    },
  },
  plugins: [],
};

export default config;
