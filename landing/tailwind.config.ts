import type { Config } from 'tailwindcss';

export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#74D834',
        dark: '#0A0D0B',
        gray: '#9AA89E',
      },
    },
  },
  plugins: [],
} satisfies Config;
