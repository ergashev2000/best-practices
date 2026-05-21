import { useState } from 'react';
import { Search, Download, Plus, ChevronLeft, ChevronRight, Pencil, Trash2 } from 'lucide-react';
import { Can } from '@/shared/ui/can';
import { Button } from '@/shared/ui/button';
import { PERMISSIONS } from '@/shared/config/permissions';
import { useUsers } from '@/entities/user';
import { useDebounce } from '@/shared/lib/use-debounce';
import type { ApiUser } from '@/entities/user';
import { cn } from '@/shared/lib/cn';

// ── Constants ─────────────────────────────────────────────────────────────────

const PAGE_LIMIT = 10;

const roleBadge: Record<ApiUser['role'], string> = {
  admin: 'bg-purple-100 text-purple-700',
  moderator: 'bg-blue-100 text-blue-700',
  user: 'bg-slate-100 text-slate-600',
};

// ── Page ──────────────────────────────────────────────────────────────────────

export function UsersPage() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 400);

  const { data, isLoading, isError, isFetching } = useUsers({
    page,
    search: debouncedSearch,
  });

  const totalPages = data ? Math.ceil(data.total / PAGE_LIMIT) : 0;

  function handleSearch(value: string) {
    setSearch(value);
    setPage(1); // reset to first page on search
  }

  return (
    <div className="space-y-5">
      {/* ── Header ─────────────────────────────────────────────────────────── */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Foydalanuvchilar</h1>
          <p className="mt-1 text-sm text-slate-500">
            {data ? `Jami ${data.total} ta foydalanuvchi` : 'Yuklanmoqda...'}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Can permission={PERMISSIONS.ANALYTICS_EXPORT}>
            <Button variant="secondary" size="sm">
              <Download size={16} />
              Export
            </Button>
          </Can>
          <Can
            permission={PERMISSIONS.USERS_CREATE}
            disabled
            disabledReason="Foydalanuvchi qo'shish uchun ruxsat yo'q"
          >
            <Button size="sm">
              <Plus size={16} />
              Qo'shish
            </Button>
          </Can>
        </div>
      </div>

      {/* ── Search ─────────────────────────────────────────────────────────── */}
      <div className="relative max-w-sm">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          placeholder="Ism, email yoki username..."
          value={search}
          onChange={(e) => handleSearch(e.target.value)}
          className="h-10 w-full rounded-lg border border-slate-300 bg-white pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      {/* ── Table ──────────────────────────────────────────────────────────── */}
      <div
        className={cn(
          'overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-opacity',
          isFetching && 'opacity-60',
        )}
      >
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">
              <th className="px-4 py-3">Foydalanuvchi</th>
              <th className="hidden px-4 py-3 md:table-cell">Email</th>
              <th className="hidden px-4 py-3 lg:table-cell">Kompaniya</th>
              <th className="px-4 py-3">Role</th>
              <th className="px-4 py-3 text-right">Amallar</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {isLoading ? (
              <TableSkeleton rows={PAGE_LIMIT} />
            ) : isError ? (
              <ErrorRow />
            ) : data?.users.length === 0 ? (
              <EmptyRow />
            ) : (
              data?.users.map((user) => <UserRow key={user.id} user={user} />)
            )}
          </tbody>
        </table>
      </div>

      {/* ── Pagination ─────────────────────────────────────────────────────── */}
      {totalPages > 1 && (
        <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
      )}
    </div>
  );
}

// ── UserRow ───────────────────────────────────────────────────────────────────

function UserRow({ user }: { user: ApiUser }) {
  return (
    <tr className="transition-colors hover:bg-slate-50">
      {/* Avatar + name */}
      <td className="px-4 py-3">
        <div className="flex items-center gap-3">
          <img
            src={user.image}
            alt={user.firstName}
            className="h-9 w-9 shrink-0 rounded-full object-cover ring-1 ring-slate-200"
          />
          <div>
            <p className="font-medium text-slate-900">
              {user.firstName} {user.lastName}
            </p>
            <p className="text-xs text-slate-400">@{user.username}</p>
          </div>
        </div>
      </td>

      {/* Email */}
      <td className="hidden px-4 py-3 text-slate-500 md:table-cell">
        {user.email}
      </td>

      {/* Company */}
      <td className="hidden px-4 py-3 lg:table-cell">
        <p className="text-slate-700">{user.company.title}</p>
        <p className="text-xs text-slate-400">{user.company.department}</p>
      </td>

      {/* Role */}
      <td className="px-4 py-3">
        <span
          className={cn(
            'rounded-full px-2.5 py-0.5 text-xs font-medium capitalize',
            roleBadge[user.role],
          )}
        >
          {user.role}
        </span>
      </td>

      {/* Actions */}
      <td className="px-4 py-3">
        <div className="flex items-center justify-end gap-1">
          <Can
            permission={PERMISSIONS.USERS_UPDATE}
            disabled
            disabledReason="Tahrirlash uchun ruxsat yo'q"
          >
            <button
              className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-indigo-600"
              title="Tahrirlash"
            >
              <Pencil size={15} />
            </button>
          </Can>

          <Can
            permission={PERMISSIONS.USERS_DELETE}
            disabled
            disabledReason="O'chirish faqat admin uchun"
          >
            <button
              className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-red-50 hover:text-red-600"
              title="O'chirish"
            >
              <Trash2 size={15} />
            </button>
          </Can>
        </div>
      </td>
    </tr>
  );
}

