/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Genuine Trusted Botanical-Clinical Wellness Palette (Clean White, Emerald Forest & Subtle Gold)
        ivory: '#F8FAF9',
        linen: '#F0F4F2',
        parchment: '#E2EBE6',
        espresso: {
          DEFAULT: '#12241E',
          deep: '#0B1814',
          soft: '#1D382F',
          muted: '#536860',
        },
        papaya: {
          DEFAULT: '#0E6B52',
          light: '#1B8B6C',
          dark: '#094E3B',
          soft: '#E3F3EE',
        },
        blush: '#D6EBE4',
        sage: {
          DEFAULT: '#0E6B52',
          light: '#E4F4EE',
        },
        gold: '#C4923A',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 40px -12px rgba(18, 36, 30, 0.08)',
        card: '0 20px 50px -20px rgba(18, 36, 30, 0.14)',
        glow: '0 14px 34px -10px rgba(14, 107, 82, 0.38)',
      },
      backgroundImage: {
        'radial-warm':
          'radial-gradient(circle at 18% 18%, rgba(27, 139, 108, 0.10), transparent 45%), radial-gradient(circle at 82% 5%, rgba(214, 235, 228, 0.45), transparent 42%)',
      },
    },
  },
  plugins: [],
};
