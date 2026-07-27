import { Search, SlidersHorizontal } from 'lucide-react';
import { CATEGORIES, JOB_TYPES, LOCATION_TYPES } from '@/types/job';

export interface Filters {
  query: string;
  category: string;
  job_type: string;
  location_type: string;
}

interface FilterBarProps {
  filters: Filters;
  onChange: (filters: Filters) => void;
  resultCount: number;
}

export function FilterBar({ filters, onChange, resultCount }: FilterBarProps) {
  const update = (key: keyof Filters, value: string) => {
    onChange({ ...filters, [key]: value });
  };

  const hasFilters =
    filters.category !== 'all' || filters.job_type !== 'all' || filters.location_type !== 'all';

  const clear = () => {
    onChange({ query: filters.query, category: 'all', job_type: 'all', location_type: 'all' });
  };

  return (
    <div className="space-y-4">
      <div className="relative">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={filters.query}
          onChange={(e) => update('query', e.target.value)}
          placeholder="Search job title, company, or keyword..."
          className="w-full rounded-2xl border border-slate-200 bg-white py-3.5 pl-12 pr-4 text-base text-slate-900 placeholder:text-slate-400 shadow-sm transition-all focus:border-slate-300 focus:outline-none focus:ring-4 focus:ring-slate-900/5"
        />
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2 text-sm font-medium text-slate-500">
          <SlidersHorizontal className="h-4 w-4" />
          Filter
        </div>

        <Select
          value={filters.category}
          onChange={(v) => update('category', v)}
          options={[{ value: 'all', label: 'All categories' }, ...CATEGORIES.map((c) => ({ value: c, label: c }))]}
        />
        <Select
          value={filters.job_type}
          onChange={(v) => update('job_type', v)}
          options={[
            { value: 'all', label: 'All types' },
            ...JOB_TYPES.map((t) => ({ value: t, label: t.replace('-', ' ') })),
          ]}
        />
        <Select
          value={filters.location_type}
          onChange={(v) => update('location_type', v)}
          options={[
            { value: 'all', label: 'All modes' },
            ...LOCATION_TYPES.map((t) => ({ value: t, label: t })),
          ]}
        />

        {hasFilters && (
          <button
            onClick={clear}
            className="text-sm font-medium text-slate-500 underline-offset-2 hover:text-slate-700 hover:underline"
          >
            Clear
          </button>
        )}

        <span className="ml-auto text-sm text-slate-400">
          {resultCount} {resultCount === 1 ? 'job' : 'jobs'}
        </span>
      </div>
    </div>
  );
}

function Select({
  value,
  onChange,
  options,
}: {
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 capitalize transition-colors hover:border-slate-300 focus:border-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900/10"
    >
      {options.map((o) => (
        <option key={o.value} value={o.value} className="capitalize">
          {o.label}
        </option>
      ))}
    </select>
  );
}
