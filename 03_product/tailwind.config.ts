import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Inter"', '"SF Pro Display"', "system-ui", "sans-serif"],
        serif: ['"Charter"', '"Iowan Old Style"', "Georgia", "serif"],
        mono: ['"JetBrains Mono"', '"SF Mono"', "ui-monospace", "monospace"],
      },
      colors: {
        ink: {
          50: "#fafaf9",
          100: "#f5f5f4",
          200: "#e7e5e4",
          300: "#d6d3d1",
          400: "#a8a29e",
          500: "#78716c",
          600: "#57534e",
          700: "#44403c",
          800: "#292524",
          900: "#1c1917",
          950: "#0c0a09",
        },
        brand: {
          DEFAULT: "#c43c2a",
          light: "#e85a44",
          dark: "#9c2b1d",
        },
      },
      borderRadius: {
        xs: "3px",
      },
    },
  },
  plugins: [],
};
export default config;
