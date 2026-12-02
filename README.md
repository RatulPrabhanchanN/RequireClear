# RequireClear — Requirements Intelligence Workspace

RequireClear turns messy software requirements into engineering-ready specifications. It combines quality scoring, ambiguity detection, recommendations, user stories, acceptance criteria, analytics, and traceability in one dark premium SaaS workspace.

## Product surface

- Landing page with restrained animated gradient and premium product preview
- Analyze workspace for PDF, DOCX, TXT and Markdown intake
- Dashboard with live KPIs and quality signals
- Requirements list with search, filters, sorting and hover quick-actions (open/delete)
- AI requirement analysis with grounded Gemini output plus a deterministic local fallback when Gemini is unavailable
- Generated user stories and Gherkin-style acceptance criteria
- Requirement → story → verification traceability
- Analytics by quality, issue category and module
- New requirement intake and automatic first analysis
- Global search (`/`)
- Error boundary and request timeouts for graceful failure

## UI direction

The interface follows a Linear × Vercel × modern AI developer-tool direction: dark surfaces, restrained blue/violet accents, thin borders, subtle glass, depth, and motion used to communicate state rather than decorate it.

The component language is compatible with Kokonut UI / shadcn-style composition, the visualization treatment follows Bklit-style data visualization, and the hero uses CSS-native ambient gradient motion so the app stays lightweight and deployment-safe.

## Stack

- React 18 + TypeScript + Vite + Tailwind CSS
- FastAPI + SQLAlchemy
- PostgreSQL (SQLite fallback)
- Google Gemini structured JSON analysis
- CSS-native motion/depth with progressive enhancement

The project can adopt `motion` directly if you want the optional Motion.dev package in a network-enabled build environment. The current source deliberately avoids making the production build depend on a third-party animation runtime.

## Local setup

### Frontend

```bash
npm install
npm run dev
```

### Backend

```bash
cd backend
python -m venv .venv
.venv\\Scripts\\activate
pip install -r requirements.txt
copy .env.example .env
uvicorn app.main:app --reload --port 8000
```

Use PostgreSQL in `backend/.env`:

```env
DATABASE_URL=postgresql+psycopg://postgres:YOUR_PASSWORD@localhost:5432/requireclear
AI_PROVIDER=gemini
GEMINI_API_KEY=your_key
GEMINI_MODEL=gemini-2.5-flash
CORS_ORIGINS=http://localhost:5173
```

Never commit `.env` or API keys.

## Production

The repository includes a multi-stage `Dockerfile` that builds the React application and serves the resulting static files from FastAPI. This makes the app suitable for a single Docker web service plus a managed PostgreSQL database.

Required production environment variables:

```env
DATABASE_URL=...
AI_PROVIDER=gemini
GEMINI_API_KEY=...
GEMINI_MODEL=gemini-2.5-flash
CORS_ORIGINS=https://your-domain.example
```

The same-origin Docker deployment does not need `VITE_API_BASE_URL`; the frontend defaults to `/api`.

Health check:

```text
GET /api/health
```

## Deployment checklist

1. Push the project to GitHub.
2. Create a managed PostgreSQL database.
3. Deploy the repository as a Docker web service.
4. Add the production environment variables.
5. Verify `/api/health`.
6. Verify the landing page and Analyze flow.
7. Upload a small TXT/MD document.
8. Run AI analysis and verify the result.
9. Open Dashboard, Traceability and Analytics.

Do not deploy `backend/.env`, `.venv`, `node_modules`, `dist`, or local database files.


## Troubleshooting

If the frontend shows `ECONNREFUSED` for `/api/*`, start FastAPI in a second terminal:

```powershell
cd backend
.\.venv\Scripts\Activate.ps1
uvicorn app.main:app --reload
```

If a requirement is no longer wanted, open **Requirements** and hover its row. The quick-actions appear on the right; the trash icon permanently deletes the requirement and its stored analysis.

Requirement analysis resolves the real PostgreSQL requirement ID, so newly created or manually added requirements no longer open the `Requirement not found` state caused by the old demo-ID mapping.

### Offline-safe development mode
RequireClear includes a browser-local quality engine as a safety net. If the API or Gemini is temporarily unavailable, requirements can still be added, analyzed, updated and deleted in the current browser using localStorage. When the API is available, PostgreSQL remains the source of truth and local-only records are merged into the workspace.
