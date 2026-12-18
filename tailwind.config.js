/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: { brand: "#00B159", forest: "#0B6B3A", ink: "#123B26", orange: "#F97316", cream: "#F7FBE8", mint: "#E8F8EE", sun: "#FFD23F" },
      fontFamily: {
        display: ["Fredoka", "Nunito", "ui-rounded", "sans-serif"],
        body: ["Nunito", "ui-rounded", "system-ui", "sans-serif"],
      },
    },
  },
};
