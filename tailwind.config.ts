import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      screens: {
        // Phones held in landscape: plenty of width, almost no height. Layouts
        // that stack comfortably in portrait have to go side-by-side here.
        short: { raw: "(max-height: 560px) and (orientation: landscape)" },
      },
      colors: {
        // Sophisticated mid-tone base — neither pitch black nor pure white.
        base: {
          950: "#15171d",
          900: "#191c23",
          850: "#1d212a",
          800: "#222632",
          700: "#2b303d",
          600: "#363c4b",
        },
        // Brand gold extracted from creativegamedev.com (#ffb320).
        brand: {
          DEFAULT: "#ffb320",
          soft: "#ffce6b",
          deep: "#fb6e10",
        },
        // Vivid "creative" studio accents extracted from the source palette.
        violet: "#8b6df0",
        azure: "#40abf5",
        emerald: "#4eae60",
        rose: "#ff4d7d",
      },
      fontFamily: {
        display: ["var(--font-display)", "ui-sans-serif", "system-ui"],
        sans: ["var(--font-body)", "ui-sans-serif", "system-ui"],
      },
      boxShadow: {
        glass: "0 8px 40px -12px rgba(0,0,0,0.55)",
        glow: "0 0 0 1px rgba(255,255,255,0.06), 0 18px 60px -18px rgba(139,109,240,0.45)",
      },
      backgroundImage: {
        "grid-lines":
          "linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-18px)" },
        },
        pulseGlow: {
          "0%, 100%": { opacity: "0.45" },
          "50%": { opacity: "0.75" },
        },
        shimmer: {
          "0%": { backgroundPosition: "200% 0" },
          "100%": { backgroundPosition: "-200% 0" },
        },
      },
      animation: {
        float: "float 7s ease-in-out infinite",
        pulseGlow: "pulseGlow 6s ease-in-out infinite",
        shimmer: "shimmer 8s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
