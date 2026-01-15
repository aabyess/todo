import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        /** Brand */
        primary: {
          DEFAULT: "#7C3AED", // violet/600
          soft: "#EDE9FE",    // violet/100
        },

        /** Neutral */
        neutral: {
          900: "#0F172A", // slate/900
          800: "#1E293B", // slate/800
          500: "#64748B", // slate/500
          400: "#94A3B8", // slate/400
          300: "#CBD5E1", // slate/300
          200: "#E2E8F0", // slate/200
          100: "#F1F5F9", // slate/100
        },

        /** Status */
        success: "#BEF264", // lime/300
        danger: "#F43F5E",  // rose/500
        warning: "#92400E", // amber/800
      },
    },
  },
  plugins: [],
};

export default config;
