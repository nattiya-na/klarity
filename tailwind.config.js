/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        sidebar: '#0F1F3D',
        navy: '#1A2A44',
        main: '#F8F9FB',
        card: '#FFFFFF',
        'accent-blue': '#3B6FE0',
        'sidebar-active': '#1E3258',
        success: '#16A34A',
        'success-bg': '#F0FDF4',
        warning: '#D97706',
        'warning-bg': '#FFFBEB',
        muted: '#64748B',
        dark: '#0A1628',
      },
      fontFamily: {
        sans: ['Inter', 'Noto Sans Thai', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
