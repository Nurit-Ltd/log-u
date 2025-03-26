/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",

    // Or if using `src` directory:
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#030E21",
        foreground: "#F0F7FE",

        primary: "#3276DE",
        secondary: "#8D2063",
        "pink/800": "#A70A4A",
      },
      fontFamily: {
        seravek: ["Seravek Basic", "sans-serif"],
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
