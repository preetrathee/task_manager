# ProofHub

A Jira-like project management platform built with FastAPI, MongoDB, and React.

## Stack
- Backend: FastAPI + Beanie ODM + MongoDB + JWT auth + WebSockets
- Frontend: React + TypeScript + Vite + Tailwind + React Query
- Infra: Docker + docker-compose

## Local development

### 1) Environment

Backend:
```
cp backend/.env.example backend/.env
```

Frontend:
```
cp frontend/.env.example frontend/.env
```

### 2) Run with Docker
```
docker compose up --build
```

Backend: `http://localhost:8000`
Frontend: `http://localhost:5173`

### 3) Seed data
```
docker compose exec backend python -m scripts.seed
```

Seed login:
- email: `admin@proofhub.dev`
- password: `password123`

## Running locally without Docker

Backend:
```
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

Frontend:
```
cd frontend
npm install
npm run dev
```

## Tests

Backend:
```
cd backend
pytest
```

Frontend:
```
cd frontend
npm run test
```

## API quick check
- Health: `GET /api/v1/health`
- Auth: `POST /api/v1/auth/login`
- Workspaces: `GET /api/v1/workspaces`
- Projects: `GET /api/v1/projects?workspace_id=...`
- Boards: `GET /api/v1/boards?project_id=...`
- Issues: `GET /api/v1/issues?project_id=...`

## WebSockets
Project-scoped updates:
```
ws://localhost:8000/ws/projects/{project_id}?token=JWT
```

Events:
- `issue.created`
- `issue.updated`
- `comment.created`
