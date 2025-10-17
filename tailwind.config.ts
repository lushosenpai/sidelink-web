import type { Config } from 'tailwindcss'
import typography from '@tailwindcss/typography'

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./sections/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#e6f5fd',
          100: '#cceafa',
          200: '#99d5f5',
          300: '#66c0f0',
          400: '#33abeb',
          500: '#028dcd',
          600: '#0271a4',
          700: '#01557b',
          800: '#013952',
          900: '#001d29'
        },
        secondary: {
          50: '#fef6ec',
          100: '#fdedd9',
          200: '#fbdbb3',
          300: '#f9c98d',
          400: '#f7b767',
          500: '#f79b31',
          600: '#c67c27',
          700: '#945d1d',
          800: '#633e14',
          900: '#311f0a'
        },
        neutral: {
          50: '#f9fafb',
          100: '#f3f4f6',
          200: '#e5e7eb',
          300: '#d1d5db',
          400: '#9ca3af',
          500: '#6b7280',
          600: '#4b5563',
          700: '#374151',
          800: '#1f2937',
          900: '#111827'
        }
      },
      container: {
        center: true,
        padding: '1rem',
        screens: {
          "2xl": "1200px"
        }
      }
    }
  },
  plugins: [typography]
}

export default config
