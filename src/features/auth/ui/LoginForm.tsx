import { useEffect, useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/shared/ui/button';
import { Input } from '@/shared/ui/input';
import { ROUTES } from '@/shared/config/routes';
import type { UserRole } from '@/entities/user';
import type { Permission } from '@/shared/config/permissions';
import { PERMISSIONS } from '@/shared/config/permissions';
import { useAuthStore } from '../model/auth.store';
import { authApi } from '../api/auth.api';

function resolveRole(_username: string): UserRole {
  // TODO: replace with `res.role as UserRole` when backend sends it
  return 'admin';
}

function resolveUserPermissions(userId: number): Permission[] {
  // TODO: replace with `res.userPermissions as Permission[]` when backend sends it
  const grants: Record<number, Permission[]> = {
    1: [PERMISSIONS.REPORTS_CONFIDENTIAL],
  };
  return grants[userId] ?? [];
}

export function LoginForm() {
  const navigate = useNavigate();
  const setAuth = useAuthStore((s) => s.setAuth);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setUsername('emilys');
    setPassword('emilyspass');
  }, []);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await authApi.login({ username, password });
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
        res.accessToken,
        res.refreshToken,
      );
      navigate(ROUTES.DASHBOARD);
    } catch {
      setError("Username yoki parol noto'g'ri");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <Input
        id="username"
        type="text"
        label="Username"
        placeholder="Username yoki email"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        required
        autoComplete="username"
      />
      <Input
        id="password"
        type="password"
        label="Parol"
        placeholder="••••••••"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
        autoComplete="current-password"
      />
      {error && (
        <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">{error}</p>
      )}
      <Button type="submit" loading={loading} className="mt-2 w-full">
        Kirish
      </Button>
    </form>
  );
}
