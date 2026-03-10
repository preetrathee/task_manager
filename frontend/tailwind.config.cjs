module.exports = {
  content: ["./index.html", "./src/**/*.{ts,tsx}", "./src/**/*.css"],
  theme: {
    extend: {
      colors: {
        ink: {
          50: "#f7f6f5",
          100: "#e8e4e0",
          200: "#d1c7be",
          300: "#b3a294",
          400: "#907b69",
          500: "#765f4d",
          600: "#5f4a3a",
          700: "#4b3a2d",
          800: "#3a2c22",
          900: "#2b2119"
        },
        aurora: {
          100: "#e2f2ef",
          300: "#9fe2d8",
          500: "#34b3a0",
          700: "#0f7569"
        },
        sunset: {
          100: "#fbe8d5",
          300: "#f6b48d",
          500: "#f08751",
          700: "#b94e27"
        }
      },
      fontFamily: {
        sans: ["Space Grotesk", "ui-sans-serif", "system-ui"],
        display: ["Fraunces", "ui-serif", "Georgia"],
      },
      boxShadow: {
        card: "0 20px 50px -30px rgba(15, 24, 40, 0.45)",
      },
      keyframes: {
        floatIn: {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        floatIn: "floatIn 0.6s ease-out both",
        shimmer: "shimmer 1.6s linear infinite",
      },
    },
  },
  plugins: [],
};
