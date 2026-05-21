import { Bell } from 'lucide-react';
import { useAuthStore } from '@/features/auth';
import { LogoutButton } from '@/features/auth';

export function Header() {
  const user = useAuthStore((s) => s.user);

  return (
    <header className="flex h-16 shrink-0 items-center justify-between border-b border-slate-200 bg-white px-6">
      <div />
      <div className="flex items-center gap-3">
        <button
          className="relative rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors"
          aria-label="Bildirishnomalar"
        >
          <Bell size={20} />
        </button>

        <div className="h-6 w-px bg-slate-200" />

        <div className="flex items-center gap-2">
          {user?.image ? (
            <img
              src={user.image}
              alt={user.firstName}
              className="h-8 w-8 shrink-0 rounded-full object-cover"
            />
          ) : (
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-sm font-semibold text-indigo-700">
              {user?.firstName?.[0]?.toUpperCase() ?? 'U'}
            </div>
          )}
          <div className="hidden sm:block">
            <p className="text-sm font-medium text-slate-900 leading-none">
              {user ? `${user.firstName} ${user.lastName}` : 'Foydalanuvchi'}
            </p>
            <p className="mt-0.5 text-xs text-slate-500">{user?.email ?? ''}</p>
          </div>
        </div>

        <LogoutButton />
      </div>
    </header>
  );
}
