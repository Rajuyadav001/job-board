import { useEffect } from 'react';
import {
  X,
  MapPin,
  Building2,
  Briefcase,
  ExternalLink,
  Mail,
  TrendingUp,
  Eye,
} from 'lucide-react';
import type { Job } from '@/types/job';
import { formatSalary, timeAgo } from '@/lib/format';

interface JobDetailModalProps {
  job: Job | null;
  onClose: () => void;
}

export function JobDetailModal({ job, onClose }: JobDetailModalProps) {
  useEffect(() => {
    if (!job) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [job, onClose]);

  if (!job) return null;

  const initials = job.company
    .split(' ')
    .map((w) => w[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center">
      <div
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm animate-[fadeIn_0.2s_ease-out]"
        onClick={onClose}
      />
      <div className="relative z-10 max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl bg-white shadow-2xl sm:rounded-3xl animate-[slideUp_0.3s_ease-out]">
        <div className="sticky top-0 flex items-center justify-between border-b border-slate-100 bg-white/90 px-6 py-4 backdrop-blur-md">
          <span className="text-sm font-medium text-slate-500">{job.category}</span>
          <button
            onClick={onClose}
            className="rounded-full p-2 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="px-6 py-6">
          <div className="flex items-start gap-4">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-slate-100 to-slate-200 text-lg font-bold text-slate-700">
              {job.company_logo ? (
                <img
                  src={job.company_logo}
                  alt={job.company}
                  className="h-full w-full rounded-2xl object-cover"
                />
              ) : (
                initials
              )}
            </div>
            <div className="min-w-0 flex-1">
              <h2 className="text-2xl font-bold tracking-tight text-slate-900">
                {job.title}
              </h2>
              <p className="mt-1 flex items-center gap-1.5 text-base text-slate-600">
                <Building2 className="h-4 w-4" />
                {job.company}
              </p>
            </div>
          </div>

          {job.featured && (
            <div className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-sm font-medium text-amber-700 ring-1 ring-amber-200">
              <TrendingUp className="h-4 w-4" />
              Featured listing
            </div>
          )}

          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <InfoTile icon={<MapPin className="h-4 w-4" />} label="Location" value={job.location} />
            <InfoTile
              icon={<Briefcase className="h-4 w-4" />}
              label="Type"
              value={job.job_type.replace('-', ' ')}
              capitalize
            />
            <InfoTile
              icon={<MapPin className="h-4 w-4" />}
              label="Work mode"
              value={job.location_type}
              capitalize
            />
            <InfoTile icon={<Eye className="h-4 w-4" />} label="Views" value={String(job.views)} />
          </div>

          <div className="mt-6 rounded-xl bg-slate-50 px-4 py-3">
            <p className="text-sm font-medium text-slate-500">Compensation</p>
            <p className="mt-1 text-lg font-semibold text-slate-900">
              {formatSalary(job.salary_min, job.salary_max)}
            </p>
          </div>

          <div className="mt-6">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
              Job description
            </h3>
            <p className="mt-3 whitespace-pre-line leading-relaxed text-slate-700">
              {job.description}
            </p>
          </div>

          <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-5">
            <span className="text-sm text-slate-400">Posted {timeAgo(job.created_at)}</span>
            <div className="flex gap-2">
              {job.apply_email && (
                <a
                  href={`mailto:${job.apply_email}?subject=Application: ${encodeURIComponent(job.title)}`}
                  className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50"
                >
                  <Mail className="h-4 w-4" />
                  Email
                </a>
              )}
              {job.apply_url && (
                <a
                  href={job.apply_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-2 text-sm font-medium text-white transition-all hover:bg-slate-800 hover:shadow-lg hover:shadow-slate-900/20 active:scale-95"
                >
                  Apply now
                  <ExternalLink className="h-4 w-4" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoTile({
  icon,
  label,
  value,
  capitalize,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  capitalize?: boolean;
}) {
  return (
    <div className="rounded-xl border border-slate-100 bg-slate-50/50 px-3 py-2.5">
      <div className="flex items-center gap-1.5 text-xs font-medium text-slate-400">
        {icon}
        {label}
      </div>
      <p
        className={`mt-1 text-sm font-semibold text-slate-800 ${capitalize ? 'capitalize' : ''}`}
      >
        {value}
      </p>
    </div>
  );
}
