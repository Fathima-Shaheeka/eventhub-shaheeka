/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          50:  "#F0FDFA",
          100: "#CCFBF1",
          600: "#0F766E",
          700: "#115E59",
        },
        accent:  { 600: "#EA580C" },
        success: { 700: "#15803D" },
        error:   { 700: "#B91C1C" },
        warning: { 100: "#FFEDD5" },
      },
      borderRadius: { DEFAULT: "8px" },
      spacing: {
        "1": "4px", "2": "8px", "3": "12px", "4": "16px",
        "6": "24px", "8": "32px", "12": "48px", "16": "64px",
      },
      height: { btn: "44px" },
    },
  },
  plugins: [],
};