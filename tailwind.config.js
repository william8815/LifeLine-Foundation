/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{vue,js,ts,jsx,tsx}"],
  theme: {
    // v4：零圓角、零陰影
    borderRadius: { none: "0px" },
    boxShadow: { none: "none" },
    extend: {
      screens: { xl: "1440px" },
      colors: {
        paper: "#FAF9F6", // v4 紙色
        foundation: {
          blue: "#1e40af", // 主題藍
          orange: "#f06e00", // 守護橘
          lightblue: "#60a5fa", // 淺藍
          beige: "#ffdc8c", // 守護米黃
          gray: "#b4b4b4", // 灰
        },
      },
      fontFamily: {
        serif: ['"Noto Serif TC"', '"Noto Serif SC"', "serif"],
        sans: ['"Noto Sans TC"', '"Noto Sans SC"', "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', '"Noto Sans TC"', '"Noto Sans SC"', "monospace"],
      },
    },
  },
  plugins: [],
};
