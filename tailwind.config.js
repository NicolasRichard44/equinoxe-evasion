/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{html,ts}',
  ],
  theme: {
    extend: {
      // Palette tirée du logo (coucher de soleil sur les champs) et des visuels Instagram
      colors: {
        cream: '#fdeee4',
        'warm-white': '#fffaf6',
        // Bruns chauds : du pêche clair au chocolat
        earth: {
          50: '#fff6f0',
          100: '#fde8dc',
          200: '#f6cfb9',
          300: '#e9ae8c',
          400: '#cf8a62',
          500: '#a9663f',
          600: '#86502f',
          700: '#6a3e25',
          800: '#52301d',
          900: '#3a2417',
        },
        // Ocre et ambre du soleil couchant (accents)
        gold: {
          300: '#f7c58a',
          400: '#f0a85c',
          500: '#d9843a',
          600: '#b0601f',
        },
        // Ciel du logo
        peach: {
          100: '#fee9de',
          200: '#fcd9c6',
          300: '#f7c0a4',
          400: '#f2a585',
        },
        // Turquoise des affiches (couleur secondaire)
        lagoon: {
          100: '#d9f0ef',
          500: '#2f9c9a',
          600: '#24807e',
        },
        forest: {
          100: '#ddebd9',
          500: '#3d7534',
        },
      },
      fontFamily: {
        heading: ['Lora', 'Georgia', 'serif'],
        script: ['"Caveat Brush"', 'cursive'],
        body: ['Lato', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
    require('@tailwindcss/forms'),
  ],
};
