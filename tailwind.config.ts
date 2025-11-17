import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        "mickey-red": "#e62329",
        "mickey-yellow": "#ffcc00",
        "mickey-black": "#1c1c1d",
        "mickey-cream": "#f9f2e7"
      },
      fontFamily: {
        display: ["'Mouse Memoirs'", "cursive"],
        sans: ["'Poppins'", "sans-serif"]
      },
      boxShadow: {
        glow: "0 10px 40px rgba(230, 35, 41, 0.25)"
      }
    }
  },
  plugins: []
};

export default config;
