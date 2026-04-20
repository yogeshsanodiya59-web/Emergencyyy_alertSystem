/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        surface: "#131313",
        surface_variant: "#353534",
        surface_container_lowest: "#0e0e0e",
        surface_container_low: "#1c1b1b",
        surface_container: "#201f1f",
        surface_container_high: "#2a2a2a",
        surface_container_highest: "#353534",
        primary: "#ffb4aa",
        primary_container: "#ff544e",
        on_surface: "#e5e2e1",
        on_surface_variant: "#e7bdb7",
        error: "#ffb4ab",
        error_container: "#93000a",
        on_error_container: "#ffdad6",
        tertiary: "#68d3fc",
        outline_variant: "#5d3f3b"
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        display: ["Public Sans", "sans-serif"]
      }
    },
  },
  plugins: [],
}
