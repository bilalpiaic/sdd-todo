# Copilot Instructions

## Build, test, and lint commands

- Backend setup/dev:
  - `cd backend && uv sync`
  - `cd backend && fastapi dev`
- Backend tests:
  - Full suite: `cd backend && uv run python -m pytest -q`
  - Single test file: `cd backend && uv run python -m pytest -q test_main.py`
  - Single test case: `cd backend && uv run python -m pytest -q test_main.py::test_create_todo`
- Frontend dev/build/lint:
  - `cd frontend && npm run dev`
  - `cd frontend && npm run lint`
  - `cd frontend && npm run build`

## High-level architecture

- This repository is split into two runnable apps:
  - `backend/`: FastAPI service exposing Todo CRUD + summary endpoints.
  - `frontend/`: Next.js App Router UI consuming the backend API.
- Backend (`backend/main.py`):
  - Uses an in-memory store (`todos` list + `todo_counter`) protected by `db_lock`.
  - Defines Pydantic models for create/replace/patch/read shapes and enforces validation (title/description limits).
  - Supports filtering/search/sorting/limit on `GET /todos/` and aggregate counts on `GET /todos/summary`.
  - CORS is restricted to local frontend origins (`localhost:3000`, `127.0.0.1:3000`).
- Frontend (`frontend/src/app/page.tsx`):
  - Client component with local UI state for loading/errors/notices/form/editing/filtering.
  - Calls backend through `fetchJson` helper and `NEXT_PUBLIC_API_BASE_URL` (default `http://127.0.0.1:8000`).
  - Reloads both todo list and summary after mutations.
- Additional frontend route (`frontend/src/app/erp/page.tsx`):
  - Standalone ERP-style dashboard demo using local mock data and reusable UI components.

## Key conventions in this codebase

- Keep backend state changes thread-safe:
  - Mutations and reads touching shared in-memory state use `with db_lock`.
  - Preserve this pattern for any new endpoint interacting with `todos` or `todo_counter`.
- Todo API update semantics are explicit:
  - `PUT /todos/{id}` performs full replacement while preserving `id` and `created_at`.
  - `PATCH /todos/{id}` requires at least one field (`400` if empty payload) and refreshes `updated_at`.
- Backend tests reset global state per test (`setup_function` clears `todos` and resets `todo_counter`); keep this isolation pattern for new tests.
- Frontend code favors direct Tailwind utility classes in components over separate styling abstractions.
- Reusable UI primitives live in `frontend/src/components/ui/*` and are imported via the `@/*` path alias from `tsconfig.json`.
- `frontend/src/app/page.tsx` intentionally suppresses `react-hooks/exhaustive-deps` for the data-loading effect; maintain this behavior unless refactoring the loading flow.
