/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'navy-950': '#070D1A',
        'navy-900': '#0B1220',
        'navy-800': '#111B2E',
        'navy-700': '#1B2A45',
        'accent-500': '#3B82F6',
        'accent-400': '#60A5FA',
        'ink-100': '#E2E8F0',
        'ink-300': '#94A3B8',
        'ink-500': '#64748B',
      },
      fontFamily: {
        sans: ['ui-sans-serif', 'system-ui', '-apple-system', '"Segoe UI"', 'Roboto', '"Helvetica Neue"', 'Arial', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
