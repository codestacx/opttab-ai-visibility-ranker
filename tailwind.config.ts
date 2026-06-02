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
        surface: {
          primary: "#0A0A0F",
          secondary: "#111118",
          tertiary: "#1A1A24"
        },
        border: {
          subtle: "#1E1E2E",
          DEFAULT: "#2A2A3E"
        },
        accent: {
          primary: "#6C6FFF",
          success: "#00D4AA",
          warning: "#FFB547",
          danger: "#FF4D6A"
        },
        text: {
          primary: "#F0F0FA",
          secondary: "#8888AA",
          tertiary: "#55556A"
        }
      },
      boxShadow: {
        glow: "0 0 32px rgba(108, 111, 255, 0.16)",
        panel: "0 20px 80px rgba(0, 0, 0, 0.32)"
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "Inter", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: []
};

export default config;
