# Cravely — Find Your Food. Find Your People.

Cravely is a campus-first social food discovery and community platform built for college students. It brings together **CraveMap** (interactive Leaflet + OpenStreetMap campus discovery), **Food Communities**, **Social Food Feed**, **Campus Celebrations**, **Smart Group Food Planner**, and **Food Discovery & Ordering**.

---

## Tech Stack

- **Frontend:** React 19, Vite 8, Tailwind CSS v4, React Router DOM, Lucide React, Framer Motion, Recharts
- **Interactive Map:** Leaflet + React Leaflet + OpenStreetMap (`https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png`, no API key required)
- **Backend & Database:** Supabase PostgreSQL, Row Level Security (RLS), and modular service layer (`src/services/*`)

---

## Local Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   Copy `.env.example` to `.env` and add your Supabase project URL and public anon key:
   ```env
   VITE_SUPABASE_URL=https://your-project-ref.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-public-key
   ```
   > **Security note:** Never use `service_role` keys or database passwords in frontend code. `.env` is ignored by Git via `.gitignore`.

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Verify production build & lint:**
   ```bash
   npm run build
   npm run lint
   ```

---

## Supabase Database Setup

1. Open your Supabase project's **SQL Editor**.
2. Run [`supabase/migrations/20261221_001_cravely_schema.sql`](supabase/migrations/20261221_001_cravely_schema.sql) (or [`supabase/schema.sql`](supabase/schema.sql)) to create all tables, indexes, triggers, and Row Level Security (RLS) policies.
3. Run [`supabase/seed/20261221_002_seed_data.sql`](supabase/seed/20261221_002_seed_data.sql) to safely seed communities, restaurants, offers, campus places (Sri Eshwar College of Engineering, Coimbatore), and celebrations (`ON CONFLICT DO NOTHING`).
4. Verify the frontend connection using `testSupabaseConnection()` from `src/services/supabaseConnectionService.js`.

---

## Vercel Deployment

1. Push the repository to GitHub.
2. Import the project in **Vercel** (Framework Preset: **Vite**).
3. Add the environment variables in Vercel Project Settings:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
4. [`vercel.json`](vercel.json) is already configured with SPA fallback rewrites so all React Router routes resolve cleanly on refresh.
5. Deploy.
