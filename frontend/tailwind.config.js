/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#ff5200', // Swiggy-like orange
          dark: '#e04900',
          light: '#ffead1',
        },
        secondary: {
          DEFAULT: '#282c3f', // Dark gray
          light: '#686b78',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
