# Deployment Guide

## 1. Prerequisites

- A GitHub repository for the project
- A Vercel account
- A Supabase project with the public URL and anon key
- Node.js 20 or later

## 2. Local setup

```bash
npm install
cp .env.example .env
```

Fill the environment variables in `.env`:

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

Run the app locally:

```bash
npm run dev
```

## 3. GitHub Actions CI/CD

The workflow in [.github/workflows/ci-cd.yml](../.github/workflows/ci-cd.yml) runs on pushes and pull requests to `main`.

It performs:

- `npm ci`
- `npm run lint`
- `npm run typecheck`
- `npm run build`

On pushes to `main`, it also deploys the built app to Vercel.

## 4. Required GitHub secrets

Add these secrets in GitHub under Settings → Secrets and variables → Actions:

- `VERCEL_TOKEN`
- `VERCEL_ORG_ID`
- `VERCEL_PROJECT_ID`
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

## 5. Vercel setup

1. Import the GitHub repository in Vercel.
2. Run `vercel link` locally to generate `.vercel/orgId` and `.vercel/projectId`.
3. Add the same environment variables in the Vercel project settings.
4. Push to `main` to trigger deployment automatically.
