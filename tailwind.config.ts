import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'babidi': {
          'rose': '#dcaeb0',
          'dark': '#1a1a1a',
        },
      },
      fontFamily: {
        'avenir': ['Avenir', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
