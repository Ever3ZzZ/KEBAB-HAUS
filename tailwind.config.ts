import type { Config } from "tailwindcss"

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg0: "#080808",
        bg1: "#0b0b0b",
        bg2: "#101010",
        bg3: "#161616",
        bg4: "#1f1f1f",
        ink: "#f5efe6",
        "ink-dim": "rgba(245,239,230,0.62)",
        "ink-faint": "rgba(245,239,230,0.38)",
        gold: "#e8c07a",
        amber: "#f2a33c",
        ember: "#e0762a",
        copper: "#b4552d",
      },
      borderRadius: {
        card: "18px",
      },
      transitionTimingFunction: {
        spring: "cubic-bezier(0.34, 1.56, 0.64, 1)",
        smooth: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
}

export default config
