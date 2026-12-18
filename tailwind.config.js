
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./script.js"
  ],
  theme: {
    extend: {
        backgroundImage:{
            backgroundImage: {
  "home": "url('../img/Fundo-Restaurante.jpg')"
}
        }
    },
  },
  plugins: [],
}