/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'background-dark': '#0A0F1E',
        'background-light': '#121A31',
        'primary': '#2563EB', // Blue
        'accent-cyan': '#00F6FF',
        'accent-purple': '#7B61FF',
        'text-primary': '#E0E0E0',
        'text-secondary': '#8A94AD',
        'border-color': 'rgba(138, 148, 173, 0.2)',
      },
      fontFamily: {
        sans: ['"Inter"', 'sans-serif'],
      },
      keyframes: {
        glow: {
          '0%, 100%': { opacity: 0.7 },
          '50%': { opacity: 1 },
        },
      },
      animation: {
        glow: 'glow 2s ease-in-out infinite',
      },
      boxShadow: {
        'cyan-glow': '0 0 15px 5px rgba(0, 246, 255, 0.2), 0 0 5px 1px rgba(0, 246, 255, 0.1)',
        'purple-glow': '0 0 15px 5px rgba(123, 97, 255, 0.2), 0 0 5px 1px rgba(123, 97, 255, 0.1)',
      }
    },
  },
  plugins: [],
};
