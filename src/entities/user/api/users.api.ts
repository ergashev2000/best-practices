import { axiosInstance } from '@/shared/api/http';
import type { UsersListResponse } from '../model/api-user.types';

const USERS_BASE = 'https://dummyjson.com/users';

type GetUsersParams = { limit: number; skip: number };
type SearchUsersParams = { q: string; limit: number; skip: number };

export const usersApi = {
  getAll: (params: GetUsersParams) =>
    axiosInstance
      .get<UsersListResponse>(USERS_BASE, { params })
      .then((r) => r.data),

  search: (params: SearchUsersParams) =>
    axiosInstance
      .get<UsersListResponse>(`${USERS_BASE}/search`, { params })
      .then((r) => r.data),
};
