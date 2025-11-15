import { defineStore } from 'pinia';
import type { User, UserQuery, Paged } from '@/api/users';
import { fetchUsers, createUser, updateUser, deleteUser } from '@/api/users';

interface UsersState {
  list: User[];
  total: number;
  loading: boolean;
  page: number;
  pageSize: number;
  keyword: string;
  role: string;
}

export const useUsersStore = defineStore('users', {
  state: (): UsersState => ({
    list: [],
    total: 0,
    loading: false,
    page: 1,
    pageSize: 10,
    keyword: '',
    role: '',
  }),
  actions: {
    async load() {
      this.loading = true;
      try {
        const query: UserQuery = {
          keyword: this.keyword || undefined,
          role: this.role || undefined,
          page: this.page,
          pageSize: this.pageSize,
        };
        const data: Paged<User> = await fetchUsers(query);
        this.list = data.list;
        this.total = data.total;
      } finally {
        this.loading = false;
      }
    },
    async create(payload: Partial<User>) {
      const created = await createUser(payload);
      // 简单策略：新建后刷新列表
      await this.load();
      return created;
    },
    async update(id: number, payload: Partial<User>) {
      const updated = await updateUser(id, payload);
      await this.load();
      return updated;
    },
    async remove(id: number) {
      await deleteUser(id);
      await this.load();
    },
    setPage(page: number) {
      this.page = page;
    },
    setPageSize(size: number) {
      this.pageSize = size;
    },
    setFilters({ keyword, role }: { keyword?: string; role?: string }) {
      if (keyword !== undefined) this.keyword = keyword;
      if (role !== undefined) this.role = role;
    },
    resetFilters() {
      this.keyword = '';
      this.role = '';
      this.page = 1;
    },
  },
});

