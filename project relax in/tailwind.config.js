/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f0f9f6',
          100: '#d9f0e8',
          200: '#b3e0d1',
          300: '#80c9b2',
          400: '#4aad8e',
          500: '#2d8f6e',
          600: '#237357',
          700: '#1d5c47',
          800: '#194a3a',
          900: '#153d31',
          950: '#0b221b',
        },
        warm: {
          50: '#faf8f5',
          100: '#f3efe8',
          200: '#e6dfd2',
          300: '#d4c9b4',
          400: '#bfad91',
          500: '#a89472',
          600: '#8f7a5c',
          700: '#75644c',
          800: '#5e5040',
          900: '#4d4236',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Playfair Display', 'Georgia', 'serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.8s ease-out forwards',
        'slide-up': 'slideUp 0.7s ease-out forwards',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
    },
  },
  plugins: [],
};
