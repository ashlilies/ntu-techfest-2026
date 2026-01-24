# Copilot Instructions for NTU TechFest 2026 Team 84

## Project Overview
This is a full-stack job search optimization application built with:
- **Backend**: FastAPI (Python) with PostgreSQL, JWT authentication, OpenAI integration
- **Frontend**: React + TypeScript with Vite, Redux Toolkit, Material-UI, Radix UI components
- **Core Purpose**: Help users find jobs by matching their resume/skills against job listings and providing compatibility scoring

## Architecture Overview

### Backend Structure
- **Routers** (`backend/app/routers/`): FastAPI endpoints organized by domain
  - `auth.py`: Authentication endpoints (login, token refresh)
  - `job.py`: Public job search endpoints
  - `admin/job.py`, `admin/administration.py`: Admin-only endpoints
- **Services** (`backend/app/services/`): Business logic
  - `auth.py`: JWT token generation, user authentication, role-based access control
  - `job.py`: Job management logic
  - `oai.py`: OpenAI integration for resume/job matching (see note below)
- **Models** (`backend/app/models/`):
  - `generated/generated_models.py`: SQLAlchemy ORM models auto-generated from PostgreSQL schema
  - `custom_models.py`: Manual model overrides (currently empty but reserved for customization)
- **Config** (`backend/app/config/`):
  - `db.py`: SQLAlchemy setup with scoped sessions for dependency injection
  - `periodic_cleanup.py`: Background cleanup tasks (runs on app startup)
- **Utilities** (`backend/app/utils/`):
  - `base_model.py`: Custom Pydantic BaseModel with camelCase alias generator, forbid extra fields
  - `get_user_roles.py`, `date.py`, `decimal_utils.py`, etc.: Reusable utilities

### Frontend Architecture
- **API Integration**: Generated RTK Query APIs in `frontend/src/api/`
  - Base API: `emptyApi.ts` with auto-token refresh (401 handling)
  - Domain APIs: `jobApi.ts`, `authApi.ts`, `adminJobApi.ts` (auto-generated from OpenAPI)
- **State Management**: Redux Toolkit (`frontend/src/store/`)
  - `authSlice.ts`: Auth state (accessToken, refreshToken)
- **Components** (`frontend/src/app/components/`):
  - Functional React components with Material-UI + Radix UI
  - Examples: `JobCard`, `YourProfile`, `ProgressTracker`, `VennDiagram`
- **Build**: Vite with React plugin, Tailwind CSS integration

## Critical Workflows

### Backend Development
1. **Start Backend**: `cd backend && uvicorn app.main:app --reload --host 0.0.0.0 --port 8000`
2. **Database Model Updates**: 
   - Modify PostgreSQL schema, then run `./generate_models.sh` to auto-generate SQLAlchemy models
   - Manual customizations go in `backend/app/models/custom_models.py`
3. **API Docs**: Swagger UI at `http://localhost:8000/docs` (auto-generated from FastAPI)
4. **Environment**: Set `DB_CONNECTION_STRING`, `JWT_SECRET_KEY`, `JWT_HS_ALGO`, `JWT_ACCESS_TOKEN_EXPIRE_MINUTES`, `JWT_REFRESH_TOKEN_EXPIRE_DAYS`, `OPENAI_API_KEY` in `.env`

### Frontend Development
1. **Start Frontend**: `cd frontend && npm run dev` (defaults to port 5173)
2. **Build**: `npm run build` (outputs to `dist/`)
3. **API Integration**: APIs are pre-generated from OpenAPI spec → use hooks like `useGetJobsJobJobsGetQuery()`
4. **Environment**: Set `VITE_API_BASE_URL` for custom backend URL (defaults to `http://localhost:8000`)

### Database Schema
- PostgreSQL with separate auth schema (`auth.*` tables) and public schema
- Tables include: `user`, `role`, `user_role`, `job`, `job_requirements`, `employment_type`, `application`, `user_job_scoring`
- Run migrations manually or regenerate models after schema changes

## Key Patterns & Conventions

### Authentication & Authorization
- **JWT Tokens**: Access token (short-lived) + Refresh token (long-lived)
- **Dependencies**: Use `get_current_user()` from `services/auth.py` as FastAPI dependency
- **Role-based Access**: Retrieved via `get_user_roles(user_id, db)` utility
- Example: `@router.get("/admin/dashboard")` → protected with role check

### Pydantic Models (DTOs)
- **Custom BaseModel**: All API schemas inherit from `BaseModel` in `utils/base_model.py`
  - Automatically converts snake_case ↔ camelCase (e.g., `salary_lower` → `salaryLower` in JSON)
  - Forbids extra fields (`extra="forbid"`)
  - Enables `from_attributes=True` for ORM serialization
- **Example**: `JobSchema` in `routers/job.py` maps to Job ORM model fields

### OpenAI Integration
- **Location**: `backend/app/services/oai.py`
- **Usage**: `get_match_percentage()` compares resume vs job description → returns 0-100 score
- **Note**: Code references deprecated API (`client.responses.create()` with `gpt-5.2` model) — needs update to current OpenAI API
- **Dependency**: `openai==2.15.0` package

### Database Dependency Injection
- **Pattern**: All routes use `db: Session = Depends(get_db)` parameter
- **Session Management**: Auto-cleanup via context manager in `config/db.py`
- **Example**: `router.get("/")(async def get_jobs(db: Session = Depends(get_db)): ...)`

### Frontend API Calls
- **Auto-Generated Hooks**: RTK Query codegen creates hooks from OpenAPI → use directly
  - Example: `useGetJobsJobJobsGetQuery()` calls `GET /job/jobs`
- **Token Refresh**: `emptyApi.ts` automatically handles 401 → refreshes token → retries request
- **State Access**: `useAppSelector(selectAuth)` for auth state from Redux

## Testing & Debugging

### Backend
- **Unit Tests**: Place in `backend/app/tests/`
- **Pytest**: Already in `requirements.txt`
- **Swagger Debugging**: Use Swagger UI at `/docs` to test endpoints interactively

### Frontend
- **No Jest Config**: Project uses Vite; add Jest/Vitest if testing needed
- **DevTools**: Redux DevTools browser extension recommended for state debugging

## Important Notes

### Known Issues
- **OpenAI API**: `oai.py` uses deprecated API syntax (lines 15, 32) — needs refactoring to `client.chat.completions.create()` with current models
- **Database**: Initial schema in `db/202601241333.sql`; updates require manual migration or schema regeneration

### File Organization
- Generated code: `backend/app/models/generated/` (do not edit directly)
- Custom code: `backend/app/models/custom_models.py`, `backend/app/utils/`
- Uploaded files: `backend/app/upload/` (user resume storage)
- Frontend assets: `frontend/src/` (source), `frontend/dist/` (build output)

### Environment Variables
**Backend** (`.env` in `backend/` root):
- `DB_CONNECTION_STRING` (PostgreSQL connection)
- `JWT_SECRET_KEY`, `JWT_HS_ALGO`, `JWT_ACCESS_TOKEN_EXPIRE_MINUTES`, `JWT_REFRESH_TOKEN_EXPIRE_DAYS`
- `OPENAI_API_KEY`

**Frontend** (`.env` in `frontend/` root):
- `VITE_API_BASE_URL` (defaults to `http://localhost:8000`)

### Docker Deployment
- Backend Dockerfile uses Python 3.13-slim, exposes port 8080
- Command: `uvicorn app.main:app --host 0.0.0.0 --port 8080`
- Frontend deployed separately (static build output)
