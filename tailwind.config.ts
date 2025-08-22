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
        brown: {
          100: '#f3f2ef',
        },
      },
      backgroundImage: {
        'overlay-dark-top':
          'linear-gradient(0deg, rgba(0, 0, 0, 0) 25.16%, #000000 100%)',
        'overlay-light-down':
          'linear-gradient(180deg, rgba(243, 242, 239, 0) 25.16%, #F3F2EF 100%)',
      },
    },
  },
  plugins: [],
};
export default config;
