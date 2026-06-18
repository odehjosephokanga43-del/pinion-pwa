/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: '#081B3A', light: '#0d2550', dark: '#040f20' },
        teal: { DEFAULT: '#22E6C9', dim: '#1abfaa' },
        purple: { DEFAULT: '#7B61FF', dim: '#6450e0' },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'radial-teal': 'radial-gradient(ellipse at top, rgba(34,230,201,0.12) 0%, transparent 60%)',
      },
    },
  },
  plugins: [],
};
