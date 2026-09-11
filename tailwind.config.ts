import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#030508",
        cyberDark: "#030508",
        cyberSurface: "#070b12",
        cyberSurfaceLight: "#0e1624",
        cyberCyan: "#00f0ff",
        cyberTeal: "#00ffcc",
        cyberAmber: "#ffaa00",
        cyberGreen: "#00ff88",
        cyberRed: "#ff0055",
        brand: {
          50: "#e0faff",
          100: "#b9f5ff",
          400: "#38e1ff",
          500: "#00f0ff",
          600: "#00c4d4",
        },
      },
      fontFamily: {
        mono: ["var(--font-jetbrains)", "monospace"],
        display: ["var(--font-space-grotesk)", "sans-serif"],
      },
      backgroundImage: {
        "cyber-grid":
          "linear-gradient(to right, rgba(0, 240, 255, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(0, 240, 255, 0.04) 1px, transparent 1px)",
      },
    },
  },
  plugins: [],
};
export default config;
