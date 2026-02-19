# Nexus — Portfolio Dashboard

A full-stack project dashboard built for portfolio showcase. Track projects, progress, and stats with a modern dark UI.

## Stack

- **Frontend:** React 18, Vite, Tailwind CSS
- **Backend:** Node.js, Express
- **Database:** SQLite (better-sqlite3)

## Features

- Dashboard with stats (total, active, completed projects, average progress)
- CRUD projects (create, read, update, delete)
- Progress bar with quick +25% click
- Status: Active, Planned, Completed
- Priority and due dates
- Responsive, accessible UI with custom fonts (Syne, DM Sans) and animations

## Quick Start

### 1. Install dependencies

```bash
# Backend
cd server && npm install

# Frontend
cd client && npm install
```

### 2. Run the app

**Terminal 1 — API (port 3001):**
```bash
cd server && npm run dev
```

**Terminal 2 — Frontend (port 5173):**
```bash
cd client && npm run dev
```

Open [http://localhost:5173](http://localhost:5173). The client proxies `/api` to the backend.

### Production build

```bash
cd client && npm run build
cd ../server && npm start
```

Serve the `client/dist` folder with any static host and keep the API on port 3001 (or set `PORT`).

## API

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check |
| GET | `/api/stats` | Dashboard statistics |
| GET | `/api/projects` | List all projects |
| GET | `/api/projects/:id` | Get one project with activities |
| POST | `/api/projects` | Create project |
| PATCH | `/api/projects/:id` | Update project |
| DELETE | `/api/projects/:id` | Delete project |

## Project structure

```
portfolio-dashboard/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/
│   │   ├── api.js
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── ...
├── server/                 # Express API
│   ├── routes/
│   ├── db.js
│   └── index.js
└── README.md
```

---

Built for portfolio demonstration — full-stack, professional, and aesthetic.
