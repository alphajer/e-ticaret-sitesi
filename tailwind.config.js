/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts}", "./styles/**/*.css"],
  theme: {
    extend: {
      fontFamily: {
        head: ["Bebas Neue", "Oswald", "system-ui", "sans-serif"],
        body: ["Inter", "Manrope", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      colors: {
        bg: {
          950: "#070d18",
          900: "#0f1827",
        },
        surface: {
          900: "#162238",
          850: "#1b2b44",
        },
        stroke: {
          DEFAULT: "rgba(132,151,183,0.3)",
          soft: "rgba(162,182,214,0.44)",
        },
        accent: {
          gold: "#e0bb66",
          bronze: "#f0c879",
        },
        danger: {
          DEFAULT: "#a7414a",
          soft: "#e06b74",
        },
        text: {
          primary: "#f5f3ed",
          muted: "#bcc7d8",
        },
      },
      boxShadow: {
        card: "0 18px 44px rgba(0, 0, 0, 0.5)",
        glow: "0 0 0 1px rgba(240,200,121,0.48), 0 0 24px rgba(240,200,121,0.28)",
      },
      backgroundImage: {
        "hero-gradient":
          "radial-gradient(circle at 18% 15%, rgba(240,200,121,0.2), transparent 48%), linear-gradient(140deg, #070d18 8%, #0f1827 56%, #162238 100%)",
        "tile-one": "linear-gradient(135deg, #1a2840 0%, #132036 62%, #070d18 100%)",
        "tile-two": "linear-gradient(145deg, #22314d 0%, #15233b 62%, #070d18 100%)",
        "tile-three": "linear-gradient(145deg, #1d2d47 0%, #132138 52%, #070d18 100%)",
        "tile-four": "linear-gradient(135deg, #233450 0%, #162741 58%, #070d18 100%)",
      },
      blur: {
        nav: "4px",
      },
      borderColor: {
        DEFAULT: "rgba(255,255,255,0.08)",
      },
    },
  },
  plugins: [],
};
