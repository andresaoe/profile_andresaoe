/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        olive: {
          50: "#f7f8f2",
          100: "#e8ebdd",
          200: "#d1d8b8",
          300: "#b6c28a",
          400: "#9cab68",
          500: "#7f914e",
          600: "#62753b",
          700: "#4d5e30",
          800: "#394728",
          900: "#28321f",
          950: "#171d14",
        },
      },
    },
  },
  plugins: [],
}
