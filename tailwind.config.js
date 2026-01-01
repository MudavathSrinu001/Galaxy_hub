/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        electric: {
          blue: '#8B5CF6',
          purple: '#A855F7',
          cyan: '#06B6D4',
          dark: '#0F0C1D',
          navy: '#1E1B2E',
          light: '#2D1B3D',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}


