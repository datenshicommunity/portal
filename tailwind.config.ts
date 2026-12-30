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
        exo: ['"Exo 2 Variable"', "sans-serif"],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic": "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
      // The night sky of the site. The purples are those of osu.datenshi.pw.
      colors: {
        primary: {
          50: "#EEEAF6",
          100: "#DCCBF7",
          200: "#BC8CFF",
          300: "#A95EFF",
          400: "#7A2BD6",
          500: "#9140F0",
        },
        secondary: {
          300: "#A95EFF",
          400: "#A050FF",
        },
        neutral: {
          light: "#F4F4F4",
          mid: "#9A93AB",
          dark: "#3A3552",
        },
        background: "#0B0718",
        card: "#1A1038",
        muted: "#2A1C52",
        // The halo. Only for the halo itself, the rails and rungs, and first places.
        halo: "#FFCF5A",
        success: "#20C45F",
        danger: "#E5606B",
      },
      fontSize: {
        //heading
        h0: "60px",
        h1: "49px",
        h2: "39px",
        h3: "31px",
        h4: "25px",
        //body
        b1: "20px",
        b2: "16px",
        b3: "13px",
        b4: "10px",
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
