/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ontario: {
          navy: '#002A3A',
          blue: '#006699',
          'blue-hover': '#005580',
          dark: '#1A1A1A',
          light: '#F2F4F7',
          gray: '#E0E3E6',
          border: '#D0D5DD',
          green: '#1E7E34',
          gold: '#C98A2C'
        }
      }
    },
  },
  plugins: [],
}
