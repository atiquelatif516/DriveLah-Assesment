/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      screens: {
        '3xl': '1920px', // Custom breakpoint for 1920px and above
      },
      colors: {
        //#026786
        primary: {
          DEFAULT: '#1CB5B4', // For backgrounds, borders, etc.
          dark: '#159E9D', // Slightly darker for hover states
          text: '#026786', // Darker for text (better contrast)
        },
        gray: {
          50: '#FCFCFC',
          100: '#F3F4F6',
          200: '#E6E6E6',
          300: '#D1D5DB',
          400: '#9CA3AF',
          500: '#6B7280',
          600: '#4B5563',
          700: '#374151',
          800: '#1F2937',
          900: '#111827',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        museo: ['MuseoSansRounded', 'Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
