import type { Config } from "tailwindcss";

/**
 * Design tokens mirror BUILD-SOP §3 (colors) and §4 (type scale).
 * Single accent (lavender) over pure black. No orange, no gradients.
 */
const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        bg: "#000000",
        surface: "#0A0A0A",
        cream: "#FAF5EA",
        accent: {
          DEFAULT: "#DAD1FF",
          deep: "#8854FC",
        },
        muted: "#8A8A8A",
        dim: "#575757",
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        ui: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      fontSize: {
        // Brutalist scale — deliberate jumps, no intermediate sizes (BUILD-SOP §4).
        display: [
          "clamp(72px, 12vw, 147px)",
          { lineHeight: "0.9", letterSpacing: "-0.03em", fontWeight: "700" },
        ],
        wordmark: [
          "clamp(120px, 35vw, 500px)",
          { lineHeight: "0.8", letterSpacing: "-0.02em", fontWeight: "700" },
        ],
        h1: ["clamp(40px, 7vw, 66px)", { lineHeight: "0.9", letterSpacing: "-0.04em" }],
        h2: ["clamp(24px, 4vw, 31px)", { lineHeight: "1.0", letterSpacing: "-0.01em" }],
        card: ["28px", { lineHeight: "1.05", letterSpacing: "-0.01em" }],
        body: ["clamp(16px, 1.4vw, 18px)", { lineHeight: "1.4" }],
        label: ["13px", { lineHeight: "1.2", letterSpacing: "0.02em" }],
      },
      maxWidth: {
        container: "1200px",
      },
      spacing: {
        nav: "80px",
        "nav-px": "40px",
      },
      borderRadius: {
        pill: "38px",
        "pill-sm": "22px",
        tag: "20px",
        card: "8px",
      },
      keyframes: {
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        "fade-in": {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
      },
      animation: {
        marquee: "marquee var(--marquee-duration, 40s) linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
