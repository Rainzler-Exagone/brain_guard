/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all of your component files.
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        background: "rgb(var(--background) / <alpha-value>)",
        card: "rgb(var(--card) / <alpha-value>)",
        primary: {
          DEFAULT: "rgb(var(--primary) / <alpha-value>)",
          glow: "var(--primary-glow)",
        },
        secondary: "rgb(var(--secondary) / <alpha-value>)",
        danger: {
          DEFAULT: "rgb(var(--danger) / <alpha-value>)",
          glow: "var(--danger-glow)",
        },
        success: "rgb(var(--success) / <alpha-value>)",
        warning: "rgb(var(--warning) / <alpha-value>)",
        muted: "rgb(var(--muted) / <alpha-value>)",
        white: "rgb(var(--color-white) / <alpha-value>)",
        black: "rgb(var(--color-black) / <alpha-value>)",
        gray: {
          800: "rgb(var(--color-gray-800) / <alpha-value>)",
          700: "rgb(var(--color-gray-700) / <alpha-value>)",
          600: "rgb(var(--color-gray-600) / <alpha-value>)",
          500: "rgb(var(--color-gray-500) / <alpha-value>)",
          400: "rgb(var(--color-gray-400) / <alpha-value>)",
        }
      },
      fontFamily: {
        // We'll map these to Inter/Outfit later if possible
        sans: ["Inter", "sans-serif"],
        mono: ["SpaceMono", "monospace"],
      },
    },
  },
  plugins: [],
};
