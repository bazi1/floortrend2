import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "#FAF8F4",
        "cream-dark": "#15130F",
        beige: {
          DEFAULT: "#E9DFCF",
          light: "#F3ECE0",
          dark: "#D7C7AA",
        },
        oak: {
          light: "#C79E6E",
          DEFAULT: "#A9784C",
          dark: "#7C5836",
        },
        charcoal: {
          DEFAULT: "#2B2621",
          light: "#453C33",
        },
        ink: "#17140F",
        forest: {
          DEFAULT: "#2E5D43",
          light: "#3E7A59",
          dark: "#20402F",
        },
        gold: {
          DEFAULT: "#C89B5A",
          light: "#DAB878",
          dark: "#A67D3F",
        },
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "Georgia", "serif"],
        body: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      maxWidth: {
        "8xl": "90rem",
      },
      boxShadow: {
        soft: "0 4px 30px rgba(23, 20, 15, 0.06)",
        card: "0 10px 40px -12px rgba(23, 20, 15, 0.18)",
        lift: "0 20px 60px -15px rgba(23, 20, 15, 0.28)",
      },
      backgroundImage: {
        "grain": "repeating-linear-gradient(90deg, rgba(23,20,15,0.03) 0px, rgba(23,20,15,0.03) 1px, transparent 1px, transparent 8px)",
      },
      keyframes: {
        "plank-in": {
          "0%": { transform: "translateX(-6%)", opacity: "0" },
          "100%": { transform: "translateX(0)", opacity: "1" },
        },
        "fade-up": {
          "0%": { transform: "translateY(16px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        "plank-in": "plank-in 0.7s cubic-bezier(0.16,1,0.3,1) forwards",
        "fade-up": "fade-up 0.7s cubic-bezier(0.16,1,0.3,1) forwards",
        marquee: "marquee 32s linear infinite",
      },
    },
  },
  plugins: [],
};
export default config;
