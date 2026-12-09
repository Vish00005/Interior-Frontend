/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Outfit", "system-ui", "sans-serif"],
      },
      colors: {
        ink: "#0b1630",
        mut: "#3f4756",
        g: "#4db08c",
        brand: "#229b75",
        card: "#f6fcfb",
        line: "#e6eeed",
        foot: "#060b1e",
      },
    },
  },
  plugins: [],
};
