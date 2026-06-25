import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: 'class',
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0b0f19", // Dark charcoal/slate default
        foreground: "#cbd5e1", // Slate 300
        panel: "#1e293b", // Slate 800
        panelHover: "#334155", // Slate 700
        border: "#334155", // Slate 700
        primary: {
          DEFAULT: "#3b82f6", // Muted blue
          dark: "#2563eb"
        },
        danger: {
          DEFAULT: "#ef4444", // Red for hotspots
          dark: "#dc2626"
        },
        warning: {
          DEFAULT: "#f59e0b",
          dark: "#d97706"
        }
      },
    },
  },
  plugins: [],
};
export default config;
