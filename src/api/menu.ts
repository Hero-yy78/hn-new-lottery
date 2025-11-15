import http from './http';

export interface MenuItem {
  id: string | number;
  name: string;
  path?: string;
  icon?: string;
  perms?: string[]; // 需要的权限（全部满足）
  roles?: string[]; // 需要的角色（任意一个）
  children?: MenuItem[];
  title?: string;
  isGame?: boolean;
}

export function filterMenusByAuth(menus: MenuItem[], auth?: { hasPerm?: (c: string) => boolean; hasAnyRole?: (rs: string[]) => boolean; }): MenuItem[] {
  const hasPerm = auth?.hasPerm || (() => true);
  const hasAnyRole = auth?.hasAnyRole || (() => true);

  function ok(m: MenuItem): boolean {
    const permOk = m.perms && m.perms.length ? m.perms.every(hasPerm) : true;
    const roleOk = m.roles && m.roles.length ? hasAnyRole(m.roles) : true;
    return permOk && roleOk;
  }

  function walk(list: MenuItem[]): MenuItem[] {
    const out: MenuItem[] = [];
    for (const m of list) {
      const c = m.children ? walk(m.children) : undefined;
      const selfOk = ok(m);
      const keep = selfOk || (c && c.length);
      if (!keep) continue;
      out.push({ ...m, children: c && c.length ? c : undefined });
    }
    return out;
  }
  return walk(menus);
}