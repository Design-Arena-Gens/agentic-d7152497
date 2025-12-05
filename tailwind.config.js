/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        body: ["'Inter'", "sans-serif"]
      },
      colors: {
        ink: {
          900: "#05010F",
          700: "#13052B",
          500: "#28105C",
          300: "#4F2E93"
        }
      },
      backgroundImage: {
        "glass-gradient":
          "radial-gradient(circle at 20% 20%, rgba(255,255,255,0.2) 0, rgba(255,255,255,0) 60%), radial-gradient(circle at 80% 0%, rgba(255,0,255,0.2) 0, rgba(255,0,255,0) 55%)"
      }
    }
  },
  plugins: []
};
