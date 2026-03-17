/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: { center: true, padding: "1rem" },
    extend: {
      colors: {
        primary: "#6366f1",   // Indigo
        secondary: "#8b5cf6", // Purple
        accent: "#22c55e",    // Green
        lightBg: "#f1f5f9",   // soft light gray
        darkBg: "#0f172a",    // dark navy
        cardLight: "#ffffff",
        cardDark: "rgba(255,255,255,0.05)",
      },
      backgroundImage: {
        "gradient-main": "linear-gradient(135deg, #6366f1, #8b5cf6)",
        "gradient-dark": "linear-gradient(135deg, #0f172a, #020617)",
        "gradient-light": "linear-gradient(135deg, #f1f5f9, #e2e8f0)",
      },
      boxShadow: {
        soft: "0 10px 30px rgba(0,0,0,0.2)",
        glow: "0 0 25px rgba(99,102,241,0.4)",
        glow2: "0 0 40px rgba(139,92,246,0.4)"
      },
      borderRadius: { xl2: "1.25rem" },
      fontFamily: { sans: ["Inter", "sans-serif"] },
      animation: {
        fadeIn: "fadeIn 0.6s ease-out forwards",
        slideUp: "slideUp 0.6s ease-out forwards",
      },
      keyframes: {
        fadeIn: { "0%": { opacity: 0 }, "100%": { opacity: 1 } },
        slideUp: { "0%": { opacity: 0, transform: "translateY(40px)" }, "100%": { opacity: 1, transform: "translateY(0)" } },
      },
    },
  },
  plugins: [],
};