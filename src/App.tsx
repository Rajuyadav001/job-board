import { useCallback, useEffect, useMemo, useState } from 'react';
import { Briefcase, Loader2, AlertCircle, Sparkles } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import type { Job, JobInput } from '@/types/job';
import { Header } from '@/components/Header';
import { FilterBar, type Filters } from '@/components/FilterBar';
import { JobCard } from '@/components/JobCard';
import { JobDetailModal } from '@/components/JobDetailModal';
import { PostJobModal } from '@/components/PostJobModal';

export default function App() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [showPostJob, setShowPostJob] = useState(false);

  const [filters, setFilters] = useState<Filters>({
    query: '',
    category: 'all',
    job_type: 'all',
    location_type: 'all',
  });

  const fetchJobs = useCallback(async () => {
    setLoading(true);
    setError(null);
    const { data, error } = await supabase
      .from('jobs')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) {
      setError('Could not load jobs. Please try again.');
    } else {
      setJobs(data ?? []);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchJobs();
  }, [fetchJobs]);

  const filtered = useMemo(() => {
    return jobs.filter((job) => {
      const q = filters.query.trim().toLowerCase();
      if (q) {
        const haystack = `${job.title} ${job.company} ${job.description} ${job.category}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      if (filters.category !== 'all' && job.category !== filters.category) return false;
      if (filters.job_type !== 'all' && job.job_type !== filters.job_type) return false;
      if (filters.location_type !== 'all' && job.location_type !== filters.location_type) return false;
      return true;
    });
  }, [jobs, filters]);

  const featured = filtered.filter((j) => j.featured);
  const rest = filtered.filter((j) => !j.featured);

  const openJob = useCallback(
    async (job: Job) => {
      setSelectedJob(job);
      const { error } = await supabase
        .from('jobs')
        .update({ views: job.views + 1 })
        .eq('id', job.id);
      if (!error) {
        setJobs((prev) =>
          prev.map((j) => (j.id === job.id ? { ...j, views: j.views + 1 } : j)),
        );
      }
    },
    [],
  );

  const handlePostJob = useCallback(
    async (input: JobInput) => {
      const { data, error } = await supabase
        .from('jobs')
        .insert({ ...input, featured: false })
        .select()
        .single();
      if (error) throw new Error(error.message);
      setJobs((prev) => [data as Job, ...prev]);
    },
    [],
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Header onPostJob={() => setShowPostJob(true)} />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-white">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-slate-50 to-white" />
        <div
          className="absolute -top-24 left-1/2 -z-10 h-72 w-[36rem] -translate-x-1/2 rounded-full opacity-30 blur-3xl"
          style={{ background: 'radial-gradient(circle, #cbd5e1, transparent 70%)' }}
        />
        <div className="mx-auto max-w-6xl px-4 py-16 text-center sm:px-6 sm:py-20">
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-600 shadow-sm">
            <Sparkles className="h-3.5 w-3.5 text-amber-500" />
            Find your next opportunity
          </div>
          <h1 className="mx-auto mt-5 max-w-3xl text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            The job board for the modern workforce
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-slate-500">
            Browse open roles from world-class companies, or post a listing and
            reach thousands of qualified candidates.
          </p>
        </div>
      </section>

      {/* Main */}
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
        <FilterBar filters={filters} onChange={setFilters} resultCount={filtered.length} />

        {loading ? (
          <div className="flex flex-col items-center justify-center py-24 text-slate-400">
            <Loader2 className="h-8 w-8 animate-spin" />
            <p className="mt-3 text-sm">Loading jobs...</p>
          </div>
        ) : error ? (
          <div className="flex flex-col items-center justify-center py-24">
            <AlertCircle className="h-10 w-10 text-rose-400" />
            <p className="mt-3 text-sm font-medium text-slate-600">{error}</p>
            <button
              onClick={fetchJobs}
              className="mt-4 rounded-full bg-slate-900 px-5 py-2 text-sm font-medium text-white hover:bg-slate-800"
            >
              Try again
            </button>
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100">
              <Briefcase className="h-8 w-8 text-slate-400" />
            </div>
            <h3 className="mt-4 text-lg font-semibold text-slate-700">No jobs found</h3>
            <p className="mt-1 text-sm text-slate-500">
              Try adjusting your search or filters.
            </p>
          </div>
        ) : (
          <div className="mt-8 space-y-10">
            {featured.length > 0 && (
              <section>
                <h2 className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-slate-500">
                  <Sparkles className="h-4 w-4 text-amber-500" />
                  Featured
                </h2>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {featured.map((job) => (
                    <JobCard key={job.id} job={job} onClick={() => openJob(job)} />
                  ))}
                </div>
              </section>
            )}

            {rest.length > 0 && (
              <section>
                {featured.length > 0 && (
                  <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide text-slate-500">
                    All jobs
                  </h2>
                )}
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  {rest.map((job) => (
                    <JobCard key={job.id} job={job} onClick={() => openJob(job)} />
                  ))}
                </div>
              </section>
            )}
          </div>
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-8 text-sm text-slate-400 sm:flex-row sm:px-6">
          <span>&copy; {new Date().getFullYear()} Jobboard. Built with Bolt.</span>
          <span>Powered by Supabase &amp; Vercel</span>
        </div>
      </footer>

      <JobDetailModal job={selectedJob} onClose={() => setSelectedJob(null)} />
      {showPostJob && (
        <PostJobModal onClose={() => setShowPostJob(false)} onSubmit={handlePostJob} />
      )}
    </div>
  );
}
