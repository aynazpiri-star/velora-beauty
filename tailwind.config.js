/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        sand: {
          DEFAULT: '#b7a08f',
          50: '#faf6f1',
          100: '#f1e8de',
          200: '#e5d7c8',
          300: '#d5c1af',
          400: '#c6ae99',
          500: '#b7a08f',
          600: '#9b8473',
          700: '#7d6a5c',
        },
        choco: {
          DEFAULT: '#2b1c18',
          900: '#120c0a',
          800: '#1d1310',
          700: '#2b1c18',
          600: '#3a2822',
          500: '#4d3830',
        },
        cream: '#f6f0e8',
        bronze: '#a9784d',
        gold: '#d8b489',
      },
      fontFamily: {
        sans: ['Vazirmatn', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        brand: '0.42em',
      },
      boxShadow: {
        soft: '0 30px 80px -40px rgba(43,28,24,0.45)',
        card: '0 24px 60px -36px rgba(43,28,24,0.55)',
      },
    },
  },
  plugins: [],
};
