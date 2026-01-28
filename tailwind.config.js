/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./popup.html",
    "./scanner-overlay.html"
  ],
  theme: {
    extend: {
      colors: {
        primary: '#000000',
        secondary: '#333333',
      }
    },
  },
  plugins: [],
}
