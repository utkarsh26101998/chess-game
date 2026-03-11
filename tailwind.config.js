/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Playfair Display', 'serif'],
      },
      colors: {
        board: {
          light: '#E8C99B',
          dark: '#A67B5B',
          highlight: '#F6F669',
          move: '#7FC97F',
          selected: '#FFFF66',
        },
        surface: {
          DEFAULT: '#1a1a2e',
          card: '#16213e',
          accent: '#0f3460',
        },
      },
    },
  },
  plugins: [],
};
