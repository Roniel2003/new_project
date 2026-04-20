import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        agent: {
          navy: "#142154",
          blue: "#0B4797",
          cyan: "#059EDA",
          orange: "#E96E24",
          gold: "#F6B358",
          slate: "#798BAB",
          mist: "#E4DEDA",
          white: "#FFFFFF",
        },
      },
      boxShadow: {
        soft: "0 10px 30px rgba(20,33,84,0.10)",
      },
      borderRadius: {
        xl: "16px",
      },
    },
  },
  plugins: [],
} satisfies Config;
