/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "var(--color-bg)",
        "bg-alt": "var(--color-bg-alt)",
        surface: "var(--color-surface)",
        "surface-2": "var(--color-surface-2)",
        border: "var(--color-border)",
        ink: "var(--color-ink)",
        "ink-muted": "var(--color-ink-muted)",
        accent: "var(--color-accent)",
        "accent-ink": "var(--color-accent-ink)",
        success: "var(--color-success)",
        danger: "var(--color-danger)",
        "on-ink-04": "var(--on-ink-04)",
        "on-ink-08": "var(--on-ink-08)",
        "on-ink-16": "var(--on-ink-16)",
      },
      // "ds-" prefix so existing rounded-sm/md/lg/xl keep their Tailwind meaning
      borderRadius: {
        "ds-sm": "var(--radius-sm)",
        "ds-md": "var(--radius-md)",
        "ds-lg": "var(--radius-lg)",
        "ds-xl": "var(--radius-xl)",
        "ds-2xl": "var(--radius-2xl)",
        pill: "var(--radius-pill)",
      },
      transitionTimingFunction: {
        "ds-out": "var(--ease-out)",
        "ds-in": "var(--ease-in)",
        "ds-inout": "var(--ease)",
      },
      transitionDuration: {
        "ds-xs": "var(--dur-xs)",
        "ds-sm": "var(--dur-sm)",
        "ds-md": "var(--dur-md)",
        "ds-lg": "var(--dur-lg)",
        "ds-xl": "var(--dur-xl)",
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
    },
  },
  plugins: [],
  darkMode: "class",
};
