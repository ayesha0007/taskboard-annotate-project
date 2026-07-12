import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        surface: "#0F1115",
        panel: "#171A21",
        border: "#262B36",
        muted: "#8A8F9C",
        accent: "#5B8DEF",
        todo: "#8A8F9C",
        progress: "#F5A623",
        done: "#39C48F",
        danger: "#EF5B5B",
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
      },
      borderRadius: {
        card: "10px",
      },
    },
  },
  plugins: [],
};

export default config;
