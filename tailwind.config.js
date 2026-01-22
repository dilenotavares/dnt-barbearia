/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        vintage: {
          red: '#C41E3A',
          blue: '#002147',
          cream: '#F5F5DC',
          white: '#FAF9F6', // Off-white
          dark: '#1A1A1A',
        }
      },
      fontFamily: {
        serif: ['"Roboto Slab"', 'serif'],
        sans: ['"Inter"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
