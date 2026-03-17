/** @type {import('tailwindcss').Config} */
const config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: "#000000", // Void Black
        surface: "#0B0B0B",    // Obsidian
        gunmetal: "#1E2328",
        primary: "#C9CCD3",     // Cold Silver
        'lunar-white': '#E8E8E8',
        accent: "#D4731C",      // Ember
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
