# RequireClear API

FastAPI service for the RequireClear application.

## Environment

Copy `.env.example` to `.env` and configure PostgreSQL plus Gemini:

```env
DATABASE_URL=postgresql+psycopg://postgres:YOUR_PASSWORD@localhost:5432/requireclear
AI_PROVIDER=gemini
GEMINI_API_KEY=
GEMINI_MODEL=gemini-3.7-flash
CORS_ORIGINS=http://localhost:5173
```

## Run

```bash
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

## Routes

- `GET /api/health`
- `GET /api/requirements`
- `GET /api/requirements/{id}`
- `GET /api/requirements/by-ref/{ref_id}`
- `GET /api/requirements/{id}/analysis`
- `GET /api/requirements/by-ref/{ref_id}/analysis`
- `POST /api/requirements`
- `POST /api/requirements/analyze`
- `GET /api/stories`
- `GET /api/stories/{id}`
- `GET /api/traceability`
- `GET /api/analytics/summary`
- `GET /api/analytics/modules`

The first startup seeds the database with the RequireClear demo dataset if it is empty. Existing data is never overwritten by startup seeding.
