import useUserStore, { UserState } from "@/stores/userStore";
import axios from "axios";
// import {  showLoading, showToastFail } from '@/utils';
import { isMobile } from "@/utils/deviceDetection";
import { toast } from "@/utils/toast";
import.meta.env.MODE; // 当前模式，如 "development" 或 "production"
import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";
import router from "@/router";
import { showAlert } from "@/composables/useAlert";

// 啟用 dayjs 時區支援，並預設為北京時區
// dayjs.extend(utc);
// dayjs.extend(timezone);
// const BEIJING_TZ = "Asia/Shanghai";

const axiosInstance = axios.create({
  // baseURL: import.meta.env.DEV ? '/dev' : '/api',
  baseURL: "/api",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
  validateStatus: () => true,
});

const getToken = () => {
  const storeStr = localStorage.getItem("user-store");
  if (storeStr) {
    const userStore = JSON.parse(storeStr) as UserState;
    if (userStore && userStore._token) {
      return userStore._token;
    }
  }
  return "";
};

axiosInstance.interceptors.request.use(
  (config) => {
    const token = getToken();
    if (token) config.headers["Authorization"] = token;

    config.headers["X-Timestamp"] = Date.now();

    // 將查詢參數與 body 中的 startTime/endTime 轉為北京時間
    const timeKeys = new Set(["starttime", "endtime"]);

    // const convertValueToBeijing = (key: string, value: any) => {
    //   if (value == null || value === "") return value;
    //   const k = key.toLowerCase();
    //   if (!timeKeys.has(k)) return value;

    //   // 將各種可接受的型別轉為 dayjs
    //   let d = dayjs(value);
    //   if (!d.isValid()) return value;

    //   // 若只傳日期（YYYY-MM-DD），為 startTime 補 00:00:00，endTime 補 23:59:59
    //   const isOnlyDate =
    //     typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value);
    //   if (isOnlyDate) {
    //     if (k === "starttime") d = d.startOf("day");
    //     if (k === "endtime") d = d.endOf("day");
    //   }

    //   // 轉換為北京時區字串
    //   return d.tz(BEIJING_TZ).format("YYYY-MM-DD HH:mm:ss");
    // };

    // const transformObjectTime = (obj: any) => {
    //   if (!obj || typeof obj !== "object") return obj;
    //   const next: any = Array.isArray(obj) ? [...obj] : { ...obj };
    //   for (const key of Object.keys(next)) {
    //     next[key] = convertValueToBeijing(key, next[key]);
    //   }
    //   return next;
    // };

    // if (config.params) {
    //   config.params = transformObjectTime(config.params);
    // }
    // if (config.data && typeof config.data === "object") {
    //   config.data = transformObjectTime(config.data);
    // }
    return config;
  },
  (error) => Promise.reject(error)
);

axiosInstance.interceptors.response.use(
  (response) => {
    if (response.status === 401) {
      const { logout } = useUserStore();
      logout();
      localStorage.removeItem("token");
      // 跳转到登录页面
      location.replace("/");
      return Promise.reject(new Error("Unauthorized"));
    }
    if (response.data.code !== 0) {
      const showMsg = response.data.msg || "请求失败";
      const url = response.config?.url || "";
      // 靜默清單：不彈錯誤提示，但仍將錯誤回傳給呼叫端處理
      showAlert(showMsg, { type: 'error' });
      return Promise.reject(new Error(showMsg));
    }

    return response.data;
  },
  (error) => {
    return Promise.reject(error);
  }
);

const withLoading = async <T>(
  fn: () => Promise<T>,
  show: boolean
): Promise<T> => {
  if (show) {
    if (isMobile.value) {
      // showLoading();
    }
  }
  try {
    const result = await fn();
    return result;
  } finally {
    if (show) {
      if (isMobile.value) {
        // setTimeout(() => closeLoading(), 1000);
      }
    }
  }
};

export const post = async (
  url: string,
  data: any,
  loading = false
): Promise<any> => {
  if (!data) throw new Error("data is required");
  return await withLoading(() => axiosInstance.post(url, data), loading);
};

export const get = async (
  url: string,
  data?: any,
  loading = false
): Promise<any> => {
  return await withLoading(
    () => axiosInstance.get(url, { params: data }),
    loading
  );
};

// multipart/form-data post (e.g., file upload)
export const postForm = async (
  url: string,
  data: FormData,
  loading = false
): Promise<any> => {
  if (!data) throw new Error("data is required");
  return await withLoading(
    () =>
      axiosInstance.post(
        url,
        { file: data.get("file") },
        { headers: { "Content-Type": "multipart/form-data" } }
      ),
    loading
  );
};
