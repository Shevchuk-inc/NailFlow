import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#f5f5f5",
        foreground: "#1a1a1a",
        accent: {
          light: "#f7e9f2",
          DEFAULT: "#d8cbd6",
          dark: "#b7a9b8",
        },
        muted: {
          light: "#faf7f5",
          DEFAULT: "#e5e1dd",
        },
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 18px 45px rgba(0, 0, 0, 0.08)",
      },
    },
  },
  plugins: [],
};

export default config;

