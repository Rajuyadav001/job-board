export type LocationType = 'remote' | 'hybrid' | 'onsite';
export type JobType = 'full-time' | 'part-time' | 'contract' | 'internship';

export interface Job {
  id: string;
  title: string;
  company: string;
  company_logo: string | null;
  location: string;
  location_type: LocationType;
  job_type: JobType;
  category: string;
  salary_min: number | null;
  salary_max: number | null;
  description: string;
  apply_url: string | null;
  apply_email: string | null;
  featured: boolean;
  views: number;
  created_at: string;
}

export type JobInput = Omit<Job, 'id' | 'views' | 'created_at'>;

export const CATEGORIES = [
  'Engineering',
  'Design',
  'Product',
  'Marketing',
  'Data',
  'Sales',
  'Operations',
  'Customer Success',
  'Finance',
  'Human Resources',
] as const;

export const LOCATION_TYPES: LocationType[] = ['remote', 'hybrid', 'onsite'];
export const JOB_TYPES: JobType[] = ['full-time', 'part-time', 'contract', 'internship'];
