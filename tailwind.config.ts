import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: "#FAF8F3",
        "ivory-dark": "#F2EFE8",
        forest: "#1A3A2A",
        "forest-light": "#2D5A3D",
        "forest-mid": "#4A7A5A",
        gold: "#C9A84C",
        "gold-light": "#E8C96A",
        "gold-dark": "#A8893C",
        terracotta: "#C17F3C",
        "terracotta-light": "#D9A060",
        charcoal: "#1C1C1C",
        "charcoal-mid": "#3A3A3A",
        "charcoal-light": "#6A6A6A",
        sage: "#8FAF8A",
        "sage-light": "#B5CEB0",
        cream: "#FDF9F0",
        "warm-gray": "#E8E4DC",
      },
      fontFamily: {
        playfair: ["var(--font-playfair)", "Georgia", "serif"],
        inter: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      animation: {
        "fade-up": "fadeUp 0.8s ease-out forwards",
        "fade-in": "fadeIn 0.6s ease-out forwards",
        "slide-left": "slideLeft 0.8s ease-out forwards",
        float: "float 6s ease-in-out infinite",
        "counter": "counter 2s ease-out forwards",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(40px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideLeft: {
          "0%": { opacity: "0", transform: "translateX(40px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "noise": "url('/noise.svg')",
        "hero-gradient": "linear-gradient(135deg, #1A3A2A 0%, #2D5A3D 50%, #1A3A2A 100%)",
      },
      boxShadow: {
        luxury: "0 20px 60px -15px rgba(0,0,0,0.15)",
        "card-hover": "0 30px 80px -20px rgba(0,0,0,0.2)",
        gold: "0 10px 40px -10px rgba(201,168,76,0.4)",
      },
      transitionTimingFunction: {
        luxury: "cubic-bezier(0.25, 0.46, 0.45, 0.94)",
      },
      screens: {
        xs: "375px",
        "2xl": "1440px",
      },
    },
  },
  plugins: [],
};

export default config;
