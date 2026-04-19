import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        // Iron Forge brand — high-voltage orange on gunmetal.
        brand: {
          50: "#fff5ec",
          100: "#ffe4c9",
          200: "#ffc48a",
          300: "#ff9d4c",
          400: "#ff7a1f",
          500: "#f55a00",
          600: "#d14600",
          700: "#a83600",
          800: "#7c2803",
          900: "#4f1a03",
        },
        iron: {
          50: "#f5f6f8",
          100: "#e7e9ee",
          200: "#c5cad4",
          300: "#97a0b1",
          400: "#69748a",
          500: "#4a5468",
          600: "#363e4f",
          700: "#252b38",
          800: "#161a23",
          900: "#0b0d13",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "hero-pattern":
          "radial-gradient(ellipse at top left, rgba(245,90,0,0.25), transparent 55%), radial-gradient(ellipse at bottom right, rgba(17,20,28,0.9), transparent 60%)",
        "grid-iron":
          "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
      },
      backgroundSize: {
        "grid-lg": "48px 48px",
      },
    },
  },
  plugins: [],
};
export default config;
