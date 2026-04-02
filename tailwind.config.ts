import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      // ── Design tokens (mirror :root in globals.css) ──────────────────
      colors: {
        // Backgrounds
        bg:          "var(--color-bg)",
        surface:     "var(--color-surface)",
        "surface-2": "var(--color-surface-2)",

        // Accents
        accent:        "var(--color-accent)",
        "accent-2":    "var(--color-accent-2)",
        "accent-orange":"var(--color-accent-orange)",

        // Text
        "text-primary":   "var(--color-text-primary)",
        "text-secondary": "var(--color-text-secondary)",
        "text-muted":     "var(--color-text-muted)",
        "text-white":     "var(--color-text-white)",

        // Borders
        border:       "var(--color-border)",
        "border-hover":"var(--color-border-hover)",

        // Status
        success: "var(--color-success)",
        warning: "var(--color-warning)",

        // Shadcn compat
        background: "var(--color-bg)",
        foreground: "var(--color-text-primary)",
        primary: {
          DEFAULT: "var(--color-accent)",
          foreground: "#ffffff",
        },
        muted: {
          DEFAULT: "var(--color-surface)",
          foreground: "var(--color-text-secondary)",
        },
        card: {
          DEFAULT: "var(--color-surface)",
          foreground: "var(--color-text-primary)",
        },
      },

      fontFamily: {
        sans:    ["var(--font-body)", "Inter", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "Inter", "system-ui", "sans-serif"],
        mono:    ["var(--font-mono)", "JetBrains Mono", "monospace"],
      },

      borderRadius: {
        sm:   "var(--radius-sm)",
        md:   "var(--radius-md)",
        lg:   "var(--radius-lg)",
        xl:   "var(--radius-xl)",
        full: "9999px",
      },

      // ── Animation utilities ───────────────────────────────────────────
      keyframes: {
        "spin-border": {
          to: { "--border-angle": "360deg" },
        },
        pulse: {
          "0%, 100%": { opacity: "1" },
          "50%":      { opacity: "0.4" },
        },
        "bar-fill": {
          from: { width: "0" },
          to:   { width: "87%" },
        },
        "fade-up": {
          from: { opacity: "0", transform: "translateY(24px)" },
          to:   { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          from: { opacity: "0" },
          to:   { opacity: "1" },
        },
      },
      animation: {
        "spin-border": "spin-border 2.8s linear infinite",
        "pulse":       "pulse 2s ease-in-out infinite",
        "bar-fill":    "bar-fill 2s cubic-bezier(0.22,1,0.36,1) both",
        "fade-up":     "fade-up 0.6s ease both",
        "fade-in":     "fade-in 0.4s ease both",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
