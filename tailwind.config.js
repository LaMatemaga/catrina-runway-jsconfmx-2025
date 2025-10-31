/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#FF6B9D',
        secondary: '#FDB913',
        accent: '#9B4DCA',
        dark: '#1F1B24',
        light: '#FFF5E6',
        success: '#10B981',
        legendary: '#A855F7',
        mythic: '#F59E0B',
      },
      fontFamily: {
        'decorative': ['Pirata One', 'cursive'],
        'body': ['Inter', 'sans-serif'],
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'sparkle': 'sparkle 1.5s ease-in-out infinite',
        'runway-walk': 'runway-walk 8s ease-in-out forwards',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        sparkle: {
          '0%, 100%': { opacity: '0', transform: 'scale(0)' },
          '50%': { opacity: '1', transform: 'scale(1)' },
        },
        'runway-walk': {
          '0%': { transform: 'translateZ(-10) translateX(0)' },
          '100%': { transform: 'translateZ(0) translateX(0)' },
        }
      }
    },
  },
  plugins: [],
}