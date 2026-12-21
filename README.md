# Cravely — Find Your Food. Find Your People.

Cravely is a campus-first social food discovery and community platform built for college students, organized with a separate **frontend** (for Vercel) and **backend** (for Render).

---

## Project Structure

```text
├── frontend/          # React + Vite app (Deploy to Vercel)
├── backend/           # Express API server (Deploy to Render)
└── supabase/          # PostgreSQL schema, migrations & seed SQL
```

---

## Local Development

### 1. Frontend (`frontend/`)
```bash
cd frontend
npm install
cp .env.example .env   # Fill in VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY
npm run dev
```

### 2. Backend (`backend/`)
```bash
cd backend
npm install
cp .env.example .env   # Fill in SUPABASE_URL, SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY
npm run dev
```

---

## Supabase Database Setup

1. Open your Supabase project's **SQL Editor**.
2. Run `supabase/migrations/20261221_001_cravely_schema.sql`.
3. Run `supabase/seed/20261221_002_seed_data.sql`.

---

## Deployment

### Frontend on Vercel
1. Import this repository in **Vercel**.
2. Set **Root Directory** to `frontend`.
3. Framework Preset: **Vite** (`npm run build`, output `dist`).
4. Add Environment Variables:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
   - `VITE_API_URL` *(your Render backend URL, optional)*
5. Deploy (`frontend/vercel.json` handles SPA routing).

### Backend on Render
1. Create a **New Web Service** in **Render** (or use `backend/render.yaml`).
2. Set **Root Directory** to `backend`.
3. Build Command: `npm install`
4. Start Command: `npm start`
5. Health Check Path: `/api/health`
6. Add Environment Variables:
   - `FRONTEND_URL` *(your Vercel frontend URL)*
   - `SUPABASE_URL`
   - `SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
