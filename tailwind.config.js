/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        emerald: {
          950: '#06201B',
          900: '#0B2E26',
          800: '#10433A',
          700: '#17574B',
          600: '#1F6E5F',
        },
        ivory: '#FBF7EF',
        sand: '#F1E8D6',
        parchment: '#E9DCC1',
        gold: {
          DEFAULT: '#C9A45C',
          light: '#E8D5A3',
          pale: '#F4EAD0',
          dark: '#9C7A3C',
          deep: '#7A5C26',
        },
        rosewood: '#8E3B46',
        marigold: '#D98E2B',
        royal: '#24345E',
        ink: '#1E2A26',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        script: ['"Pinyon Script"', 'cursive'],
        sans: ['Jost', 'system-ui', 'sans-serif'],
        arabic: ['Amiri', '"Noto Naskh Arabic"', 'serif'],
      },
      letterSpacing: {
        luxe: '0.32em',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        floaty: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(6px)' },
        },
        spinSlow: {
          to: { transform: 'rotate(360deg)' },
        },
      },
      animation: {
        shimmer: 'shimmer 6s linear infinite',
        floaty: 'floaty 2.4s ease-in-out infinite',
        'spin-slow': 'spinSlow 60s linear infinite',
      },
    },
  },
  plugins: [],
};
