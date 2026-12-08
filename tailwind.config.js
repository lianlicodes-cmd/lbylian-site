/*
  One shared Tailwind settings file for the whole site.
  It combines the settings that used to sit at the top of each page.
  After changing any Tailwind classes in the HTML, rebuild the CSS:
    npx tailwindcss@3 -c tailwind.config.js -i src/tailwind.css -o css/styles.css --minify
*/
module.exports = {
  content: ["./*.html"],
  safelist: ["rotate-180", "opacity-100"],
  theme: {
    extend: {
      colors: {
        brand: {
          black: "#010101",
          carrara: "#f1f2ec",
          sulu: "#bff47b",
          gray: "#444443",
          dust: "#949492",
          accent: "#05e0e9",
          pink: "#ff1fa9",
          forest: "#6a8927",
          navy: "#00063d",
        },
      },
      fontFamily: {
        sans: ['"Syne"', "system-ui", "sans-serif"],
        display: ['"Syne"', "system-ui", "sans-serif"],
        serif: ['"Syne"', "system-ui", "sans-serif"],
      },
      borderRadius: { xl: "1.25rem", "2xl": "1.5rem" },
    },
  },
};
