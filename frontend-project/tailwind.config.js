/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#e8f5e9',
          100: '#c8e6c9',
          500: '#1a7a4a',
          600: '#155f3a',
          700: '#0f4429',
        },
      },
    },
  },
  plugins: [],
};
