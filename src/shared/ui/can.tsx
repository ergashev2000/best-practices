import { type ReactNode } from 'react';
import { usePermissions } from '@/features/auth';
import { type Permission } from '@/shared/config/permissions';
import { cn } from '@/shared/lib/cn';

type CanProps = {
  children: ReactNode;
  /**
   * Single permission or array of permissions to check.
   * Use `mode` to control AND vs OR logic for arrays.
   */
  permission: Permission | Permission[];
  /** 'any' = OR logic (default), 'all' = AND logic */
  mode?: 'any' | 'all';
  /**
   * Rendered when the user lacks permission.
   * If omitted the children are hidden entirely.
   */
  fallback?: ReactNode;
  /**
   * Instead of hiding, show children in a visually disabled state.
   * Ignored when `fallback` is provided.
   */
  disabled?: boolean;
  /** Tooltip shown on the disabled wrapper */
  disabledReason?: string;
};

/**
 * Conditionally renders children based on the current user's permissions.
 *
 * @example Hide entirely
 * <Can permission="users:delete"><DeleteButton /></Can>
 *
 * @example Show disabled with tooltip
 * <Can permission="users:delete" disabled disabledReason="Faqat admin o'chira oladi">
 *   <DeleteButton />
 * </Can>
 *
 * @example Custom fallback
 * <Can permission="billing:manage" fallback={<span className="text-xs text-slate-400">Kirish yo'q</span>}>
 *   <UpgradeButton />
 * </Can>
 *
 * @example Multiple permissions (OR)
 * <Can permission={['users:create', 'users:update']} mode="any">
 *   <ManageButton />
 * </Can>
 */
export function Can({
  children,
  permission,
  mode = 'any',
  fallback = null,
  disabled = false,
  disabledReason = "Ruxsatingiz yo'q",
}: CanProps) {
  const { can, canAny, canAll } = usePermissions();

  const permissions = Array.isArray(permission) ? permission : [permission];
  const hasPermission = mode === 'all' ? canAll(permissions) : canAny(permissions);

  if (hasPermission) return <>{children}</>;

  if (fallback) return <>{fallback}</>;

  if (disabled) {
    return (
      <span
        title={disabledReason}
        aria-disabled="true"
        className={cn('inline-flex cursor-not-allowed select-none opacity-40')}
      >
        {children}
      </span>
    );
  }

  return null;
}
