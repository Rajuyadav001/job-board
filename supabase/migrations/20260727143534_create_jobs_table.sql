/*
# Create jobs table (single-tenant, public jobs board)

1. New Tables
- `jobs`
  - `id` (uuid, primary key)
  - `title` (text, not null) — job title
  - `company` (text, not null) — hiring company name
  - `company_logo` (text, nullable) — optional URL to company logo
  - `location` (text, not null) — job location (city, remote, etc.)
  - `location_type` (text, not null) — 'remote', 'hybrid', or 'onsite'
  - `job_type` (text, not null) — 'full-time', 'part-time', 'contract', 'internship'
  - `category` (text, not null) — job category e.g. Engineering, Design, Marketing
  - `salary_min` (integer, nullable) — optional minimum salary
  - `salary_max` (integer, nullable) — optional maximum salary
  - `description` (text, not null) — full job description
  - `apply_url` (text, nullable) — external link to apply
  - `apply_email` (text, nullable) — email to send applications
  - `featured` (boolean, default false) — whether the job is featured
  - `views` (integer, default 0) — view counter
  - `created_at` (timestamptz, default now())
2. Security
- Enable RLS on `jobs`.
- Allow anon + authenticated to SELECT (public job board, anyone can browse).
- Allow anon + authenticated to INSERT (anyone can post a job).
- Allow anon + authenticated to UPDATE (increment views, edit postings).
- Allow anon + authenticated to DELETE (remove postings).
3. Indexes
- Index on `created_at` (descending) for listing newest first.
- Index on `category` for filtering.
- Index on `job_type` for filtering.
- Index on `location_type` for filtering.
*/

CREATE TABLE IF NOT EXISTS jobs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  company text NOT NULL,
  company_logo text,
  location text NOT NULL,
  location_type text NOT NULL DEFAULT 'onsite',
  job_type text NOT NULL DEFAULT 'full-time',
  category text NOT NULL DEFAULT 'Engineering',
  salary_min integer,
  salary_max integer,
  description text NOT NULL,
  apply_url text,
  apply_email text,
  featured boolean NOT NULL DEFAULT false,
  views integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE jobs ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_jobs" ON jobs;
CREATE POLICY "anon_select_jobs" ON jobs FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_jobs" ON jobs;
CREATE POLICY "anon_insert_jobs" ON jobs FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_jobs" ON jobs;
CREATE POLICY "anon_update_jobs" ON jobs FOR UPDATE
  TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_jobs" ON jobs;
CREATE POLICY "anon_delete_jobs" ON jobs FOR DELETE
  TO anon, authenticated USING (true);

CREATE INDEX IF NOT EXISTS idx_jobs_created_at ON jobs (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_jobs_category ON jobs (category);
CREATE INDEX IF NOT EXISTS idx_jobs_job_type ON jobs (job_type);
CREATE INDEX IF NOT EXISTS idx_jobs_location_type ON jobs (location_type);
