# FastAPI Todo Backend

## Run locally

```bash
uv sync
fastapi dev
```

The API runs on `http://127.0.0.1:8000`.

## Main endpoints

- `POST /todos/` create a todo
- `GET /todos/` list todos with filters (`status`, `q`, `sort_by`, `order`, `limit`)
- `GET /todos/summary` get totals (`total`, `active`, `completed`)
- `GET /todos/{todo_id}` get one todo
- `PUT /todos/{todo_id}` replace one todo
- `PATCH /todos/{todo_id}` partially update one todo
- `DELETE /todos/{todo_id}` delete one todo

## Tests

```bash
uv run python -m pytest -q
```
