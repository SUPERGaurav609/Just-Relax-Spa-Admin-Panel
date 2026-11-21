/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        spa: {
          bg: "#FCFBF8",
          card: "#F7F1E7",
          border: "#e8dfd1",
          gold: "#a67c32",
          goldLight: "#d4b370",
          goldDark: "#856024",
          text: "#221910",
          muted: "#7c7267",
        },
      },
      fontFamily: {
        serif: ["Playfair Display", "Georgia", "serif"],
        sans: ["Plus Jakarta Sans", "Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
}
