import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          50: "#f4f7f5",
          100: "#e3ebe6",
          200: "#c7d8ce",
          300: "#9fbdad",
          400: "#6f9c86",
          500: "#4d8069",
          600: "#396653",
          700: "#2f5244",
          800: "#294238",
          900: "#14211b",
          950: "#0b1511"
        },
        moss: {
          50: "#effaf3",
          100: "#d8f3e2",
          200: "#b4e6c9",
          300: "#83d2a7",
          400: "#50b781",
          500: "#2d9b65",
          600: "#1e7c50",
          700: "#196241",
          800: "#174e36",
          900: "#14402e"
        },
        cream: {
          50: "#fdfcf9",
          100: "#f9f6ef",
          200: "#f2ecdf",
          300: "#e8dfcc",
          400: "#d8c9ac"
        },
        amber: {
          400: "#e6b35c",
          500: "#d99b38",
          600: "#b97b22"
        }
      },
      fontFamily: {
        sans: ["Inter", "Aptos", "Segoe UI", "system-ui", "sans-serif"],
        display: ["Iowan Old Style", "Palatino Linotype", "Book Antiqua", "Georgia", "serif"]
      },
      boxShadow: {
        soft: "0 2px 8px rgba(20, 33, 27, 0.04), 0 16px 40px rgba(20, 33, 27, 0.06)",
        lift: "0 24px 70px rgba(20, 33, 27, 0.14)"
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" }
        }
      },
      animation: {
        "fade-up": "fade-up 0.55s ease-out both",
        float: "float 6s ease-in-out infinite"
      }
    }
  },
  plugins: []
};

export default config;
