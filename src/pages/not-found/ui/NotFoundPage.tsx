import { Link } from 'react-router-dom';
import { ROUTES } from '@/shared/config/routes';

export function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center text-center">
      <p className="text-8xl font-extrabold text-slate-200">404</p>
      <h1 className="mt-2 text-2xl font-bold text-slate-900">Sahifa topilmadi</h1>
      <p className="mt-2 text-slate-500">Siz qidirayotgan sahifa mavjud emas yoki ko'chirilgan.</p>
      <Link
        to={ROUTES.DASHBOARD}
        className="mt-6 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-indigo-700 transition-colors"
      >
        Bosh sahifaga qaytish
      </Link>
    </div>
  );
}
