import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: "#173a5e", dark: "#122c47", light: "#1f4d78" },
        brandgreen: { DEFAULT: "#2f9e44", dark: "#237a34" },
        brandblue: "#1f7fd1",
        sun: "#f2b705",
        ink: "#20303f",
        muted: "#5b6b78",
        line: "#e4ebe9",
        soft: "#f4f8f6",
      },
      maxWidth: { wrap: "1120px" },
      boxShadow: { card: "0 10px 30px rgba(18,44,71,.08)" },
      fontFamily: {
        sans: ["var(--font-sans)", "Segoe UI", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
