/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'display': ['Playfair Display', 'serif'],
        'sans': ['DM Sans', 'sans-serif'],
      },
      colors: {
        'primary': {
          50: '#faf8f5',
          100: '#f2ede4',
          200: '#e4d9c8',
          300: '#d2c0a5',
          400: '#bda17f',
          500: '#ad8a65',
          600: '#a07759',
          700: '#85614b',
          800: '#6d5041',
          900: '#5a4337',
          950: '#30221b',
        },
      },
    },
  },
  plugins: [],
}