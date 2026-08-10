# Budget Tracker

A modern monorepo for tracking personal budgets across web and mobile, with a shared NestJS backend and TypeScript types ready for AI-powered budget predictions.

## Architecture

```
/
├── backend/     NestJS REST API + MongoDB
├── webApp/      Next.js (App Router) + Material UI
├── mobileApp/   React Native (Expo)
├── shared/      Shared TypeScript interfaces and DTOs
└── .github/     Path-based CI workflows
```

## Prerequisites

- Node.js 20+
- npm 10+
- MongoDB (local or Atlas)

## Quick Start

```bash
# Install all workspace dependencies
npm install

# Copy backend environment variables
cp backend/.env.example backend/.env

# Start all apps concurrently
npm run dev
```

| App       | URL / Command              |
|-----------|----------------------------|
| Backend   | http://localhost:3001      |
| Web App   | http://localhost:3000      |
| Mobile    | Expo DevTools (scan QR)    |

## Workspace Scripts

| Script            | Description                          |
|-------------------|--------------------------------------|
| `npm run dev`     | Run backend, web, and mobile together |
| `npm run dev:backend` | Backend only                     |
| `npm run dev:web`     | Web app only                     |
| `npm run dev:mobile`  | Mobile app only                  |
| `npm run build`   | Build shared, backend, and web       |
| `npm run lint`    | Lint all packages                    |
| `npm run typecheck` | TypeScript check all packages      |

## API Endpoints

| Method | Path                        | Description              |
|--------|-----------------------------|--------------------------|
| GET    | `/api/transactions`         | List all transactions    |
| POST   | `/api/transactions`         | Create a transaction     |
| GET    | `/api/transactions/:id`     | Get a transaction        |
| PATCH  | `/api/transactions/:id`     | Update a transaction     |
| DELETE | `/api/transactions/:id`     | Delete a transaction     |
| GET    | `/api/prediction`           | AI budget prediction (stub) |

## CI/CD

GitHub Actions workflows trigger only on path changes:

- `backend-ci.yml` — `backend/**`, `shared/**`
- `web-ci.yml` — `webApp/**`, `shared/**`
- `mobile-ci.yml` — `mobileApp/**`, `shared/**`

## AI Integration (Future)

The `BudgetPrediction` module and `AIInsights` shared interface are scaffolded for future ML model integration. See `backend/src/budget-prediction/` for the placeholder endpoint.
