/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0B0709',
        wine: '#261017',
        rose: '#A66A7B',
        pink: '#C28A9A',
        ivory: '#E8D9D7',
        night: '#120B0E',
      },
      fontFamily: {
        sans: ['Vazirmatn', 'sans-serif'],
        naskh: ['"Noto Naskh Arabic"', 'serif'],
        nastaliq: ['"Noto Nastaliq Urdu"', 'serif'],
        brand: ['"Cormorant Garamond"', 'serif'],
      },
      maxWidth: {
        shell: '1400px',
      },
    },
  },
  plugins: [],
}
