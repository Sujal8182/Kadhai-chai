import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        tea: {
          dark: "#2B1B14",
          ink: "#1F140F",
          muted: "#5C473C",
        },
        milk: {
          cream: "#FAF4EA",
          ginger: "#F1E5D3",
          sand: "#E3D1B9",
        },
        kulhad: {
          DEFAULT: "#C85A32",
          deep: "#A34220",
          soft: "#E58D6B",
        },
        cardamom: {
          DEFAULT: "#5F6F52",
          soft: "#8A9A7B",
        },
        turmeric: "#D49B35",
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "Georgia", "serif"],
        sans: ["var(--font-space-grotesk)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
