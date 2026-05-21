import { useAuthStore } from '../model/auth.store';
import { ROLE_PERMISSIONS, type Permission } from '@/shared/config/permissions';

export function usePermissions() {
  const user = useAuthStore((s) => s.user);

  // Role permissions + user-specific grants merged into one Set
  const effectivePermissions = new Set<Permission>([
    ...(user ? (ROLE_PERMISSIONS[user.role] ?? []) : []),
    ...(user?.userPermissions ?? []),
  ]);

  // ── Core checks ─────────────────────────────────────────────────────────────

  function can(permission: Permission): boolean {
    return effectivePermissions.has(permission);
  }

  function canAny(permissions: Permission[]): boolean {
    return permissions.some((p) => effectivePermissions.has(p));
  }

  function canAll(permissions: Permission[]): boolean {
    return permissions.every((p) => effectivePermissions.has(p));
  }

  // ── Role shortcuts ──────────────────────────────────────────────────────────

  const isAdmin = user?.role === 'admin';
  const isManager = user?.role === 'manager';
  const isViewer = user?.role === 'viewer';

  return {
    can,
    canAny,
    canAll,
    isAdmin,
    isManager,
    isViewer,
    role: user?.role,
    permissions: [...effectivePermissions],
  };
}
