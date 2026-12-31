/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      screens: { xs: '450px' },
      colors: {
        primary: 'rgb(var(--c-primary) / <alpha-value>)',
        secondary: 'rgb(var(--c-secondary) / <alpha-value>)',
        tertiary: 'rgb(var(--c-tertiary) / <alpha-value>)',
        'black-100': 'rgb(var(--c-black-100) / <alpha-value>)',
        'black-200': 'rgb(var(--c-black-200) / <alpha-value>)',
        'white-100': 'rgb(var(--c-white-100) / <alpha-value>)',
        ink: 'rgb(var(--c-ink) / <alpha-value>)',
        accent: '#915eff',
      },
      boxShadow: { card: 'var(--shadow-card)' },
      fontFamily: { sans: ['Poppins', 'sans-serif'] },
    },
  },
  plugins: [],
};
