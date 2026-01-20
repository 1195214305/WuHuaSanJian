/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // 中国传统色彩
        'cinnabar': '#ff4e50',      // 朱砂红
        'ink': '#1a1a1a',           // 墨黑
        'xuan': '#f5f5dc',          // 宣纸白
        'celadon': '#95b8a7',       // 青瓷绿
        'imperial': '#ffd700',      // 帝王金
        'jade': '#00a86b',          // 翡翠绿
        'azure': '#007ba7',         // 青花蓝
        'vermillion': '#e34234',    // 朱红
      },
      fontFamily: {
        'serif-cn': ['STSong', 'SimSun', 'serif'],
        'kai': ['STKaiti', 'KaiTi', 'serif'],
      },
    },
  },
  plugins: [],
}
