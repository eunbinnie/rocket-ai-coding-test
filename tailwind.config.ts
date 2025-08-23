import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      screens: {
        xs: '375px',
      },
      fontFamily: {
        batang: ['GyeonggiBatang', 'serif'],
      },
      colors: {
        black: '#000000',
        white: '#ffffff',
        gray: {
          100: '#F5F3EC',
          200: '#F9F9F9',
          400: '#9B9B9B',
          500: '#8A8A8A',
          600: '#424242',
          800: '#2F2F2F',
        },
        red: {
          500: '#C23030',
        },
        teal: {
          500: '#18868C',
        },
        blue: {
          500: '#1B2F49',
          600: '#2B557E',
        },
        gold: {
          500: '#BFAF6A',
        },
        brown: {
          100: '#F3F2EF',
          200: '#F5F3EC',
        },
      },
      backgroundImage: {
        'overlay-dark-top':
          'linear-gradient(0deg, rgba(0, 0, 0, 0) 25.16%, #000000 100%)',
        'overlay-light-down':
          'linear-gradient(180deg, rgba(243, 242, 239, 0) 25.16%, #F3F2EF 100%)',
      },
      boxShadow: {
        'table-shadow': '0px 4px 4px 0px rgba(0, 0, 0, 0.25)',
      },
    },
  },
  plugins: [],
};
export default config;
