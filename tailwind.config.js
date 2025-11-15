/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{vue,js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {},
  },
  // 关闭 preflight 防止与 Layui 全局样式冲突（Tailwind v3 配置项）
  corePlugins: { preflight: false },
};
