/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'custom-yellow': 'rgb(252, 219, 15)',
        'custom-yellow-dark': 'rgb(242, 209, 5)',
      },
      fontFamily: {
        'courier': ['Courier New', 'Courier', 'monospace'],
      },
    },
  },
  plugins: [],
}
