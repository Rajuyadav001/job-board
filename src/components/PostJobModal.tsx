import { useEffect, useState } from 'react';
import { X, Loader2, CheckCircle2 } from 'lucide-react';
import type { JobInput, JobType, LocationType } from '@/types/job';
import { CATEGORIES, JOB_TYPES, LOCATION_TYPES } from '@/types/job';

interface PostJobModalProps {
  onClose: () => void;
  onSubmit: (job: JobInput) => Promise<void>;
}

export function PostJobModal({ onClose, onSubmit }: PostJobModalProps) {
  const [form, setForm] = useState<JobInput>({
    title: '',
    company: '',
    company_logo: null,
    location: '',
    location_type: 'onsite',
    job_type: 'full-time',
    category: 'Engineering',
    salary_min: null,
    salary_max: null,
    description: '',
    apply_url: null,
    apply_email: null,
    featured: false,
  });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  const update = <K extends keyof JobInput>(key: K, value: JobInput[K]) => {
    setForm((f) => ({ ...f, [key]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title || !form.company || !form.location || !form.description) {
      setError('Please fill in all required fields.');
      return;
    }
    setSubmitting(true);
    setError(null);
    try {
      await onSubmit(form);
      setSuccess(true);
      setTimeout(onClose, 1200);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to post job.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center">
      <div
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative z-10 max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl bg-white shadow-2xl sm:rounded-3xl">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-100 bg-white/90 px-6 py-4 backdrop-blur-md">
          <h2 className="text-lg font-semibold text-slate-900">Post a job</h2>
          <button
            onClick={onClose}
            className="rounded-full p-2 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {success ? (
          <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
            <CheckCircle2 className="h-14 w-14 text-emerald-500" />
            <h3 className="mt-4 text-xl font-semibold text-slate-900">Job posted!</h3>
            <p className="mt-1 text-sm text-slate-500">
              Your listing is now live on the board.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5 px-6 py-6">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label="Job title" required>
                <input
                  type="text"
                  value={form.title}
                  onChange={(e) => update('title', e.target.value)}
                  placeholder="Senior Frontend Engineer"
                  className="input"
                  required
                />
              </Field>
              <Field label="Company" required>
                <input
                  type="text"
                  value={form.company}
                  onChange={(e) => update('company', e.target.value)}
                  placeholder="Acme Inc."
                  className="input"
                  required
                />
              </Field>
              <Field label="Location" required>
                <input
                  type="text"
                  value={form.location}
                  onChange={(e) => update('location', e.target.value)}
                  placeholder="San Francisco, CA"
                  className="input"
                  required
                />
              </Field>
              <Field label="Company logo URL (optional)">
                <input
                  type="url"
                  value={form.company_logo ?? ''}
                  onChange={(e) => update('company_logo', e.target.value || null)}
                  placeholder="https://..."
                  className="input"
                />
              </Field>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <Field label="Work mode">
                <select
                  value={form.location_type}
                  onChange={(e) => update('location_type', e.target.value as LocationType)}
                  className="input"
                >
                  {LOCATION_TYPES.map((t) => (
                    <option key={t} value={t} className="capitalize">
                      {t}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Job type">
                <select
                  value={form.job_type}
                  onChange={(e) => update('job_type', e.target.value as JobType)}
                  className="input"
                >
                  {JOB_TYPES.map((t) => (
                    <option key={t} value={t} className="capitalize">
                      {t}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Category">
                <select
                  value={form.category}
                  onChange={(e) => update('category', e.target.value)}
                  className="input"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </Field>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label="Min salary (optional)">
                <input
                  type="number"
                  value={form.salary_min ?? ''}
                  onChange={(e) => update('salary_min', e.target.value ? Number(e.target.value) : null)}
                  placeholder="120000"
                  className="input"
                />
              </Field>
              <Field label="Max salary (optional)">
                <input
                  type="number"
                  value={form.salary_max ?? ''}
                  onChange={(e) => update('salary_max', e.target.value ? Number(e.target.value) : null)}
                  placeholder="160000"
                  className="input"
                />
              </Field>
            </div>

            <Field label="Job description" required>
              <textarea
                value={form.description}
                onChange={(e) => update('description', e.target.value)}
                placeholder="Describe the role, responsibilities, and requirements..."
                rows={5}
                className="input resize-none"
                required
              />
            </Field>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label="Apply URL (optional)">
                <input
                  type="url"
                  value={form.apply_url ?? ''}
                  onChange={(e) => update('apply_url', e.target.value || null)}
                  placeholder="https://..."
                  className="input"
                />
              </Field>
              <Field label="Apply email (optional)">
                <input
                  type="email"
                  value={form.apply_email ?? ''}
                  onChange={(e) => update('apply_email', e.target.value || null)}
                  placeholder="careers@acme.com"
                  className="input"
                />
              </Field>
            </div>

            {error && (
              <div className="rounded-xl bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700 ring-1 ring-rose-200">
                {error}
              </div>
            )}

            <div className="flex justify-end gap-3 border-t border-slate-100 pt-5">
              <button
                type="button"
                onClick={onClose}
                className="rounded-full px-5 py-2.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-2.5 text-sm font-medium text-white transition-all hover:bg-slate-800 hover:shadow-lg hover:shadow-slate-900/20 active:scale-95 disabled:opacity-60"
              >
                {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                {submitting ? 'Posting...' : 'Post job'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-slate-700">
        {label}
        {required && <span className="text-rose-500"> *</span>}
      </span>
      {children}
    </label>
  );
}
