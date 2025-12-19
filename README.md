# Project1

This repository contains a simple MERN-style demo split into `backend/` and `frontend/`.

Quick start

1. Backend

- Install dependencies and start the backend (requires a `.env` with `MONGO_URI`):

```bash
cd backend
npm install
# start on default port 5000 (if available)
node server.js
# or start on a different port
PORT=5001 node server.js
```

2. Frontend

- Start the frontend (Vite):

```bash
cd frontend
npm install
npm run dev
# or use the convenience entrypoint the repo provides
node server.js
```

Notes

- The frontend expects the API at `http://localhost:5000` by default. You can set a different API base later using an env var.
- Images uploaded by the backend are served from `/uploads` and the frontend will attempt to resolve them from the backend host.

Files of interest

- `backend/server.js` — starts the Express server and connects to MongoDB
- `backend/routes/` — API route handlers (clients, projects, contacts, subscribers)
- `frontend/src/pages/client/Client.jsx` — client testimonial UI (now fetches from the backend)

If you want, I can also:
- Rename the default branch to `main` and set a global default for new repos
- Add a `.gitignore` or populate it with Node-specific ignores
- Add a `.env.example` for both `frontend` and `backend`
