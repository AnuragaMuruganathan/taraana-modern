import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./sections/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: {
          DEFAULT: "#F4F2ED",
          50: "#FAF9F6",
          100: "#F4F2ED",
          200: "#EAE7DF",
          300: "#DBD7CC",
        },
        char: {
          DEFAULT: "#141312",
          900: "#0B0B0A",
          800: "#141312",
          700: "#242220",
          600: "#3A3733",
          500: "#5C5852",
          400: "#8B857C",
        },
        rust: {
          DEFAULT: "#BE4E27",
          50: "#FBEDE7",
          200: "#EBAE93",
          400: "#D2683D",
          500: "#BE4E27",
          600: "#9A3D1D",
        },
        saffron: {
          DEFAULT: "#E0913A",
          200: "#F3D5A9",
          400: "#E0913A",
          500: "#C67622",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Impact", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      fontSize: {
        /**
         * Fluid display sizes — no breakpoint jumps in the oversized type.
         *
         * Syne ExtraBold in uppercase is unusually wide (~1.1–1.3em per
         * character), and each line is clipped by an `overflow-hidden` wrapper
         * for the reveal, so anything too large for its column is silently cut
         * off rather than wrapped. These ceilings are measured against the
         * widest word each size has to carry, in the narrowest column it is
         * used in, at both 1440px and 1920px (where the shell stops growing
         * but `vw` does not).
         */
        /**
         * Hero, in a 9-column well that overlaps the image from column 8.
         * Sized so the charcoal lines stop short of the photograph and only
         * the rust accent line grazes it — the overlap stays a deliberate
         * device rather than a legibility problem.
         */
        mega: ["clamp(2rem, 5.8vw, 5.7rem)", { lineHeight: "0.88", letterSpacing: "-0.03em" }],
        // Section headings, in an 8-column well. Widest word: "conversation".
        giant: ["clamp(1.75rem, 5vw, 4.8rem)", { lineHeight: "0.94", letterSpacing: "-0.025em" }],
        // Feature panels, in a 6-column well. Widest word: "footwork".
        huge: ["clamp(2rem, 4vw, 4rem)", { lineHeight: "1.0", letterSpacing: "-0.02em" }],
        big: ["clamp(1.5rem, 3vw, 2.4rem)", { lineHeight: "1.1", letterSpacing: "-0.015em" }],
      },
      letterSpacing: {
        label: "0.24em",
      },
      maxWidth: {
        shell: "96rem",
      },
      keyframes: {
        ticker: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        nudge: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(7px)" },
        },
      },
      animation: {
        ticker: "ticker 30s linear infinite",
        nudge: "nudge 2.2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
