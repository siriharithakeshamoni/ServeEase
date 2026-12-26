/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: { 50: '#edf7f1', 100: '#d3ecdd', 500: '#2e9462', 600: '#237a4f', 700: '#1c6141', 900: '#10382a' },
        ink: '#15231d',
        mist: '#f3f5f4',
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'system-ui', 'sans-serif'],
        sans: ['"Public Sans"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
