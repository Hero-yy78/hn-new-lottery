/// <reference types="vite/client" />
declare module '*.vue' {
  import type { DefineComponent } from 'vue';
  const component: DefineComponent<{}, {}, any>;
  export default component;
}

// 扩展 Window 接口以支持 layui
declare global {
  interface Window {
    layui?: any;
  }
}

