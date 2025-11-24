// tailwind.config.js
import colors from 'tailwindcss/colors'

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        amber: colors.amber,
        rose: colors.rose,
        lime: colors.lime,
        cyan: colors.cyan,
        teal: colors.teal,
        violet: colors.violet,
      },
    },
  },
  plugins: [],
}