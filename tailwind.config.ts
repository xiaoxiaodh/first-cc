import type { Config } from 'tailwindcss'

export default {
  darkMode: 'class',
  content: ['./src/**/*.{vue,ts,html}'],
  theme: {
    extend: {
      colors: {
        tomato: '#e74c3c',
        mint: '#2ecc71',
        apple: {
          bg: '#1c1c1e',
          card: '#2c2c2e',
          border: '#3a3a3c',
          surface: '#3c3c3e',
        },
      },
      fontFamily: {
        sans: ['Inter', 'SF Pro Display', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
} satisfies Config