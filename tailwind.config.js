/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0A1622',
        navy: {
          DEFAULT: '#0C1F2C',
          700: '#123040',
          600: '#1A4150',
        },
        teal: '#14343C',
        cream: {
          DEFAULT: '#F4F1EB',
          50: '#FBFAF7',
          100: '#F0ECE4',
          200: '#E6DFD2',
        },
        gold: '#C6A87C',
      },
      fontFamily: {
        vazir: ['Vazirmatn', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        panel: '0 50px 90px -70px rgba(10,22,34,.6)',
        card: '0 30px 60px -42px rgba(10,22,34,.45)',
        float: '0 24px 50px -30px rgba(10,22,34,.35)',
      },
      keyframes: {
        floatSlow: {
          '0%,100%': { transform: 'translate3d(0,0,0)' },
          '50%': { transform: 'translate3d(0,-14px,0)' },
        },
        pulseRing: {
          '0%': { transform: 'scale(.92)', opacity: '.7' },
          '70%': { transform: 'scale(1.18)', opacity: '0' },
          '100%': { transform: 'scale(1.18)', opacity: '0' },
        },
      },
      animation: {
        floatSlow: 'floatSlow 9s ease-in-out infinite',
        pulseRing: 'pulseRing 3.6s ease-out infinite',
      },
    },
  },
  plugins: [],
}
