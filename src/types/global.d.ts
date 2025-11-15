import { RouteRecordRaw } from "vue-router";

// 声明全局 window.layui，避免 TypeScript 报错
declare global {
  interface Window {
    layui: {
      // layui 的主要模块
      layer?: any;
      laydate?: any;
      form?: any;
      element?: any;
      table?: any;
      jquery?: any;
      $?: any;
      // 可以根据需要添加更多 layui 模块
      [key: string]: any;
    };
  }

  type RouteItem = Omit<RouteRecordRaw, "children"> & {
    title?: string;
    module?: string;
    action?: string;
    type?: string;
    children?: RouteItem[];
    visible?: () => boolean;
    isGame?: boolean;
  };

  type Res<T> = { code: number; data: T; msg: string };

  type Page<T> = {
    list: T[];
    total: number;
    page: number;
    pageSize: number;
  };
}

// 扩展全局 Window 接口
