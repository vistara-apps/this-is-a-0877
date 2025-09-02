/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(220 89.8% 53.1%)',
        accent: 'hsl(204 100% 50%)',
        bg: 'hsl(210 40% 96.1%)',
        surface: 'hsl(210 40% 98%)',
        text: 'hsl(212 40% 25.1%)',
        muted: 'hsl(210 40% 60%)',
        // Dark theme colors
        'dark-bg': 'hsl(225 25% 8%)',
        'dark-surface': 'hsl(225 20% 12%)',
        'dark-border': 'hsl(225 15% 18%)',
        'dark-text': 'hsl(210 40% 95%)',
        'dark-muted': 'hsl(210 15% 65%)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'card': '0 4px 12px hsla(0, 0%, 0%, 0.08)',
        'dark-card': '0 4px 12px hsla(0, 0%, 0%, 0.3)',
      },
    },
  },
  plugins: [],
}