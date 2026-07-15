import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
      screens: { "2xl": "1280px" },
    },
    extend: {
      colors: {
        primary: {
          DEFAULT: "#355E3B",
          foreground: "#FFF8ED",
        },
        gold: {
          DEFAULT: "#D4AF37",
          light: "#E8CB6A",
        },
        background: "#FFF8ED",
        surface: "#FFFFFF",
        ink: "#2A2A2A",
        muted: "#6B6B6B",
        border: "#E9E3D5",
      },
      fontFamily: {
        display: ["var(--font-playfair)", "serif"],
        body: ["var(--font-inter)", "sans-serif"],
      },
      borderRadius: {
        xl: "1.25rem",
        "2xl": "1.75rem",
      },
      boxShadow: {
        soft: "0 8px 40px -12px rgba(42, 42, 42, 0.12)",
        gold: "0 8px 30px -8px rgba(212, 175, 55, 0.35)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.8s ease-out forwards",
        shimmer: "shimmer 3s linear infinite",
        "accordion-down": "accordion-down 0.3s ease",
        "accordion-up": "accordion-up 0.3s ease",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
