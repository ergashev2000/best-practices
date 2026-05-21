import type { Permission } from '@/shared/config/permissions';

export type UserRole = 'admin' | 'manager' | 'viewer';

export type User = {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  image: string;
  role: UserRole;
  /**
   * Permissions granted specifically to this user, on top of their role.
   * Populated from the backend (/auth/me or /auth/login response).
   * Until backend is ready, resolved locally in resolveUserPermissions().
   */
  userPermissions: Permission[];
};
