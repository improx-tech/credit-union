/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        title: ['Montserrat', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
      colors: {
        navy: {
          950: '#040B1A',
          900: '#08142C',
          850: '#0F2042',
          800: '#162C58',
          700: '#1F3D75',
        },
        cobalt: {
          300: '#93C5FD',
          400: '#3B82F6',
          500: '#0066FF',
          600: '#0052CC',
          700: '#003D99',
        },
        ice: {
          50: '#F8FAFC',
          100: '#F1F5F9',
          200: '#E2E8F0',
          300: '#CBD5E1',
        },
      },
    },
  },
  plugins: [],
};
