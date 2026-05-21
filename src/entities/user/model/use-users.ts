import { useQuery, keepPreviousData } from '@tanstack/react-query';
import { usersApi } from '../api/users.api';

const PAGE_LIMIT = 10;

// ── Query key factory ────────────────────────────────────────────────────────
// Centralized so any component can invalidate/prefetch the exact same queries

export const userKeys = {
  all: ['users'] as const,
  lists: () => [...userKeys.all, 'list'] as const,
  list: (page: number, search: string) =>
    [...userKeys.lists(), { page, search }] as const,
};

// ── Hook ─────────────────────────────────────────────────────────────────────

type UseUsersParams = {
  page?: number;
  search?: string;
};

export function useUsers({ page = 1, search = '' }: UseUsersParams = {}) {
  const skip = (page - 1) * PAGE_LIMIT;

  return useQuery({
    queryKey: userKeys.list(page, search),
    queryFn: () =>
      search.trim()
        ? usersApi.search({ q: search.trim(), limit: PAGE_LIMIT, skip })
        : usersApi.getAll({ limit: PAGE_LIMIT, skip }),
    placeholderData: keepPreviousData, // smooth pagination (no flicker)
    staleTime: 1000 * 60 * 5,         // 5 minutes cache
  });
}
