import type { Config } from 'tailwindcss'

const config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['Playfair Display', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        primary: '#C8B8E8',
        secondary: '#9B85B8',
        overlay: '#E2D6F2',
        tertiary: '#EEE7F8',
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'shimmer': 'shimmer 2s infinite',
        'glow': 'glow 2s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        shimmer: {
          '0%': { opacity: '0.5' },
          '50%': { opacity: '1' },
          '100%': { opacity: '0.5' },
        },
        glow: {
          "0%,100%": {
            textShadow: "0 0 10px rgba(168,143,208,.45)",
          },
          "50%": {
            textShadow: "0 0 24px rgba(168,143,208,.75)",
          },
        },
      },
    },
  },
  plugins: [],
} satisfies Config

export default config
