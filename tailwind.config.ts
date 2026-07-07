import type { Config } from "tailwindcss";
import defaultTheme from "tailwindcss/defaultTheme";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          950: "#0d241b",
          900: "#123225",
          800: "#173f2e",
          700: "#1f553c",
          600: "#2c724e",
          500: "#3f8b5e"
        },
        earth: {
          900: "#3a2a1e",
          800: "#4b3525",
          700: "#6f4e37",
          600: "#886348",
          500: "#a27a58"
        },
        gold: {
          700: "#aa7a25",
          600: "#c4973f",
          500: "#d6ad5b",
          300: "#efd28f"
        },
        sand: {
          50: "#fbf8f0",
          100: "#f4ecdc",
          200: "#e8dcc5",
          300: "#d7c39f"
        }
      },
      fontFamily: {
        sans: ["var(--font-inter)", ...defaultTheme.fontFamily.sans],
        serif: ["var(--font-playfair)", ...defaultTheme.fontFamily.serif]
      },
      boxShadow: {
        luxury: "0 24px 80px rgba(13, 36, 27, 0.14)",
        soft: "0 18px 55px rgba(13, 36, 27, 0.10)"
      },
      backgroundImage: {
        "linen-noise":
          "radial-gradient(circle at 1px 1px, rgba(18, 50, 37, 0.08) 1px, transparent 0)"
      }
    }
  },
  plugins: []
};

export default config;
