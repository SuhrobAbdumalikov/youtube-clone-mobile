/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./App.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        black: {
          100: "#333333",
          200: "#373737",
          300: "#272727",
          400: "#212121",
          500: "#1F1D1F",
          600: "#0F0F0F",
        },
        red: {
          100: "#FF0000",
          200: "#BB2619",
        },
        blue: "#5CA4F8",
      },
    },
  },
  plugins: [],
};
