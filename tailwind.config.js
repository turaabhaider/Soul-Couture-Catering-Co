/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        burgundy: "#54232F",
        cream: "#FFF5E9",
        gold: "#C5A36A",
        espresso: "#35251F",
        terracotta: "#B66C50",
        beige: "#E8D9C7",
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', "Georgia", "serif"],
        sans: ['"Plus Jakarta Sans"', "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 12px 34px -12px rgba(84, 35, 47, 0.14)",
        card: "0 22px 54px -18px rgba(53, 37, 31, 0.2)",
      },
    },
  },
  plugins: [],
};