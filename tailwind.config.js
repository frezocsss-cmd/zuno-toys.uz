/** @type {import('tailwindcss').Config} */
const opacity = Object.fromEntries(
  Array.from({ length: 21 }, (_, index) => {
    const value = index * 5;
    return [value, String(value / 100)];
  }),
);

export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  safelist: ['bg-canvas'],
  theme: {
    extend: {
      opacity,
      colors: {
        canvas: '#F5E8DC',
        cream: {
          DEFAULT: '#F8EEE5',
          deep: '#F5E8DC',
          soft: '#FFF9F3',
        },
        cocoa: {
          DEFAULT: '#8C552E',
          dark: '#38271F',
          deep: '#57351F',
          soft: '#B47A4E',
          muted: '#967D6B',
        },
        blush: {
          DEFAULT: '#D98D9C',
          deep: '#C27687',
          soft: '#F4E2E5',
        },
        line: '#E8D4C2',
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Manrope', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 14px 36px -22px rgba(87, 53, 31, 0.28)',
        card: '0 22px 50px -28px rgba(87, 53, 31, 0.34)',
        float: '0 28px 60px -26px rgba(140, 85, 46, 0.38)',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.75rem',
      },
      backgroundImage: {
        'grain-dots':
          'radial-gradient(rgba(140, 85, 46, 0.16) 1px, transparent 1px)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0) rotate(-3deg)' },
          '50%': { transform: 'translateY(-10px) rotate(3deg)' },
        },
      },
      animation: {
        float: 'float 5s ease-in-out infinite',
        'float-slow': 'float-slow 7s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
