import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { sidebarRoutes } from '@/shared/config/routes';
import { usePermissions } from '@/features/auth';
import { cn } from '@/shared/lib/cn';
import { SidebarLink } from './SidebarLink';

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const { can } = usePermissions();

  const visibleRoutes = sidebarRoutes.filter(
    (route) => !route.permission || can(route.permission),
  );

  return (
    <aside
      className={cn(
        'relative flex h-full flex-col border-r border-slate-200 bg-white transition-all duration-300',
        collapsed ? 'w-16' : 'w-64',
      )}
    >
      {/* Logo */}
      <div
        className={cn(
          'flex h-16 shrink-0 items-center border-b border-slate-200 px-4',
          collapsed ? 'justify-center' : 'gap-3',
        )}
      >
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-600">
          <span className="text-sm font-bold text-white">S</span>
        </div>
        {!collapsed && (
          <span className="truncate font-semibold text-slate-900">SaasApp</span>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex flex-1 flex-col gap-1 overflow-y-auto p-3">
        {visibleRoutes.map((route) => (
          <SidebarLink key={route.path} route={route} collapsed={collapsed} />
        ))}
      </nav>

      {/* Collapse toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        className={cn(
          'absolute -right-3 top-20 flex h-6 w-6 items-center justify-center',
          'rounded-full border border-slate-200 bg-white text-slate-500 shadow-sm',
          'hover:bg-slate-50 hover:text-slate-900 transition-colors',
        )}
      >
        {collapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
      </button>
    </aside>
  );
}
