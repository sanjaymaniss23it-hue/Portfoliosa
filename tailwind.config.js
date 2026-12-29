/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: {
          DEFAULT: '#0A0A0A',
          card: '#121212',
          elevated: '#171717',
          border: '#262626',
          borderHover: '#3A3A3A',
        },
        ink: {
          primary: '#FFFFFF',
          secondary: '#D4D4D4',
          muted: '#A3A3A3',
          subtle: '#737373',
        },
        status: {
          open: '#10B981',
        },
      },
      fontFamily: {
        sans: ['Inter', '"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      letterSpacing: {
        tightest: '-0.045em',
        editorial: '-0.03em',
      },
      boxShadow: {
        card: '0 1px 2px rgba(0, 0, 0, 0.04), 0 20px 50px -24px rgba(0, 0, 0, 0.14)',
      },
    },
  },
  plugins: [],
};
