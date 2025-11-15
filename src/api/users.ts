import http from './http';

export interface User {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'user' | 'guest';
  status: 'enabled' | 'disabled';
}

export interface UserQuery {
  keyword?: string;
  role?: string;
  page?: number;
  pageSize?: number;
}

export interface Paged<T> {
  list: T[];
  total: number;
}

export async function fetchUsers(params: UserQuery): Promise<Paged<User>> {
  const res = await http.get('/ht/user/list', { params });
  return res.data;
}

export async function createUser(data: Partial<User>): Promise<User> {
  const res = await http.post('/ht/user/create', data);
  return res.data;
}

export async function updateUser(id: number, data: Partial<User>): Promise<User> {
  const res = await http.put(`/ht/user/update/${id}`, data);
  return res.data;
}

export async function deleteUser(id: number): Promise<void> {
  await http.delete(`/ht/user/delete/${id}`);
}

