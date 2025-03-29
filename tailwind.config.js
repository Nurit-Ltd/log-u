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
        moveTopToBottom: {
          "0%, 100%": {
            top: "-6rem", // -24px
            left: "-7rem", // -28px
            right: "auto",
            bottom: "auto",
          },
          "50%": {
            top: "auto",
            left: "auto",
            right: "0",
            bottom: "0",
          },
        },
        moveBottomToTop: {
          "0%, 100%": {
            top: "auto",
            left: "auto",
            right: "0",
            bottom: "0",
          },
          "50%": {
            top: "-6rem", // -24px
            left: "-7rem", // -28px
            right: "auto",
            bottom: "auto",
          },
        },
        moveBlurTop: {
          "0%": {
            transform: "translate(-7rem, -6rem)",
          },
          "50%": {
            transform: "translate(40rem, 40rem)",
          },
          "100%": {
            transform: "translate(-7rem, -6rem)",
          },
        },
        moveBlurBottom: {
          "0%": {
            transform: "translate(0, 0)",
          },
          "50%": {
            transform: "translate(-47rem, -46rem)",
          },
          "100%": {
            transform: "translate(0, 0)",
          },
        },
      },
      animation: {
        moveBlurTop: "moveBlurTop 8s ease-in-out infinite",
        moveBlurBottom: "moveBlurBottom 8s ease-in-out infinite",
      },
    },
  },
};
