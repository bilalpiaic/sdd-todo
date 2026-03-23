from datetime import datetime, timezone
from threading import Lock
from typing import Annotated, Literal

from fastapi import FastAPI, HTTPException, Path, Query
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

app = FastAPI(
    title="Todo App",
    description="A user-friendly Todo application with rich filtering and summaries",
    version="1.0.0",
)


# CORS configuration - allows both local development and Vercel production
import os
allowed_origins = [
    "http://localhost:3000",
    "http://127.0.0.1:3000",
]

# Add Vercel production domain if deployed
vercel_url = os.getenv("VERCEL_URL")
if vercel_url:
    allowed_origins.extend([
        f"https://{vercel_url}",
        "https://*.vercel.app",
    ])

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins if not vercel_url else ["*"],  # Allow all origins on Vercel for simplicity
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class TodoBase(BaseModel):
    title: str = Field(min_length=1, max_length=120)
    description: str | None = Field(default=None, max_length=600)
    completed: bool = False


class TodoCreate(TodoBase):
    pass


class TodoReplace(TodoBase):
    pass


class TodoPatch(BaseModel):
    title: str | None = Field(default=None, min_length=1, max_length=120)
    description: str | None = Field(default=None, max_length=600)
    completed: bool | None = None


class Todo(TodoBase):
    id: int
    created_at: datetime
    updated_at: datetime


class TodoSummary(BaseModel):
    total: int
    active: int
    completed: int


# In-memory database
todos: list[Todo] = []
todo_counter = 1
db_lock = Lock()


def _now_utc() -> datetime:
    return datetime.now(tz=timezone.utc)


def _get_todo_or_404(todo_id: int) -> tuple[int, Todo]:
    for index, todo in enumerate(todos):
        if todo.id == todo_id:
            return index, todo
    raise HTTPException(status_code=404, detail="Todo not found")


@app.post("/todos/", response_model=Todo, status_code=201)
def create_todo(todo: TodoCreate) -> Todo:
    global todo_counter
    with db_lock:
        now = _now_utc()
        new_todo = Todo(id=todo_counter, created_at=now, updated_at=now, **todo.model_dump())
        todos.append(new_todo)
        todo_counter += 1
        return new_todo


@app.get("/todos/", response_model=list[Todo])
def list_todos(
    status: Annotated[Literal["all", "active", "completed"], Query()] = "all",
    q: Annotated[str | None, Query(max_length=100)] = None,
    sort_by: Annotated[Literal["created_at", "updated_at", "title"], Query()] = "created_at",
    order: Annotated[Literal["asc", "desc"], Query()] = "desc",
    limit: Annotated[int, Query(ge=1, le=200)] = 200,
) -> list[Todo]:
    with db_lock:
        filtered_todos = list(todos)
    if status == "active":
        filtered_todos = [todo for todo in filtered_todos if not todo.completed]
    elif status == "completed":
        filtered_todos = [todo for todo in filtered_todos if todo.completed]

    if q:
        lowered_query = q.strip().lower()
        filtered_todos = [
            todo
            for todo in filtered_todos
            if lowered_query in todo.title.lower()
            or (todo.description and lowered_query in todo.description.lower())
        ]

    if sort_by == "title":
        filtered_todos = sorted(filtered_todos, key=lambda todo: todo.title.lower())
    elif sort_by == "updated_at":
        filtered_todos = sorted(filtered_todos, key=lambda todo: todo.updated_at)
    else:
        filtered_todos = sorted(filtered_todos, key=lambda todo: todo.created_at)

    if order == "desc":
        filtered_todos.reverse()

    return filtered_todos[:limit]


@app.get("/todos/summary", response_model=TodoSummary)
def get_todo_summary() -> TodoSummary:
    with db_lock:
        completed = sum(todo.completed for todo in todos)
        total = len(todos)
        return TodoSummary(total=total, active=total - completed, completed=completed)


@app.get("/todos/{todo_id}", response_model=Todo)
def get_todo(todo_id: Annotated[int, Path(ge=1, description="The ID of the todo to get")]) -> Todo:
    with db_lock:
        _, todo = _get_todo_or_404(todo_id)
        return todo


@app.put("/todos/{todo_id}", response_model=Todo)
def update_todo(
    todo_id: Annotated[int, Path(ge=1, description="The ID of the todo to update")],
    todo_update: TodoReplace,
) -> Todo:
    with db_lock:
        index, todo = _get_todo_or_404(todo_id)
        updated_todo = Todo(
            id=todo_id,
            created_at=todo.created_at,
            updated_at=_now_utc(),
            **todo_update.model_dump(),
        )
        todos[index] = updated_todo
        return updated_todo


@app.patch("/todos/{todo_id}", response_model=Todo)
def patch_todo(
    todo_id: Annotated[int, Path(ge=1, description="The ID of the todo to update")],
    todo_patch: TodoPatch,
) -> Todo:
    patch_data = todo_patch.model_dump(exclude_unset=True)
    if not patch_data:
        raise HTTPException(status_code=400, detail="No fields provided for update")

    with db_lock:
        index, todo = _get_todo_or_404(todo_id)
        updated_todo = todo.model_copy(update={**patch_data, "updated_at": _now_utc()})
        todos[index] = updated_todo
        return updated_todo


@app.delete("/todos/{todo_id}", status_code=204)
def delete_todo(todo_id: Annotated[int, Path(ge=1, description="The ID of the todo to delete")]) -> None:
    with db_lock:
        index, _ = _get_todo_or_404(todo_id)
        todos.pop(index)
        return None
