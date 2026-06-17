import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ["Cormorant Garamond", "Georgia", "serif"],
      },
      colors: {
        cream: "#fff8ef",
        blush: "#f8ced9",
        peach: "#f7b98e",
        lavender: "#bdb1ee",
        sage: "#98bfa5",
        ink: "#4f3e48",
        gold: "#d8b46d",
      },
      boxShadow: {
        glow: "0 24px 80px rgba(198, 132, 158, 0.28)",
        soft: "0 18px 60px rgba(113, 91, 101, 0.14)",
      },
    },
  },
  plugins: [],
} satisfies Config;
