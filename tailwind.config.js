/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'primary': '#A62130',
        'secondary': '#FBC105',
        'dark-blue': '#192B33',
        'success': "#07bc0c",
        'error': "#e74c3e",
        'info': "#3498db",
        'warning': "#f1c40f",
      }
    },
    screens: {
      'phone': { min: '320px', max: '768px' },

      'tablet': { min: ' 768px', max: '1024px' },

      'notebook': { min: '1024px', max: '1440px' },

      'desktop': { min: '1440px', max: '1920px' },

    },
    keyframes: {
      show: {
        '0%, 49.99%': { opacity: 0 },
        '50%, 100%': { opacity: 1 },
      }
    },
    animation: {
      show: 'show 1s ease-in-out ',
    }
  },
  plugins: [],
}

