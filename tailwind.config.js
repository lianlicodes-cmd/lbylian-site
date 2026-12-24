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
      // One dark colour (dark blue) and one accent (lime). Lian, 24 Dec 2026: no black, no cyan.
      colors: {
        black: "#00063d",
        brand: {
          black: "#00063d",
          carrara: "#f1f2ec",
          sulu: "#bff47b",
          gray: "#00063d",
          dust: "#00063d",
          accent: "#bff47b",
          pink: "#ff1fa9",
          forest: "#55701c",
          navy: "#00063d",
        },
      },
      fontFamily: {
        sans: ['"Syne"', "system-ui", "sans-serif"],
        display: ['"Syne"', "system-ui", "sans-serif"],
        serif: ['"Syne"', "system-ui", "sans-serif"],
      },
      // No grey shadows anywhere (Lian, 24 Dec 2026)
      boxShadow: Object.fromEntries(["sm", "DEFAULT", "md", "lg", "xl", "2xl"].map((k) => [k, "0 0 #0000"])),
      borderRadius: { xl: "1.25rem", "2xl": "1.5rem" },
    },
  },
};
