
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        amber: {
          300: "#D9C2A7",
          400: "#C5A88A",
          500: "#AD8D6D",
          600: "#967859",
          700: "#8C6E50",
          800: "#6E553D",
        },
        beige: {
          300: "#AD8D6D",
          800: "#1E1E1C",
          900: "#111110",
          950: "#080807",
        },
        darkbg: "#080807",
        darkcard: "#111110",
        darkborder: "#1E1E1C",
      },
      fontFamily: {
        sans: ["Outfit", "sans-serif"],
        serif: ["Ovo", "serif"],
        mono: ["JetBrains Mono", "Fira Code", "monospace"],
      },
    },
  },
  plugins: [],
};
