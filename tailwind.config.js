/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#1D4ED8',
        secondary: '#F59E0B',
        accent: '#10B981',
        dark: '#111827',
        light: '#F3F4F6',
        danger: '#EF4444',
        success: '#22C55E',
      },
    },
  },
  plugins: [],
}
