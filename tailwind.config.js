/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./*.html"],
  theme: {
    extend: {
      fontFamily: {
        heading: ["Poppins", "sans-serif"],
        body: ["Source Sans 3", "sans-serif"],
      },
      colors: {
        moss: "#1f4d3b",
        fern: "#2f7a5f",
        mint: "#d9f3e7",
        bark: "#5a4635",
      },
      boxShadow: {
        soft: "0 20px 45px -24px rgba(13, 31, 24, 0.35)",
        card: "0 16px 40px -24px rgba(24, 50, 39, 0.35)",
        form: "0 18px 45px -28px rgba(20, 42, 33, 0.45)",
      },
      keyframes: {
        rise: {
          "0%": { opacity: "0", transform: "translateY(22px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        rise: "rise 0.7s ease-out forwards",
      },
    },
  },
  plugins: [],
}

