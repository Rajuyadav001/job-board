import { Briefcase, Plus } from 'lucide-react';

interface HeaderProps {
  onPostJob: () => void;
}

export function Header({ onPostJob }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/80 backdrop-blur-lg">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="/" className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 text-white">
            <Briefcase className="h-5 w-5" />
          </div>
          <span className="text-lg font-semibold tracking-tight text-slate-900">
            Jobboard
          </span>
        </a>
        <button
          onClick={onPostJob}
          className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-4 py-2 text-sm font-medium text-white transition-all hover:bg-slate-800 hover:shadow-lg hover:shadow-slate-900/20 active:scale-95"
        >
          <Plus className="h-4 w-4" />
          <span className="hidden sm:inline">Post a job</span>
        </button>
      </div>
    </header>
  );
}
