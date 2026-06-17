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
        ink: "#0B0B0F",
        surface: "#15151C",
        coral: "#FF4B3E",
        muted: "#A1A1AA"
      },
      boxShadow: {
        glow: "0 0 40px rgba(255, 75, 62, 0.18)"
      }
    }
  },
  plugins: []
};

export default config;