// ── Skeleton ──────────────────────────────────────────────────────────────────

function TableSkeleton({ rows }: { rows: number }) {
  return (
    <>
      {Array.from({ length: rows }).map((_, i) => (
        <tr key={i} className="border-b border-slate-100 last:border-0">
          <td className="px-4 py-3">
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 shrink-0 animate-pulse rounded-full bg-slate-200" />
              <div className="space-y-1.5">
                <div className="h-3 w-28 animate-pulse rounded bg-slate-200" />
                <div className="h-2.5 w-20 animate-pulse rounded bg-slate-100" />
              </div>
            </div>
          </td>
          <td className="hidden px-4 py-3 md:table-cell">
            <div className="h-3 w-40 animate-pulse rounded bg-slate-200" />
          </td>
          <td className="hidden px-4 py-3 lg:table-cell">
            <div className="space-y-1.5">
              <div className="h-3 w-32 animate-pulse rounded bg-slate-200" />
              <div className="h-2.5 w-24 animate-pulse rounded bg-slate-100" />
            </div>
          </td>
          <td className="px-4 py-3">
            <div className="h-5 w-16 animate-pulse rounded-full bg-slate-200" />
          </td>
          <td className="px-4 py-3">
            <div className="flex justify-end gap-1">
              <div className="h-7 w-7 animate-pulse rounded-lg bg-slate-200" />
              <div className="h-7 w-7 animate-pulse rounded-lg bg-slate-200" />
            </div>
          </td>
        </tr>
      ))}
    </>
  );
}

// ── Empty / Error states ──────────────────────────────────────────────────────

function EmptyRow() {
  return (
    <tr>
      <td colSpan={5} className="px-4 py-16 text-center text-slate-400">
        Foydalanuvchilar topilmadi
      </td>
    </tr>
  );
}

function ErrorRow() {
  return (
    <tr>
      <td colSpan={5} className="px-4 py-12 text-center">
        <p className="text-sm font-medium text-red-600">Ma'lumotlarni yuklashda xatolik</p>
        <p className="mt-1 text-xs text-slate-400">Sahifani yangilang yoki qayta urinib ko'ring</p>
      </td>
    </tr>
  );
}

// ── Pagination ────────────────────────────────────────────────────────────────

type PaginationProps = {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
};

function Pagination({ page, totalPages, onPageChange }: PaginationProps) {
  const pages = getPageNumbers(page, totalPages);

  return (
    <div className="flex items-center justify-center gap-1">
      <button
        onClick={() => onPageChange(page - 1)}
        disabled={page === 1}
        className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
      >
        <ChevronLeft size={16} />
      </button>

      {pages.map((p, i) =>
        p === '...' ? (
          <span key={`dots-${i}`} className="flex h-8 w-8 items-center justify-center text-xs text-slate-400">
            …
          </span>
        ) : (
          <button
            key={p}
            onClick={() => onPageChange(p as number)}
            className={cn(
              'flex h-8 w-8 items-center justify-center rounded-lg text-sm font-medium transition-colors',
              p === page
                ? 'bg-indigo-600 text-white'
                : 'border border-slate-200 text-slate-600 hover:bg-slate-50',
            )}
          >
            {p}
          </button>
        ),
      )}

      <button
        onClick={() => onPageChange(page + 1)}
        disabled={page === totalPages}
        className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
      >
        <ChevronRight size={16} />
      </button>
    </div>
  );
}

function getPageNumbers(current: number, total: number): (number | '...')[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);

  if (current <= 4) return [1, 2, 3, 4, 5, '...', total];
  if (current >= total - 3) return [1, '...', total - 4, total - 3, total - 2, total - 1, total];
  return [1, '...', current - 1, current, current + 1, '...', total];
}
