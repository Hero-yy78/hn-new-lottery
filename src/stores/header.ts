import { defineStore } from 'pinia';
import http from '@/api/http';

function toArray(x: any): string[] | undefined {
  if (x == null) return undefined;
  if (Array.isArray(x)) return x.map((v) => String(v));
  if (typeof x === 'string') return x.split(/[\n,;]|\s{2,}/).map((s) => s.trim()).filter(Boolean);
  return undefined;
}

function pick<T = any>(obj: any, keys: string[]): T | undefined {
  for (const k of keys) {
    if (obj && obj[k] != null) return obj[k];
  }
  return undefined;
}

export interface HeaderState {
  // notice
  notices: string[];
  // user
  userTypeText: string; // 对应 #cr-user-type
  userAccount: string;  // 对应 #cr-user-ac
  czType: string;       // 对应 #cz-type
  // countdown
  countdownLabel: string; // 对应 #ltn
  targetTs: number;       // 毫秒时间戳
  nowTs: number;          // 当前毫秒时间戳，用于计算剩余
  // runtime
  loading: boolean;
  timerId: number | null;
}

export const useHeaderStore = defineStore('header', {
  state: (): HeaderState => ({
    notices: [],
    userTypeText: '.',
    userAccount: '--',
    czType: '--',
    countdownLabel: '--',
    targetTs: 0,
    nowTs: Date.now(),
    loading: false,
    timerId: null,
  }),
  getters: {
    countdownLeftSec: (s) => Math.max(0, Math.floor((s.targetTs - s.nowTs) / 1000)),
    countdownText(): string {
      const left = (this as any).countdownLeftSec as number;
      const h = Math.floor(left / 3600);
      const m = Math.floor((left % 3600) / 60);
      const sec = left % 60;
      const pad = (n: number) => (n < 10 ? '0' + n : '' + n);
      return h > 0 ? `${pad(h)}:${pad(m)}:${pad(sec)}` : `${pad(m)}:${pad(sec)}`;
    },
    marqueeText(s): string {
      if (!s.notices.length) return '';
      return s.notices.join('  |  ');
    },
  },
  actions: {
    async loadNotices() {
      const api = import.meta.env.VITE_NOTICE_API || '/ht/index/notices';
      try {
        const res = await http.get(api);
        const data = res.data?.data ?? res.data ?? {};
        const list = toArray(pick(data, ['list', 'items', 'notices', 'rows']))
          || toArray(data)
          || [];
        this.notices = list;
      } catch {
        this.notices = [];
      }
    },
    async loadUser() {
      const api = import.meta.env.VITE_USER_INFO_API || '/ht/user/info';
      try {
        const res = await http.get(api);
        const data = res.data?.data ?? res.data ?? {};
        const type = pick<string>(data, ['userTypeText', 'typeText', 'userType', 'type', 'roleName']) || '总代';
        const ac = pick<string>(data, ['account', 'ac', 'username', 'user', 'name', 'loginName']) || 'ceshi024';
        const cz = pick<string>(data, ['czType', 'lotteryType', 'category', 'bizType']) || '加拿大三星彩';
        this.userTypeText = String(type);
        this.userAccount = String(ac);
        this.czType = String(cz);
      } catch {
        this.userTypeText = '总代';
        this.userAccount = 'ceshi024';
        this.czType = '加拿大三星彩';
      }
    },
    async loadCountdown() {
      const api = import.meta.env.VITE_COUNTDOWN_API || '/ht/index/next';
      try {
        const res = await http.get(api);
        const data = res.data?.data ?? res.data ?? {};
        const label = pick<string>(data, ['label', 'name', 'title', 'ltn']) || '--';
        // 允许多种返回格式：targetTs 毫秒、secondsLeft 秒、endTime/expireTime ISO 等
        const ts = pick<number>(data, ['targetTs', 'ts', 'timestamp'] as any);
        const secondsLeft = pick<number>(data, ['secondsLeft', 'leftSec', 'remain', 'remainSec'] as any);
        const iso = pick<string>(data, ['endTime', 'expireTime', 'deadline']) as any;
        let target = 0;
        if (typeof ts === 'number' && ts > 0) target = ts > 1e12 ? ts : ts * 1000; // 兼容秒/毫秒
        else if (typeof secondsLeft === 'number' && secondsLeft > 0) target = Date.now() + secondsLeft * 1000;
        else if (typeof iso === 'string') {
          const d = Date.parse(iso);
          if (!Number.isNaN(d)) target = d;
        }
        if (target <= 0) target = Date.now();
        this.countdownLabel = String(label);
        this.targetTs = target;
        this.nowTs = Date.now();
      } catch {
        this.countdownLabel = '--';
        this.targetTs = Date.now();
        this.nowTs = Date.now();
      }
    },
    startTimer() {
      if (this.timerId != null) return;
      this.timerId = window.setInterval(() => {
        this.nowTs = Date.now();
      }, 1000);
    },
    stopTimer() {
      if (this.timerId != null) {
        clearInterval(this.timerId);
        this.timerId = null;
      }
    },
    async loadAll() {
      if (this.loading) return;
      this.loading = true;
      try {
        await Promise.allSettled([this.loadUser(), this.loadNotices(), this.loadCountdown()]);
        this.startTimer();
      } finally {
        this.loading = false;
      }
    },
  },
});

