/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: ["./index.html"],
  theme: {
    extend: {
      colors: {
        "error-container": "#ffdad6",
        "surface-container-highest": "#e0e0fc",
        "on-primary": "#ffffff",
        "error": "#ba1a1a",
        "on-secondary": "#ffffff",
        "on-tertiary-fixed-variant": "#772f35",
        "inverse-primary": "#ffb5a1",
        "on-tertiary-fixed": "#3e040d",
        "secondary-fixed": "#e0e5cc",
        "surface-tint": "#9e4127",
        "on-primary-container": "#fffbff",
        "primary-fixed-dim": "#ffb5a1",
        "on-background": "#181a2e",
        "on-tertiary": "#ffffff",
        "surface-container-low": "#f4f2ff",
        "inverse-surface": "#2d2f44",
        "surface-container-high": "#e6e6ff",
        "secondary-fixed-dim": "#c4c9b1",
        "tertiary-fixed": "#ffdada",
        "background": "#fbf8ff",
        "on-surface": "#181a2e",
        "outline": "#89726c",
        "primary-container": "#bb563b",
        "outline-variant": "#ddc0b9",
        "secondary": "#5c614d",
        "on-secondary-container": "#626753",
        "surface-bright": "#fbf8ff",
        "surface-container-lowest": "#ffffff",
        "on-tertiary-container": "#fffbff",
        "surface": "#fbf8ff",
        "tertiary-fixed-dim": "#ffb3b5",
        "surface-variant": "#e0e0fc",
        "inverse-on-surface": "#f1efff",
        "surface-container": "#edecff",
        "on-primary-fixed": "#3b0800",
        "on-secondary-fixed-variant": "#444937",
        "tertiary": "#914449",
        "tertiary-container": "#af5c61",
        "surface-dim": "#d7d8f4",
        "on-error": "#ffffff",
        "primary-fixed": "#ffdbd1",
        "primary": "#9b3f25",
        "on-secondary-fixed": "#191d0e",
        "on-primary-fixed-variant": "#7f2a12",
        "on-surface-variant": "#56423d",
        "on-error-container": "#93000a",
        "secondary-container": "#e0e5cc"
      },
      borderRadius: {
        "DEFAULT": "0.25rem",
        "lg": "0.5rem",
        "xl": "0.75rem",
        "full": "9999px"
      },
      spacing: {
        "margin-mobile": "16px",
        "gutter": "24px",
        "margin-desktop": "48px",
        "container-max": "1280px",
        "unit": "8px"
      },
      fontFamily: {
        "label-caps": ["'Be Vietnam Pro'", "sans-serif"],
        "body-lg": ["'Be Vietnam Pro'", "sans-serif"],
        "display-lg": ["'Literata'", "serif"],
        "body-md": ["'Be Vietnam Pro'", "sans-serif"],
        "display-lg-mobile": ["'Literata'", "serif"],
        "headline-md": ["'Literata'", "serif"],
        "headline-sm": ["'Literata'", "serif"]
      },
      fontSize: {
        "label-caps": ["12px", { lineHeight: "1", letterSpacing: "0.08em", fontWeight: "700" }],
        "body-lg": ["18px", { lineHeight: "1.6", fontWeight: "400" }],
        "display-lg": ["48px", { lineHeight: "1.1", letterSpacing: "-0.02em", fontWeight: "700" }],
        "body-md": ["16px", { lineHeight: "1.5", fontWeight: "400" }],
        "display-lg-mobile": ["36px", { lineHeight: "1.2", fontWeight: "700" }],
        "headline-md": ["32px", { lineHeight: "1.3", fontWeight: "600" }],
        "headline-sm": ["24px", { lineHeight: "1.4", fontWeight: "600" }]
      }
    }
  },
  plugins: [require("@tailwindcss/forms"), require("@tailwindcss/container-queries")]
};
