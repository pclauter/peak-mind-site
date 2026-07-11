import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: "#173a5e", dark: "#0f2740", light: "#1f4d78" },
        brandgreen: { DEFAULT: "#2f9e44", dark: "#237a34", soft: "#e7f4ea" },
        brandblue: "#1f7fd1",
        sun: "#f2b705",
        ink: "#20303f",
        muted: "#5b6b78",
        line: "#e4ebe9",
        soft: "#f5f8f6",
        cream: "#faf9f5",
      },
      maxWidth: { wrap: "1160px" },
      boxShadow: {
        card: "0 10px 30px rgba(18,44,71,.08)",
        lift: "0 18px 44px rgba(18,44,71,.14)",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "Georgia", "serif"],
      },
    },
  },
  plugins: [],
};

export default config;
