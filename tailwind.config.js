/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FFFBF7',
        ivory: '#FDF5EF',
        blush: '#FCE9EE',
        peach: '#FFE9DD',
        rose: {
          DEFAULT: '#D94E6F',
          hover: '#BE3B5B',
          deep: '#9C2B48',
          tint: '#F8B4C4',
        },
        cocoa: {
          DEFAULT: '#2C2023',
          body: '#59474B',
          muted: '#8A7579',
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
