module.exports = {
  content: [
    './src/**/*.{js,jsx,ts,tsx}',
    './public/index.html'
  ],
  theme: {
    extend: {
      fontFamily: {
        brand: ["'Playfair Display'", 'serif'],
      },
      colors: {
        brown: '#a52a2a',
        aliceBlue: '#87CEEB', // or your preferred brown shade
      },
    },
  },
  plugins: [],
}
