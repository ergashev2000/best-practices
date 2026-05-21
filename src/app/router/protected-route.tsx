import { Navigate, Outlet } from 'react-router-dom';
import { useAuthStore, useAuthInit } from '@/features/auth';
import { ROUTES } from '@/shared/config/routes';

function SplashScreen() {
  return (
    <div className="flex h-screen items-center justify-center bg-slate-50">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-indigo-200 border-t-indigo-600" />
    </div>
  );
}

export function ProtectedRoute() {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const { isInitializing } = useAuthInit();

  if (isInitializing) return <SplashScreen />;
  if (!isAuthenticated) return <Navigate to={ROUTES.LOGIN} replace />;
  return <Outlet />;
}
