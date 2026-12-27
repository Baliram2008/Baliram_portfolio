/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#09090B',
        surface: '#111114',
        surface2: '#18181C',
        ink: '#E8EAED',
        muted: '#9AA0A9',
        gold: '#F5B544',
        goldDeep: '#E58A2B',
        line: 'rgba(255,255,255,0.08)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Kanit', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 40px -10px rgba(245,181,68,0.55)',
        card: '0 20px 50px -25px rgba(0,0,0,0.8)',
      },
    },
  },
  plugins: [],
}
