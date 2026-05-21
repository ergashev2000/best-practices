import { Lock } from 'lucide-react';
import { useAuthStore } from '@/features/auth';
import { Can } from '@/shared/ui/can';
import { PERMISSIONS } from '@/shared/config/permissions';

const confidentialStats = [
  { label: 'Sof foyda (Q4)', value: '$1,240,000' },
  { label: "Investorlar ulushi", value: '34.2%' },
  { label: 'Keyingi audit', value: '2026-07-01' },
];

const stats = [
  { label: "Jami foydalanuvchilar", value: '12,430', change: '+12% bu oy' },
  { label: 'Faol obunalar', value: '4,200', change: '+8% bu oy' },
  { label: 'Daromad (MRR)', value: '$84,200', change: '+15% bu oy' },
  { label: 'Churn rate', value: '2.4%', change: '-0.3% bu oy' },
];

export function DashboardPage() {
  const user = useAuthStore((s) => s.user);

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
      <p className="mt-1 text-slate-500">
        Xush kelibsiz, {user ? `${user.firstName} ${user.lastName}` : 'Foydalanuvchi'}!
      </p>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
            <p className="text-sm text-slate-500">{stat.label}</p>
            <p className="mt-1 text-2xl font-bold text-slate-900">{stat.value}</p>
            <p className="mt-1 text-xs font-medium text-emerald-600">{stat.change}</p>
          </div>
        ))}
      </div>

      {/* Faqat REPORTS_CONFIDENTIAL ruxsatiga ega user ko'radi */}
      <Can
        permission={PERMISSIONS.REPORTS_CONFIDENTIAL}
        fallback={
          <div className="mt-6 flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-5 text-slate-400">
            <Lock size={18} />
            <p className="text-sm">Bu bo'lim sizga ochiq emas.</p>
          </div>
        }
      >
        <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-5">
          <div className="flex items-center gap-2">
            <Lock size={18} className="text-amber-600" />
            <h2 className="font-semibold text-amber-800">Maxfiy hisobot</h2>
            <span className="ml-auto rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-medium text-amber-700">
              Faqat siz ko'ra olasiz
            </span>
          </div>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {confidentialStats.map((s) => (
              <div key={s.label} className="rounded-lg bg-white p-4 ring-1 ring-amber-100">
                <p className="text-xs text-slate-500">{s.label}</p>
                <p className="mt-1 text-xl font-bold text-slate-900">{s.value}</p>
              </div>
            ))}
          </div>
        </div>
      </Can>
    </div>
  );
}
