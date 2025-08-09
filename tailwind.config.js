/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'purple-500': '#8b5cf6',
        'yellow-500': '#eab308',
        'cyan-500': '#06b6d4',
        'green-500': '#22c55e',
        'red-500': '#ef4444',
        'blue-500': '#3b82f6',
        'orange-500': '#f97316',
      }
    },
  },
  plugins: [],
}