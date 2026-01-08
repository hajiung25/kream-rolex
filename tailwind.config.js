export default {
  content: [
    "./src/**/*.{ts,tsx,js,jsx}",
    "./src/**/*.css", // ✅ 이거 꼭 있어야 함!
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ["Playfair Display", "serif"],
        sans: ["Inter", "sans-serif"],
      },
    },
  },
  safelist: [
    "text-3xl",
    "text-xl",
    "text-lg",
    "text-base",
    "text-sm",
    "font-extrabold",
    "font-bold",
    "font-semibold",
    "font-normal",
  ],
  plugins: [],
};
