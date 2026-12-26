/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: { 950: '#0B0C0D', 900: '#111315', 800: '#17191B', 700: '#202327' },
        acid: { DEFAULT: '#C4F000', hover: '#D6FF1F' },
        coolgray: '#9CA3AF',
      },
      fontFamily: {
        display: ['"Barlow Condensed"', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'acid-glow': '0 0 32px rgba(196, 240, 0, 0.28)',
        'acid-sm': '0 0 16px rgba(196, 240, 0, 0.22)',
        panel: '0 20px 50px -15px rgba(0, 0, 0, 0.75)',
      },
    },
  },
  plugins: [],
};
