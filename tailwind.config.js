/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Montserrat', 'sans-serif'],
      },
      colors: {
        brand: {
          900: '#1b2a4e', // Logo dark blue
          800: '#233869', // Sidebar dark
          blue: '#2c4b8b', 
          accent: '#0d6efd', // Active/Select buttons
          light: '#f4f6fb', // App background
          border: '#e2e8f0', // Border color
          danger: '#f4516c',
          success: '#00c5dc', // From internal WO completed
          warning: '#ffb822',
        }
      }
    },
  },
  plugins: [],
}
