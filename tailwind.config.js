/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Refined Pure White & Rose-Pink Luxury Wellness Palette
        ivory: '#FFFFFF',
        linen: '#FDF3F6',
        parchment: '#F7DFE8',
        espresso: {
          DEFAULT: '#2D1620',
          deep: '#1F0D15',
          soft: '#432130',
          muted: '#6E4C5C',
        },
        papaya: {
          DEFAULT: '#C93870',
          light: '#E05D90',
          dark: '#A02255',
          soft: '#FDE7EF',
        },
        blush: '#F4CDD9',
        sage: {
          DEFAULT: '#187854',
          light: '#E8F5EF',
        },
        gold: '#D59C64',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 40px -12px rgba(201, 56, 112, 0.12)',
        card: '0 20px 50px -20px rgba(45, 22, 32, 0.15)',
        glow: '0 14px 34px -10px rgba(201, 56, 112, 0.42)',
      },
      backgroundImage: {
        'radial-warm':
          'radial-gradient(circle at 18% 18%, rgba(224, 93, 144, 0.12), transparent 45%), radial-gradient(circle at 82% 5%, rgba(244, 205, 217, 0.45), transparent 42%)',
      },
    },
  },
  plugins: [],
};
