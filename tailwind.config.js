/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class', // Enables the Toggle Button feature
  theme: {
    extend: {
      colors: {
        // Your Logo Colors
        arcRed: {
          DEFAULT: "#C1272D", // Main Red
          dark: "#8a1b20",    // Darker Red for hover
          light: "#e55b60"    // Lighter Red for glows
        },
        arcDark: {
          DEFAULT: "#2A2F3A", // Slate Grey (Shield border)
          deep: "#0a0a0f",    // Deep Black (Background)
        }
      },
    },
  },
  plugins: [],
}