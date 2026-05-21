import { createBrowserRouter } from 'react-router-dom';
import { lazy, Suspense } from 'react';
import { AppLayout } from '@/widgets/layouts';
import { AuthLayout } from '@/widgets/layouts';
import { ROUTES } from '@/shared/config/routes';
import { PERMISSIONS, type Permission } from '@/shared/config/permissions';
import { ProtectedRoute } from './protected-route';
import { PermissionRoute } from './permission-route';

const DashboardPage = lazy(() =>
  import('@/pages/dashboard').then((m) => ({ default: m.DashboardPage })),
);
const AnalyticsPage = lazy(() =>
  import('@/pages/analytics').then((m) => ({ default: m.AnalyticsPage })),
);
const UsersPage = lazy(() =>
  import('@/pages/users').then((m) => ({ default: m.UsersPage })),
);
const SettingsPage = lazy(() =>
  import('@/pages/settings').then((m) => ({ default: m.SettingsPage })),
);
const LoginPage = lazy(() =>
  import('@/pages/login').then((m) => ({ default: m.LoginPage })),
);
const NotFoundPage = lazy(() =>
  import('@/pages/not-found').then((m) => ({ default: m.NotFoundPage })),
);

function PageLoader() {
  return (
    <div className="flex h-full items-center justify-center">
      <div className="h-8 w-8 animate-spin rounded-full border-4 border-indigo-200 border-t-indigo-600" />
    </div>
  );
}

function wrap(Page: React.ComponentType, permission?: Permission) {
  const content = (
    <Suspense fallback={<PageLoader />}>
      <Page />
    </Suspense>
  );
  return permission ? (
    <PermissionRoute permission={permission}>{content}</PermissionRoute>
  ) : content;
}

export const router = createBrowserRouter([
  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <AppLayout />,
        children: [
          { path: ROUTES.DASHBOARD, element: wrap(DashboardPage, PERMISSIONS.DASHBOARD_VIEW) },
          { path: ROUTES.ANALYTICS, element: wrap(AnalyticsPage, PERMISSIONS.ANALYTICS_VIEW) },
          { path: ROUTES.USERS, element: wrap(UsersPage, PERMISSIONS.USERS_VIEW) },
          { path: ROUTES.SETTINGS, element: wrap(SettingsPage, PERMISSIONS.SETTINGS_VIEW) },
        ],
      },
    ],
  },
  {
    element: <AuthLayout />,
    children: [{ path: ROUTES.LOGIN, element: wrap(LoginPage) }],
  },
  { path: '*', element: wrap(NotFoundPage) },
]);
