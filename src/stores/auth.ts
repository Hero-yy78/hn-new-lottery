import { defineStore } from 'pinia';
import http from '@/api/http';

interface AuthState {
  permissions: Set<string>;
  roles: Set<string>;
  loading: boolean;
}

export const useAuthStore = defineStore('auth', {
  state: (): AuthState => ({ permissions: new Set(), roles: new Set(), loading: false }),
  getters: {
    hasPerm: (s) => (code: string) => s.permissions.has(code),
    hasAnyRole: (s) => (rs: string[]) => rs.some((r) => s.roles.has(r)),
  },
  actions: {
    async load() {
      if (this.loading) return;
      this.loading = true;
      const api = import.meta.env.VITE_PERM_API || '/ht/user/permissions';
      try {
        const res = await http.get(api);
        const data = res.data?.data ?? res.data ?? {};
        const perms = pickArray(data, ['permissions', 'perms', 'auths', 'authorities']) || asStringArray(data.permissions || data.perms || data.auths || data.authorities);
        const roles = pickArray(data, ['roles', 'roleCodes', 'groups']) || asStringArray(data.roles || data.roleCodes || data.groups);
        this.permissions = new Set(perms || []);
        this.roles = new Set(roles || []);
      } catch {
        this.permissions = new Set();
        this.roles = new Set();
      } finally {
        this.loading = false;
      }
    },
    setPermissions(perms: string[]) {
      this.permissions = new Set(perms);
    },
    setRoles(roles: string[]) {
      this.roles = new Set(roles);
    },
  },
});

function pickArray(obj: any, keys: string[]): string[] | undefined {
  for (const k of keys) {
    const v = obj?.[k];
    if (Array.isArray(v)) return v.map(String);
  }
  return undefined;
}

function asStringArray(x: any): string[] | undefined {
  if (x == null) return undefined;
  if (Array.isArray(x)) return x.map(String);
  if (typeof x === 'string') return x.split(/[\s,;]+/).filter(Boolean);
  return undefined;
}

