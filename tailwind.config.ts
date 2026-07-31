import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: "#F2F3F5",
        surface: "#FFFFFF",
        ink: "#14171A",
        inksoft: "#5B6169",
        line: "#E3E5E8",
        indigo: "#5B5BD6",
        indigodark: "#4444B8",
        high: "#DC4C3E",
        medium: "#E0A526",
        low: "#3FA66E",
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(20,23,26,0.06), 0 1px 0 rgba(20,23,26,0.04)",
        pop: "0 10px 26px rgba(20,23,26,0.16)",
      },
    },
  },
  plugins: [],
};
export default config;
