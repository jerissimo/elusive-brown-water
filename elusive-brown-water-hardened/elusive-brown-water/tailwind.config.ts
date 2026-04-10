import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      colors: {
        parchment: '#efe1c4',
        paper: '#f7ead1',
        paperDark: '#ead8b2',
        ink: '#2f1e13',
        brand: '#6b4228',
        brandDark: '#4e2d1b',
        danger: '#8b2f1f',
        success: '#3d5a32'
      },
      boxShadow: {
        poster: '0 18px 45px rgba(42, 24, 14, 0.24)'
      },
      fontFamily: {
        serif: ['Georgia', 'Times New Roman', 'serif'],
        display: ['Georgia', 'Times New Roman', 'serif']
      }
    }
  },
  plugins: []
};

export default config;
