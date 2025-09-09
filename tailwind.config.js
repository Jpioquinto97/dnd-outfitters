export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        rarity: {
          common: "#a1a1aa",
          rare: "#2563eb",
          legendary: "#d97706",
          uncommon: "#22c55e"
        }
      },
      animation: {
        'spin-slow': 'spin 8s linear infinite',
      }
    }
  },
  plugins: []
}