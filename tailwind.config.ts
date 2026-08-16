import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#070a12",
        panel: "rgba(14, 22, 38, 0.68)",
        cyan: "#35d6ff",
        mint: "#69f5c8",
        ember: "#ffb86c",
        magenta: "#ff6edb",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 42px rgba(53, 214, 255, 0.24)",
      },
    },
  },
  plugins: [],
} satisfies Config;
