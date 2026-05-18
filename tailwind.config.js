export default {
  content: ["./index.html", "./src/**/*.{vue,js}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        fylo: {
          cyan: "#65e2d9",
          blue: "#339ecc",
          intro: "#1c2431",
          main: "#181f2a",
          card: "#202a3c",
          footer: "#0b1523",
          light: "#fbfdff"
        }
      },
      fontFamily: {
        body: ["Open Sans", "sans-serif"],
        heading: ["Raleway", "sans-serif"]
      },
      boxShadow: {
        panel: "0 1.25rem 1.8rem rgb(0 0 0 / 0.12)"
      }
    }
  },
  plugins: []
};
