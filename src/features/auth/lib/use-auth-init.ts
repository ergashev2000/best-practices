import { useEffect, useState } from 'react';
import type { UserRole } from '@/entities/user';
import type { Permission } from '@/shared/config/permissions';
import { PERMISSIONS } from '@/shared/config/permissions';
import { useAuthStore } from '../model/auth.store';
import { authApi } from '../api/auth.api';

// ── Local mock resolvers (replace with API response fields when backend ready) ─

function resolveRole(_username: string): UserRole {
  // TODO: replace with `res.role as UserRole` when backend sends it
  return 'viewer';
}

/**
 * User-specific permission grants — not tied to role.
 * Backend analogi: /auth/me response ichida `userPermissions: string[]` field.
 *
 * Misol: userId=1 (emilys) ga maxfiy hisobot ko'rish ruxsati berilgan,
 * boshqa hech bir foydalanuvchida bu ruxsat yo'q (hatto manager ham).
 *
 * TODO: `return res.userPermissions as Permission[]` — backenddan kelganda
 */
function resolveUserPermissions(userId: number): Permission[] {
  const grants: Record<number, Permission[]> = {
    1: [PERMISSIONS.REPORTS_CONFIDENTIAL], // emilys — maxfiy hisobot
    // 5: [PERMISSIONS.BILLING_MANAGE],    // boshqa user uchun misol
  };
  return grants[userId] ?? [];
}

// ── Hook ────────────────────────────────────────────────────────────────────

export function useAuthInit() {
  const { accessToken, refreshToken, isAuthenticated, setAuth, logout } = useAuthStore();
  const [isInitializing, setIsInitializing] = useState(isAuthenticated && !!accessToken);

  useEffect(() => {
    if (!isAuthenticated || !accessToken) return;

    authApi
      .me(accessToken)
      .then((res) => {
        setAuth(
          {
            id: res.id,
            username: res.username,
            email: res.email,
            firstName: res.firstName,
            lastName: res.lastName,
            image: res.image,
            role: resolveRole(res.username),
            userPermissions: resolveUserPermissions(res.id),
          },
          accessToken,
          refreshToken!,
        );
      })
      .catch(() => logout())
      .finally(() => setIsInitializing(false));
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  return { isInitializing };
}
