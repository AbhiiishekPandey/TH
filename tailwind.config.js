/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Vibrant Indigo/Blue Primary
        primary: {
          50: '#E0E5F2',
          100: '#D5DEEF',
          200: '#B6C5EA',
          300: '#8FA6E4',
          400: '#6485DE',
          500: '#4318FF', // Main Primary Color
          600: '#3A16D8',
          700: '#3214B2',
          800: '#2A128C',
          900: '#231068',
        },
        // Modern Clean Backgrounds
        background: {
          light: '#F4F7FE', // Global App Background
          DEFAULT: '#F4F7FE',
          paper: '#FFFFFF', // Card/Component Background
        },
        // Text Colors
        text: {
          primary: '#1B254B', // Main Headings
          secondary: '#A3AED0', // Subtitles/Body
          disabled: '#E0E5F2',
        },
        // Functional Colors
        secondary: '#6AD2FF', // Light Blue
        success: '#05CD99',   // Green
        warning: '#FFB547',   // Orange
        error: '#EE5D50',     // Red
        danger: {
            DEFAULT: '#EE5D50',
            500: '#EE5D50',
        },
        // Maintaining backward compatibility for existing classes using 'secondary' object structure where possible
        // but prioritizing the new flat design colors for main logical keys
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 2px 15px -3px rgba(0, 0, 0, 0.07), 0 10px 20px -2px rgba(0, 0, 0, 0.04)',
        'medium': '0 4px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
