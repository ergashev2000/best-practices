import { NavLink } from 'react-router-dom';
import { cn } from '@/shared/lib/cn';
import type { SidebarRoute } from '@/shared/types/route.types';

type SidebarLinkProps = {
  route: SidebarRoute;
  collapsed?: boolean;
};

export function SidebarLink({ route, collapsed }: SidebarLinkProps) {
  const Icon = route.icon;

  return (
    <NavLink
      to={route.path}
      end={route.path === '/'}
      title={collapsed ? route.label : undefined}
      className={({ isActive }) =>
        cn(
          'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
          'text-slate-600 hover:bg-slate-100 hover:text-slate-900',
          isActive && 'bg-indigo-50 text-indigo-700 hover:bg-indigo-50 hover:text-indigo-700',
          collapsed && 'justify-center px-2',
        )
      }
    >
      <Icon size={20} className="shrink-0" />
      {!collapsed && <span className="truncate">{route.label}</span>}
    </NavLink>
  );
}
