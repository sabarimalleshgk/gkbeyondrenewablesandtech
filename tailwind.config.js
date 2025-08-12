/** @type {import('tailwindcss').Config} */

module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        futuristic: ['Orbitron', 'sans-serif'],
      },
      colors: {
        neon: '#39ff14',
      },
    },
  },
  plugins: [],
}


tailwind.config = {
  darkMode: 'class',
  theme: {
    extend: {}
  }
}

