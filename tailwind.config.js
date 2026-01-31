/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['JetBrains Mono', 'monospace'],
        display: ['Space Grotesk', 'sans-serif'],
      },
      colors: {
        canvas: {
          DEFAULT: '#0f1419',
          light: '#1a2332',
          border: '#2d3748',
        },
        aws: {
          orange: '#ff9900',
          dark: '#232f3e',
        },
      },
    },
  },
  plugins: [],
}
