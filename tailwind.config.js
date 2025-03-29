/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      screens: {
        1664: "1664px",
      },
      colors: {
        background: "#030E21",
        foreground: "#F0F7FE",
        primary: "#3276DE",
        secondary: "#8D2063",
        "pink/800": "#A70A4A",
      },
      fontFamily: {
        seravek: ["Seravek", "sans-serif"],
      },
      keyframes: {
        moveArrow: {
          "0%": {
            // transform: "translateX(0%)",
            backgroundColor: "#fff",
            // left: "4%",
          },
          "100%": {
            // transform: "translateX(-100%)",
            backgroundColor: "transparent",
            // left: "96%",
          },
        },
        marquee: {
          from: {
            transform: "translateX(0)",
          },
          to: {
            transform: "translateX(calc(-100% - var(--gap)))",
          },
        },
        "marquee-vertical": {
          from: {
            transform: "translateY(0)",
          },
          to: {
            transform: "translateY(calc(-100% - var(--gap)))",
          },
        },
      },
      animation: {
        marquee: "marquee var(--duration) infinite linear",
        "marquee-vertical": "marquee-vertical var(--duration) linear infinite",
        moveArrow: "moveArrow .5s ease-in-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
