import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx,md}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx,md}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx,md}",
    "./posts/**/*.{mdx,md}",
  ],
  theme: {
    extend: {
      // screens: {
      //   "8xl": "1440px",
      // },
      fontFamily: {
        exo: ["Exo Variable", "sans-serif"],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic": "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
      colors: {
        primary: {
          50: "#FEF0FF",
          100: "#F7C7F9",
          200: "#E992F4",
          300: "#C759DE",
          400: "#9C2FBE",
          500: "#5F0387",
        },
        secondary: {
          50: "#FDF5FF",
          100: "#F9D6FB",
          200: "#EEAEF8",
          300: "#D682EA",
          400: "#B65ED5",
          500: "#8D30B9",
        },
        tertiary: {
          50: "#F3F0FF",
          100: "#DCD3FA",
          200: "#B9A8F5",
          300: "#8C78E2",
          400: "#6651C5",
          500: "#37239F",
        },
        neutral: {
          light: "#F4F4F4",
          mid: "#8C8282",
          dark: "#423838",
        },
        background: "#18191A",
        success: "#4F9731",
        info: "#336FDA",
        warning: "#F6C944",
        danger: "#CA414C",
        card: "#232526",
      },
      fontSize: {
        //heading
        h0: "60px",
        h1: "49px",
        h2: "39px",
        h3: "31px",
        h4: "25px",
        //body
        b1: "28px",
        b2: "24px",
        b3: "20px",
        b4: "16px",
        b5: "13px",
        b6: "10px",
      },
      typography: {
        DEFAULT: {
          css: {
            h1: {
              fontSize: 60,
              marginBlock: 24,
            },
            h2: {
              fontSize: 49,
              marginBlock: 24,
            },
            h3: {
              fontSize: 39,
              marginBlock: 18,
            },
            h4: {
              fontSize: 31,
              marginBlock: 18,
            },
            p: {
              fontSize: 20,
            },
          },
        },
      },
      animation: {
        bouncyy: "bouncyy 1s cubic-bezier(0.175, 0.885, 0.32, 1.275) infinite",
        fadeIn: 'fadeIn 0.3s forwards',
        fadeOut: 'fadeOut 0.3s forwards',
        slideUp: 'slideUp 0.3s forwards',
      },
      keyframes: {
        bouncyy: {
          "0%, 100%": { transform: "scaleY(1) scaleX(1)" },
          "50%": { transform: "scaleY(0.85) scale(0.9)" },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeOut: {
          '0%': { opacity: '1' },
          '100%': { opacity: '0' },
        },
        slideUp: {
          '0%': { transform: 'translateY(100%)' },
          '100%': { transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};
export default config;
