/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'agro-dark': '#1e4620',
        'agro-dark-hover': '#2d5f2e',
        'agro-green': '#4ade80',
        'agro-green-light': '#86efac',
        'agro-accent': '#f97316',
        'agro-accent-light': '#fb923c',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      screens: {
        'xs': '475px',
      },
    },
  },
  plugins: [],
}
