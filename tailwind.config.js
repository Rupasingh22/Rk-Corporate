/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        midnight: {
          950: '#020612',
          900: '#050E22',
          800: '#0A1A3A',
          700: '#102652',
          600: '#17346D',
        },
        royal: {
          700: '#12337A',
          600: '#1844A3',
          500: '#2257D6',
          400: '#3B74F2',
          300: '#78A6FA',
        },
        ice: {
          50: '#F7FAFF',
          100: '#EDF4FF',
          200: '#DCE9FE',
          300: '#C2D9FC',
        },
        silver: {
          50: '#F8FAFC',
          100: '#F1F5F9',
          200: '#E2E8F0',
          300: '#CBD5E1',
          400: '#94A3B8',
          500: '#64748B',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
        serif: ['Instrument Serif', 'Georgia', 'serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        'editorial': '0 14px 40px -14px rgba(5, 14, 34, 0.10), 0 2px 8px -2px rgba(24, 68, 163, 0.06)',
        'editorial-lg': '0 30px 70px -20px rgba(5, 14, 34, 0.22), 0 12px 28px -10px rgba(24, 68, 163, 0.14)',
        'royal-glow': '0 0 40px -8px rgba(59, 116, 242, 0.42)',
      },
      backgroundImage: {
        'midnight-gradient': 'linear-gradient(135deg, #020612 0%, #050E22 48%, #12337A 100%)',
        'royal-gradient': 'linear-gradient(135deg, #12337A 0%, #2257D6 100%)',
        'ice-sheen': 'linear-gradient(180deg, #FFFFFF 0%, #F7FAFF 55%, #EDF4FF 100%)',
        'hairline-grid': 'linear-gradient(to right, rgba(24, 68, 163, 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(24, 68, 163, 0.06) 1px, transparent 1px)',
        'hairline-grid-dark': 'linear-gradient(to right, rgba(194, 217, 252, 0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(194, 217, 252, 0.07) 1px, transparent 1px)',
      },
      backgroundSize: {
        'grid-architectural': '48px 48px',
      },
    },
  },
  plugins: [],
};
