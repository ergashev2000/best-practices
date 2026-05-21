import { Navigate } from 'react-router-dom';
import type { ReactNode } from 'react';
import { usePermissions } from '@/features/auth';
import type { Permission } from '@/shared/config/permissions';
import { ROUTES } from '@/shared/config/routes';

type Props = {
  permission: Permission;
  children: ReactNode;
};

export function PermissionRoute({ permission, children }: Props) {
  const { can } = usePermissions();

  if (!can(permission)) {
    return <Navigate to={ROUTES.DASHBOARD} replace />;
  }

  return <>{children}</>;
}
