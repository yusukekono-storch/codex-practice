import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        'earth-green': {
          50: '#f0f7f4',
          100: '#d9ede3',
          200: '#b6dbc9',
          300: '#88c3a8',
          400: '#5aa684',
          500: '#3a8a68',
          600: '#2a6f53',
          700: '#225943',
          800: '#1d4736',
          900: '#193b2d',
        },
        'earth-beige': {
          50: '#f9f7f4',
          100: '#f0ebe3',
          200: '#e1d7c7',
          300: '#cebda4',
          400: '#b9a180',
          500: '#a88a65',
          600: '#8f7255',
          700: '#745d47',
          800: '#614e3d',
          900: '#524334',
        },
        'earth-brown': {
          50: '#f7f5f3',
          100: '#ebe6e0',
          200: '#d8cdc1',
          300: '#bfad9b',
          400: '#a68c76',
          500: '#8f725c',
          600: '#755d4b',
          700: '#5f4c3d',
          800: '#504035',
          900: '#45372e',
        },
      },
      fontFamily: {
        sans: ['Inter', 'Noto Sans JP', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
