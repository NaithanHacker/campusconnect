# Campus Connect

Campus Connect is a student marketplace, campus lost-and-found portal, feedback board, and peer messaging app built with React, Vite, Express, and PostgreSQL.

## Project structure

```text
Campus Connector/
├── frontend/       # React application and Vite configuration
├── backend/        # Express API, PostgreSQL access, and routes
├── .env.example    # Shared local environment variable example
├── package.json    # npm workspaces and root commands
└── render.yaml     # Render deployment configuration
```

## Local development

Install dependencies from the project root:

```bash
npm install
```

Copy `.env.example` to `.env`. `DATABASE_URL` is optional; without it, the backend uses its in-memory fallback.

Start the backend and frontend in separate terminals:

```bash
npm run dev:backend
```

```bash
npm run dev:frontend
```

The API runs at `http://localhost:5000` and Vite at `http://localhost:5173`. Vite proxies `/api` requests to Express during development. For a production build, run `npm run build`; the Express server serves `frontend/dist` when it exists.

## Deployment

The included Render Blueprint builds the frontend workspace and starts the backend workspace. Configure `DATABASE_URL` with the managed PostgreSQL connection string; `PORT` is supplied by Render.
