import { MapPin, Building2, Clock, TrendingUp } from 'lucide-react';
import type { Job } from '@/types/job';
import { formatSalary, timeAgo } from '@/lib/format';

interface JobCardProps {
  job: Job;
  onClick: () => void;
}

const locationTypeBadge: Record<string, string> = {
  remote: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  hybrid: 'bg-amber-50 text-amber-700 ring-amber-200',
  onsite: 'bg-sky-50 text-sky-700 ring-sky-200',
};

const jobTypeBadge: Record<string, string> = {
  'full-time': 'bg-slate-100 text-slate-700 ring-slate-200',
  'part-time': 'bg-violet-50 text-violet-700 ring-violet-200',
  contract: 'bg-indigo-50 text-indigo-700 ring-indigo-200',
  internship: 'bg-rose-50 text-rose-700 ring-rose-200',
};

export function JobCard({ job, onClick }: JobCardProps) {
  const initials = job.company
    .split(' ')
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  return (
    <button
      onClick={onClick}
      className="group w-full rounded-2xl border border-slate-200 bg-white p-5 text-left transition-all hover:border-slate-300 hover:shadow-md hover:shadow-slate-200/60 active:scale-[0.99]"
    >
      <div className="flex items-start gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-slate-100 to-slate-200 text-sm font-bold text-slate-700">
          {job.company_logo ? (
            <img
              src={job.company_logo}
              alt={job.company}
              className="h-full w-full rounded-xl object-cover"
            />
          ) : (
            initials
          )}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <h3 className="truncate text-base font-semibold text-slate-900 group-hover:text-slate-700">
                {job.title}
              </h3>
              <p className="mt-0.5 flex items-center gap-1 text-sm text-slate-500">
                <Building2 className="h-3.5 w-3.5" />
                {job.company}
              </p>
            </div>
            {job.featured && (
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-700 ring-1 ring-amber-200">
                <TrendingUp className="h-3 w-3" />
                Featured
              </span>
            )}
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 text-sm text-slate-600">
              <MapPin className="h-3.5 w-3.5" />
              {job.location}
            </span>
            <span
              className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset capitalize ${locationTypeBadge[job.location_type]}`}
            >
              {job.location_type}
            </span>
            <span
              className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset capitalize ${jobTypeBadge[job.job_type]}`}
            >
              {job.job_type}
            </span>
          </div>

          <div className="mt-3 flex items-center justify-between">
            <span className="text-sm font-medium text-slate-700">
              {formatSalary(job.salary_min, job.salary_max)}
            </span>
            <span className="flex items-center gap-1 text-xs text-slate-400">
              <Clock className="h-3 w-3" />
              {timeAgo(job.created_at)}
            </span>
          </div>
        </div>
      </div>
    </button>
  );
}
