/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#FAF6F0',
        linen: '#F3ECE2',
        parchment: '#E9DFD2',
        espresso: {
          DEFAULT: '#231712',
          deep: '#19100C',
          soft: '#3E281E',
          muted: '#6E5549',
        },
        papaya: {
          DEFAULT: '#C95D3A',
          light: '#DF8A52',
          dark: '#A54426',
          soft: '#F5DFD3',
        },
        blush: '#E9CFC4',
        sage: {
          DEFAULT: '#4F624D',
          light: '#E3E9E2',
        },
        gold: '#C89B54',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 40px -12px rgba(35, 23, 18, 0.08)',
        card: '0 20px 50px -20px rgba(35, 23, 18, 0.14)',
        glow: '0 14px 34px -10px rgba(201, 93, 58, 0.42)',
      },
      backgroundImage: {
        'radial-warm':
          'radial-gradient(circle at 20% 20%, rgba(223, 138, 82, 0.16), transparent 45%), radial-gradient(circle at 80% 0%, rgba(233, 207, 196, 0.35), transparent 42%)',
      },
    },
  },
  plugins: [],
};
