/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        military: '#172C26',
        deep: '#263F34',
        ivory: '#F5F1E8',
        gold: '#D5B66E',
        surface: '#FFFDF8',
        muted: '#89948A',
      },
      fontFamily: {
        sans: ['Inter', '"Noto Sans Malayalam"', 'system-ui', 'sans-serif'],
        malayalam: ['"Noto Sans Malayalam"', 'Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
