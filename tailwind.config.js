/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#1746EA",
        dark: "#000000",
        "primary-light": "rgba(85, 123, 255, 0.09)",
      },
      fontFamily: {
        poppins: ["Poppins", "sans-serif"],
        dmsans: ["DM Sans", "sans-serif"],
        inter: ["Inter", "sans-serif"],
      },
      boxShadow: {
        'nav-inner': 'inset 0px 2px 0px rgba(255, 255, 255, 0.1), inset 0px 4px 17.2px #466FFF',
        'btn-glow': 'inset 4px 4px 20px #557BFF',
      }
    },
  },
  plugins: [],
}


