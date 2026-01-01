/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          gold: '#D4AF37',       // Warna emas mewah
          dark: '#0B0F19',       // Navy sangat gelap
          surface: '#151A26',    // Latar belakang elemen
          light: '#F5F5F7',      // Putih tulang
        }
      },
      fontFamily: {
        serif: ['Playfair Display', 'serif'], // Gunakan font serif untuk Heading
        sans: ['Inter', 'sans-serif'],        // Gunakan sans untuk body
      }
    },
  },
  plugins: [],
}