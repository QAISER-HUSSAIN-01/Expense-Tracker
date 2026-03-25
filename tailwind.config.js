/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eefbf3',
          100: '#d7f5e2',
          200: '#b2ebc9',
          300: '#7ed8a6',
          400: '#46bd7b',
          500: '#229f5e',
          600: '#157f49',
          700: '#14653d',
          800: '#145134',
          900: '#12432c',
        },
        accent: {
          50: '#fff8eb',
          100: '#ffefc6',
          200: '#ffdc88',
          300: '#ffc64c',
          400: '#ffaf1f',
          500: '#f98c07',
          600: '#dd6502',
          700: '#b74406',
          800: '#94340c',
          900: '#7a2c0d',
        },
      },
      boxShadow: {
        glow: '0 20px 60px rgba(34, 159, 94, 0.24)',
        soft: '0 12px 40px rgba(15, 23, 42, 0.18)',
      },
      backgroundImage: {
        grid:
          'linear-gradient(to right, rgba(148, 163, 184, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(148, 163, 184, 0.08) 1px, transparent 1px)',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'ui-sans-serif', 'system-ui'],
      },
    },
  },
  plugins: [],
};
