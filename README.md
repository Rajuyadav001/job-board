# Jobboard

A modern, full-featured **jobs board** web application built with React, TypeScript, Supabase, and Vite. Browse open roles from world-class companies, filter by category/type/location, view detailed listings, and post new job openings — all wrapped in a clean, responsive, production-ready interface.

> Built end-to-end with AI on [Bolt](https://bolt.new): app development, CI/CD pipeline, and this documentation.

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Live Demo](#live-demo)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Environment Variables](#environment-variables)
  - [Running Locally](#running-locally)
- [Project Structure](#project-structure)
- [Database](#database)
- [CI/CD Pipeline](#cicd-pipeline)
  - [How It Works](#how-it-works)
  - [Required GitHub Secrets](#required-github-secrets)
  - [Vercel Project Setup](#vercel-project-setup)
- [Deployment](#deployment)
- [Development](#development)
- [License](#license)

---

## Overview

Jobboard connects employers with candidates. Employers can post job listings with full details (title, company, location, salary, description, apply link), and candidates can browse, search, and filter the board. Featured listings are highlighted at the top of the page, and each listing tracks view counts.

The entire project — application code, database schema, CI/CD pipeline, Vercel deployment configuration, and this documentation — was generated using AI assistance.

## Features

- **Job listings** — Browse a clean, card-based grid of open positions.
- **Search** — Full-text search across job titles, companies, and descriptions.
- **Filters** — Narrow results by category, job type, and work mode (remote / hybrid / onsite).
- **Featured listings** — Highlighted roles appear in a dedicated section at the top.
- **Job detail view** — A modal with the full description, compensation, metadata, and apply links.
- **Post a job** — A complete form to submit a new listing, with validation and a success state.
- **View tracking** — Each listing records how many times it has been viewed.
- **Responsive design** — Optimized for mobile, tablet, and desktop.
- **Animations** — Subtle transitions and micro-interactions throughout.

## Tech Stack

| Layer            | Technology                                   |
| ---------------- | -------------------------------------------- |
| Framework        | React 18 + TypeScript                        |
| Build tool       | Vite 5                                       |
| Styling          | Tailwind CSS 3                               |
| Icons            | lucide-react                                 |
| Database / BaaS  | Supabase (Postgres + Row Level Security)      |
| CI/CD            | GitHub Actions                               |
| Hosting          | Vercel                                       |

## Live Demo

Once deployed, the app is available at your Vercel project URL (e.g. `https://jobboard.vercel.app`).

## Getting Started

### Prerequisites

- **Node.js** 20 or later
- An **npm** package manager (ships with Node.js)
- A **Supabase** project (the database and API backend)
- A **GitHub** repository (for version control and CI/CD)
- A **Vercel** account (for hosting)

### Installation

```bash
git clone <your-repo-url>
cd jobboard
npm install
```

### Environment Variables

Create a `.env` file in the project root (it is gitignored and never committed):

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

These values are found in your Supabase project dashboard under **Settings → API**. The `VITE_` prefix is required so Vite exposes them to the browser at build time.

### Running Locally

```bash
npm run dev
```

The dev server starts automatically in this environment. In a standalone clone, open the printed local URL (typically `http://localhost:5173`).

## Project Structure

```
.
├── .github/
│   └── workflows/
│       └── ci-cd.yml          # CI/CD pipeline (lint, type-check, build, deploy)
├── src/
│   ├── components/
│   │   ├── FilterBar.tsx      # Search input + filter dropdowns
│   │   ├── Header.tsx         # Sticky top navigation
│   │   ├── JobCard.tsx        # Individual job listing card
│   │   ├── JobDetailModal.tsx # Full job description modal
│   │   └── PostJobModal.tsx   # Post-a-job form
│   ├── lib/
│   │   ├── format.ts          # Salary + time-ago formatting helpers
│   │   └── supabase.ts        # Supabase client singleton
│   ├── types/
│   │   └── job.ts             # Job types and constants
│   ├── App.tsx                # Root component (state, data fetching, layout)
│   ├── main.tsx               # React entry point
│   └── index.css              # Tailwind + global styles
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.app.json
├── vite.config.ts
└── vercel.json                # Vercel deployment configuration
```

## Database

The app uses a single `jobs` table in Supabase (Postgres). Row Level Security (RLS) is enabled with public read/write policies, since this is an open job board with no sign-in required.

### Schema

| Column           | Type         | Description                          |
| ---------------- | ------------ | ------------------------------------ |
| `id`             | uuid (PK)    | Auto-generated unique ID             |
| `title`          | text         | Job title                            |
| `company`        | text         | Hiring company name                  |
| `company_logo`   | text         | Optional logo URL                    |
| `location`       | text         | City / region / "Remote"             |
| `location_type`  | text         | `remote` / `hybrid` / `onsite`       |
| `job_type`       | text         | `full-time` / `part-time` / etc.     |
| `category`       | text         | Engineering, Design, Marketing, etc. |
| `salary_min`     | integer      | Optional minimum salary             |
| `salary_max`     | integer      | Optional maximum salary              |
| `description`    | text         | Full job description                |
| `apply_url`      | text         | Optional external apply link         |
| `apply_email`    | text         | Optional apply email                 |
| `featured`       | boolean      | Whether the listing is featured      |
| `views`          | integer      | View counter                         |
| `created_at`     | timestamptz  | Creation timestamp                   |

Indexes are created on `created_at`, `category`, `job_type`, and `location_type` for fast filtering.

## CI/CD Pipeline

The pipeline is defined in [`.github/workflows/ci-cd.yml`](.github/workflows/ci-cd.yml) and runs on every push to `main` and every pull request targeting `main`.

### How It Works

**CI job** (runs on every push and PR):
1. Checks out the code.
2. Sets up Node.js 20 with npm cache.
3. Installs dependencies (`npm ci`).
4. Runs the linter (`npm run lint`).
5. Runs the TypeScript type-checker (`npm run typecheck`).
6. Builds the production bundle (`npm run build`).
7. Uploads the build artifact (on `main` only).

**CD job** (runs only on pushes to `main`, after CI passes):
1. Installs the Vercel CLI.
2. Pulls the Vercel project environment.
3. Builds the project with Vercel.
4. Deploys the prebuilt artifacts to Vercel production.
5. Outputs the live deployment URL.

Concurrent runs for the same branch are automatically cancelled so only the latest commit is tested and deployed.

### Required GitHub Secrets

Add these under **Settings → Secrets and variables → Actions** in your GitHub repository:

| Secret                  | Description                                              |
| ----------------------- | -------------------------------------------------------- |
| `VERCEL_TOKEN`          | A Vercel access token (create at vercel.com/account/tokens) |
| `VERCEL_ORG_ID`         | Your Vercel team/user ID (found in `.vercel/orgId` after `vercel link`) |
| `VERCEL_PROJECT_ID`     | The Vercel project ID (found in `.vercel/projectId` after `vercel link`) |
| `VITE_SUPABASE_URL`     | Your Supabase project URL (used during CI build)         |
| `VITE_SUPABASE_ANON_KEY`| Your Supabase anon key (used during CI build)            |

### Vercel Project Setup

1. Import the GitHub repository into Vercel (vercel.com/new).
2. Link the project locally with `vercel link` — this writes `.vercel/orgId` and `.vercel/projectId`.
3. Copy those values into the GitHub secrets above.
4. In the Vercel dashboard, add the same `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` as **Environment Variables** (so production builds have the real values).

## Deployment

Deployment to Vercel is fully automated through the CI/CD pipeline. On every push to `main`:

For a step-by-step GitHub and Vercel deployment guide, see [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).

1. CI validates the code (lint, type-check, build).
2. If CI passes, the CD job deploys the prebuilt bundle to Vercel production.
3. The deployment URL is printed in the GitHub Actions run summary.

You can also deploy manually at any time:

```bash
npm run build
vercel deploy --prod
```

## Development

```bash
npm run dev        # Start the dev server
npm run build      # Production build
npm run lint       # Run ESLint
npm run typecheck  # Run TypeScript type-checking
npm run preview    # Preview the production build locally
```

## License

This project is provided as-is for demonstration and educational purposes.
