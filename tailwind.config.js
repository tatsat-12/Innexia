/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./node_modules/react-tailwindcss-datepicker/dist/index.esm.js"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        brand: {
          900: '#0f172a', // Slate 900
          800: '#1e293b', // Slate 800
          blue: '#4f46e5', // Indigo 600
          accent: '#6366f1', // Indigo 500
          light: '#f8fafc', // Slate 50
          border: '#e2e8f0', // Slate 200
          danger: '#ef4444', // Red 500
          success: '#10b981', // Emerald 500
          warning: '#f59e0b', // Amber 500
        }
      }
    },
  },
  plugins: [],
}
