/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // We'll add custom brand colors here later
      colors: {
        shopPrimary: '#1a1a1a',
        shopAccent: '#3b82f6',
      }
    },
  },
  plugins: [],
}