import type { Config } from 'tailwindcss'

export default {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0057A8',
        secondary: '#00B8A9',
        accent: '#FF6F3C',
        neutralDark: '#333333',
        neutralLight: '#FFFFFF'
      },
      borderRadius: {
        btn: '8px',
        input: '6px',
        card: '12px',
        container: '16px'
      },
      boxShadow: {
        card: '0 6px 24px rgba(0,0,0,0.08)'
      }
    }
  },
  plugins: []
} satisfies Config
