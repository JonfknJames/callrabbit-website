// Tailwind 3.4.17 build settings for callrabbit-v2.html and callrabbit-mobile-v2.html (theme moved here from the
// pages' inline config). Rebuild css/site.css after changing classes in either page:
//   npx tailwindcss@3.4.17 -c build/tailwind.config.js -i build/tailwind.input.css -o css/site.css --minify
// (with @tailwindcss/forms@0.5.10 and @tailwindcss/container-queries@0.1.1 installed beside it), run from the repo root.
module.exports = {
  "content": [
    "./callrabbit-v2.html",
    "./callrabbit-mobile-v2.html"
  ],
  "darkMode": "class",
  "theme": {
    "extend": {
      "colors": {
        "surface-tint": "#4edea3",
        "inverse-on-surface": "#303035",
        "on-tertiary": "#650911",
        "surface-variant": "#35343a",
        "error-container": "#93000a",
        "surface-container-lowest": "#0e0e13",
        "surface-container-highest": "#35343a",
        "on-secondary-fixed": "#002113",
        "surface-dim": "#131318",
        "on-secondary": "#013824",
        "on-tertiary-container": "#711419",
        "on-background": "#e4e1e8",
        "on-surface-variant": "#bbcabf",
        "tertiary-container": "#fc7c78",
        "on-primary": "#003824",
        "primary-fixed-dim": "#4edea3",
        "inverse-primary": "#006c49",
        "surface-container": "#1f1f24",
        "on-primary-fixed-variant": "#005236",
        "surface": "#131318",
        "on-secondary-container": "#91c4a8",
        "error": "#ffb4ab",
        "surface-container-low": "#1b1b20",
        "secondary": "#9ed2b5",
        "outline-variant": "#3c4a42",
        "outline": "#86948a",
        "on-tertiary-fixed-variant": "#842225",
        "surface-bright": "#39393e",
        "primary-fixed": "#6ffbbe",
        "secondary-fixed": "#baeed1",
        "on-error-container": "#ffdad6",
        "on-tertiary-fixed": "#410005",
        "on-surface": "#e4e1e8",
        "tertiary-fixed": "#ffdad7",
        "surface-container-high": "#2a292f",
        "on-primary-container": "#00422b",
        "primary-container": "#10b981",
        "secondary-fixed-dim": "#9ed2b5",
        "tertiary": "#ffb3af",
        "on-error": "#690005",
        "background": "#131318",
        "inverse-surface": "#e4e1e8",
        "on-primary-fixed": "#002113",
        "primary": "#4edea3",
        "on-secondary-fixed-variant": "#1e4f3a",
        "tertiary-fixed-dim": "#ffb3af",
        "secondary-container": "#21523c"
      },
      "fontFamily": {
        "headline": [
          "Manrope"
        ],
        "body": [
          "Manrope"
        ],
        "label": [
          "Manrope"
        ]
      },
      "borderRadius": {
        "DEFAULT": "0.25rem",
        "lg": "0.5rem",
        "xl": "0.75rem",
        "full": "9999px"
      }
    }
  },
  "plugins": [
    require('@tailwindcss/forms'),
    require('@tailwindcss/container-queries')
  ]
};
