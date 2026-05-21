import type { ComponentType } from 'react';
import type { Permission } from '@/shared/config/permissions';

export type RouteIcon = ComponentType<{ size?: number; className?: string }>;

export type SidebarRoute = {
  path: string;
  label: string;
  icon: RouteIcon;
  permission?: Permission;
};
