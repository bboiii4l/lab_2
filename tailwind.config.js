// tailwind.config.js
module.exports = {
  darkMode: 'class', // <- дуже важливо, щоб працювало dark:bg-*, dark:border-*
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}