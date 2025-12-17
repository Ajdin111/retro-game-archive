/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Retro neon colors from your design
        'neon-purple': '#b537f2',
        'neon-cyan': '#00f0ff',
        'neon-pink': '#ff10f0',
        'neon-green': '#39ff14',
        'dark-bg': '#0a0a0f',
        'dark-card': '#1a1a2e',
        'dark-card-hover': '#252541',
      },
      fontFamily: {
        'orbitron': ['Orbitron', 'sans-serif'],
        'poppins': ['Poppins', 'sans-serif'],
        'inter': ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}