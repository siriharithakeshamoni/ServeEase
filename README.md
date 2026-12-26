# ServeEase – Local Service Booking Platform

```
serveease/
├── frontend/   React + Vite + Tailwind app (UI)
└── backend/    Node + Express + Prisma API (PostgreSQL)
```

**Current status: Phase 1 complete (foundation).** The frontend still uses its demo login and sample data.
The backend has the project structure, the full database schema, a seed script and a health check.
Real authentication arrives in Phase 2.

## Requirements
Node.js 18+ and a PostgreSQL database (local install, or a hosted one such as Neon).

## 1. Backend setup (run these inside the `backend` folder)
```
copy .env.example .env          (Mac/Linux: cp .env.example .env)
```
Open `.env` and set `DATABASE_URL` (your database password/host) and a strong `ADMIN_PASSWORD` (10+ characters).
Create an empty database named `serveease` first if you use a local PostgreSQL.

```
npm install          (also generates the Prisma client)
npm run db:init      (creates all tables + booking safety rules; run ONCE)
npm run db:seed      (adds the 6 service categories and the admin account)
npm run dev          (API on http://localhost:5000)
```
Check it works: open http://localhost:5000/api/health — it should show `"database": "connected"`.

Later schema changes use `npm run db:migrate`. Run the tests with `npm test`.

## 2. Frontend setup (inside the `frontend` folder)
```
npm install
npm run dev          (http://localhost:5173)
```
The Vite dev server forwards `/api` requests to the backend on port 5000.

## Demo login (frontend, until Phase 2)
customer@serveease.demo / Customer@123 · provider@serveease.demo / Provider@123 · admin@serveease.demo / Admin@123

## Never commit
`backend/.env` holds your database password. It is already listed in `.gitignore`.
