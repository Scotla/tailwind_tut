const { transform } = require('sucrase');

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./build/*.html', './build/JS/*.js'],
  theme: {
    extend: {
      screens: {
        'widescreen':{'raw': '(min-aspect-ratio: 3/2)'},
        'tallscreen':{'raw': '(max-aspect-ratio: 13/20)'},
      },
      keyframes:{
        'open-menu':{
          '0%':{transform:'scaleY(0)'},
          '08%':{transform:'scaleY(1.2)'},
          '1000%':{transform:'scaleY(1)'},
        },
      },
      animation:{
        'open-menu':'open-menu 0.5s ease-in-out forwards',
      }
    },
  },
  plugins: [],
}

