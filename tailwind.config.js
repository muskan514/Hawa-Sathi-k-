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
        aqi: {
          good: '#10B981',       // 0-50 Green
          moderate: '#F59E0B',   // 51-100 Amber
          poor: '#F97316',       // 101-200 Orange
          unhealthy: '#EF4444',  // 201-300 Red
          severe: '#8B5CF6',     // 301-400 Purple
          hazardous: '#881337',  // 401-500+ Maroon
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'spin-slow': 'spin 12s linear infinite',
      }
    },
  },
  plugins: [],
}
