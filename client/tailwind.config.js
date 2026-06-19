/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0369A1',
          light: '#E0F2FE',
          dark: '#0284C7',
        },
        accent: {
          DEFAULT: '#EA580C',
          light: '#FFEDD5',
          dark: '#C2410C',
        },
        bgLight: '#F0F9FF',
        bgDark: '#0B1827',
        textColor: '#1E3A5F',
        successColor: '#16A34A',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        body: ['Inter', 'sans-serif'],
        numbers: ['Montserrat', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
