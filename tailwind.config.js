/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        // 🎨 Couleurs principales de LaSignature
        "streamhub-purple": "#4B30AC",
        "streamhub-purple-dark": "#2E1B7A",
        "streamhub-purple-light": "#7D5CFF",
        "streamhub-gold": "#FFEC41",
        "streamhub-gold-light": "#FFE100",
        "streamhub-black": "#1A1A1A",
      },
      keyframes: {
        "pulse-light": {
          "0%, 100%": { opacity: "0.5", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.05)" },
        },
        "fade-in": {
          from: { opacity: "0", transform: "translateY(20px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "float": {
          "0%, 100%": { transform: "translateX(0)" },
          "50%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        "pulse-light": "pulse-light 4s ease-in-out infinite",
        "fade-in": "fade-in 1s ease-in-out forwards",
        "animate-delayed": "fade-in 1.5s ease-in-out forwards 0.5s",
        "animate-delayed-lg": "fade-in 1.5s ease-in-out forwards 1s",
        "float": "float 6s linear infinite",
      },
      boxShadow: {
        glow: "0 0 20px rgba(255, 236, 65, 0.4)",
      },
      backgroundImage: {
        "gradient-gold": "linear-gradient(to right, #FFEC41, #FFE100)",
        "gradient-purple": "linear-gradient(to right, #4B30AC, #7D5CFF)",
      },
    },
  },
  plugins: [],
};
