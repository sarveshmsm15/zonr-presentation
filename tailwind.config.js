/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#F3F3E9',
        'cream-soft': '#FAF9F3',
        sand: '#E6E4D5',
        forest: '#0A291B',
        'forest-deep': '#061A11',
        ink: '#0E1A14',
        emerald: {
          zonr: '#00C978',
          glow: '#24E596',
          muted: '#155E3F',
        },
        sage: {
          light: '#DCECE3',
          soft: '#EAF3EE',
        },
      },
      fontFamily: {
        display: ['"Bayon"', '"Bricolage Grotesque"', 'sans-serif'],
        editorial: ['"Bricolage Grotesque"', 'sans-serif'],
        sans: ['"Manrope"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      letterSpacing: {
        editorial: '-0.035em',
        tightest: '-0.05em',
      },
    },
  },
  plugins: [],
}
