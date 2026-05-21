import { LayoutDashboard, BarChart3, Users, Settings } from 'lucide-react';
import type { SidebarRoute } from '@/shared/types/route.types';
import { PERMISSIONS } from '@/shared/config/permissions';

export const ROUTES = {
  LOGIN: '/login',
  DASHBOARD: '/',
  ANALYTICS: '/analytics',
  USERS: '/users',
  SETTINGS: '/settings',
} as const;

export type RoutePath = (typeof ROUTES)[keyof typeof ROUTES];

export const sidebarRoutes: SidebarRoute[] = [
  { path: ROUTES.DASHBOARD, label: 'Dashboard', icon: LayoutDashboard, permission: PERMISSIONS.DASHBOARD_VIEW },
  { path: ROUTES.ANALYTICS, label: 'Analytics', icon: BarChart3, permission: PERMISSIONS.ANALYTICS_VIEW },
  { path: ROUTES.USERS, label: 'Foydalanuvchilar', icon: Users, permission: PERMISSIONS.USERS_VIEW },
  { path: ROUTES.SETTINGS, label: 'Sozlamalar', icon: Settings, permission: PERMISSIONS.SETTINGS_VIEW },
];
