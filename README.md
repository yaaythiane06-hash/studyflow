# StudyFlow

StudyFlow is a personal study-planning application in development. Its goal is
to help students plan their work, track their study sessions and review their
progress, then use that feedback to adapt their study habits.

## Current status

Early prototype, not a finished application. The current version connects a
React frontend to a FastAPI backend and displays the result of a health check.
A PostgreSQL connection utility is included for future persistence. Study
management, progress tracking and AI features are not implemented yet.

## Technology

- React and Vite — frontend
- Python and FastAPI — REST API
- PostgreSQL, SQLAlchemy and Psycopg — planned persistence

## Run locally

Prerequisites: Python 3.12+, Node.js 22.12+ (or a supported newer LTS release)
and npm. PostgreSQL is optional for the health-check prototype.

Start the backend from the repository root:

```bash
cd backend
python -m venv venv
# macOS / Linux
source venv/bin/activate
# Windows PowerShell alternative: .\venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
python -m uvicorn main:app --reload
```

Open http://127.0.0.1:8000/health to see `{"status":"ok"}`. FastAPI's
interactive API documentation is available at http://127.0.0.1:8000/docs.

In a second terminal, from the repository root:

```bash
cd frontend
npm ci
npm run dev
```

Open http://localhost:5173. The page displays the backend connection status.
Set `VITE_API_URL` in `frontend/.env` only if using a different API address.

To check PostgreSQL separately, create a local database, copy
`backend/.env.example` to `backend/.env`, edit the placeholder credentials,
and run `python database.py` from the backend directory.

## Roadmap

- Manage subjects, topics, tasks and study sessions.
- Track goals and progress and support regular review.
- Explore AI-assisted study features, including document retrieval,
  recommendations and English practice.

These features are planned, not available in the current prototype.
