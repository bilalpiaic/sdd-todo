"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";

type Todo = {
  id: number;
  title: string;
  description: string | null;
  completed: boolean;
  created_at: string;
  updated_at: string;
};

type Summary = {
  total: number;
  active: number;
  completed: number;
};

type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://127.0.0.1:8000";

async function fetchJson<T>(url: string, init?: RequestInit): Promise<T> {
  const method = (init?.method?.toUpperCase() ?? "GET") as HttpMethod;
  const response = await fetch(url, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers ?? {}),
    },
  });

  if (!response.ok) {
    const payload = await response.json().catch(() => null);
    const detail = typeof payload?.detail === "string" ? payload.detail : "Request failed";
    throw new Error(detail);
  }

  if (response.status === 204 || method === "DELETE") {
    return undefined as T;
  }

  return response.json() as Promise<T>;
}

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [summary, setSummary] = useState<Summary>({ total: 0, active: 0, completed: 0 });
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "active" | "completed">("all");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editingTitle, setEditingTitle] = useState("");
  const [editingDescription, setEditingDescription] = useState("");

  const hasTodos = todos.length > 0;
  const sortedTodos = useMemo(
    () => [...todos].sort((a, b) => Number(new Date(b.updated_at)) - Number(new Date(a.updated_at))),
    [todos]
  );

  async function loadTodos() {
    setIsLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams({
        status: statusFilter,
        q: search.trim(),
        sort_by: "updated_at",
        order: "desc",
      });

      const [todosData, summaryData] = await Promise.all([
        fetchJson<Todo[]>(`${API_BASE_URL}/todos/?${params.toString()}`),
        fetchJson<Summary>(`${API_BASE_URL}/todos/summary`),
      ]);
      setTodos(todosData);
      setSummary(summaryData);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to load todos.");
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    void loadTodos();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [statusFilter, search]);

  async function handleCreate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!title.trim()) {
      setError("Title is required.");
      return;
    }

    setIsSubmitting(true);
    setError(null);
    setNotice(null);
    try {
      await fetchJson<Todo>(`${API_BASE_URL}/todos/`, {
        method: "POST",
        body: JSON.stringify({
          title: title.trim(),
          description: description.trim() || null,
          completed: false,
        }),
      });
      setTitle("");
      setDescription("");
      setNotice("Todo created.");
      await loadTodos();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to create todo.");
    } finally {
      setIsSubmitting(false);
    }
  }

  async function toggleCompleted(todo: Todo) {
    setError(null);
    setNotice(null);
    try {
      await fetchJson<Todo>(`${API_BASE_URL}/todos/${todo.id}`, {
        method: "PATCH",
        body: JSON.stringify({ completed: !todo.completed }),
      });
      setNotice(todo.completed ? "Todo marked active." : "Todo completed.");
      await loadTodos();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to update todo.");
    }
  }

  async function removeTodo(todoId: number) {
    setError(null);
    setNotice(null);
    try {
      await fetchJson<void>(`${API_BASE_URL}/todos/${todoId}`, { method: "DELETE" });
      setNotice("Todo deleted.");
      await loadTodos();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to delete todo.");
    }
  }

  function startEdit(todo: Todo) {
    setEditingId(todo.id);
    setEditingTitle(todo.title);
    setEditingDescription(todo.description ?? "");
    setError(null);
    setNotice(null);
  }

  async function submitEdit(todoId: number) {
    if (!editingTitle.trim()) {
      setError("Title is required.");
      return;
    }

    setError(null);
    setNotice(null);
    try {
      await fetchJson<Todo>(`${API_BASE_URL}/todos/${todoId}`, {
        method: "PATCH",
        body: JSON.stringify({
          title: editingTitle.trim(),
          description: editingDescription.trim() || null,
        }),
      });
      setEditingId(null);
      setEditingTitle("");
      setEditingDescription("");
      setNotice("Todo updated.");
      await loadTodos();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to update todo.");
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 text-slate-900 sm:px-6 lg:px-10">
      <main className="mx-auto w-full max-w-4xl space-y-6">
        <header className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight">Todo App</h1>
          <p className="text-sm text-slate-600">
            Manage your daily tasks with quick filters, inline edits, and progress tracking.
          </p>
        </header>

        <section className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
            <p className="text-sm text-slate-500">Total</p>
            <p className="text-2xl font-semibold">{summary.total}</p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
            <p className="text-sm text-slate-500">Active</p>
            <p className="text-2xl font-semibold text-amber-600">{summary.active}</p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
            <p className="text-sm text-slate-500">Completed</p>
            <p className="text-2xl font-semibold text-emerald-600">{summary.completed}</p>
          </div>
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <form className="space-y-3" onSubmit={handleCreate}>
            <h2 className="text-lg font-semibold">Add a new task</h2>
            <input
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="What needs to be done?"
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none ring-blue-600 focus:ring-2"
              maxLength={120}
            />
            <textarea
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              placeholder="Optional details"
              className="min-h-24 w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none ring-blue-600 focus:ring-2"
              maxLength={600}
            />
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-300"
            >
              {isSubmitting ? "Adding..." : "Add Todo"}
            </button>
          </form>
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="w-full sm:max-w-xs">
              <label className="mb-1 block text-sm font-medium text-slate-700">Search</label>
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search by title or description"
                className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none ring-blue-600 focus:ring-2"
              />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700">Status</label>
              <select
                value={statusFilter}
                onChange={(event) =>
                  setStatusFilter(event.target.value as "all" | "active" | "completed")
                }
                className="rounded-md border border-slate-300 px-3 py-2 text-sm outline-none ring-blue-600 focus:ring-2"
              >
                <option value="all">All</option>
                <option value="active">Active</option>
                <option value="completed">Completed</option>
              </select>
            </div>
          </div>

          {error ? (
            <p className="mt-4 rounded-md border border-red-300 bg-red-50 px-3 py-2 text-sm text-red-700">
              {error}
            </p>
          ) : null}

          {notice ? (
            <p className="mt-4 rounded-md border border-emerald-300 bg-emerald-50 px-3 py-2 text-sm text-emerald-700">
              {notice}
            </p>
          ) : null}

          <div className="mt-4 space-y-3">
            {isLoading ? <p className="text-sm text-slate-500">Loading todos...</p> : null}

            {!isLoading && !hasTodos ? (
              <p className="rounded-md border border-dashed border-slate-300 px-3 py-4 text-center text-sm text-slate-500">
                No todos found. Add one above to get started.
              </p>
            ) : null}

            {!isLoading &&
              sortedTodos.map((todo) => (
                <article
                  key={todo.id}
                  className="rounded-md border border-slate-200 p-4 transition hover:border-slate-300"
                >
                  {editingId === todo.id ? (
                    <div className="space-y-2">
                      <input
                        value={editingTitle}
                        onChange={(event) => setEditingTitle(event.target.value)}
                        className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none ring-blue-600 focus:ring-2"
                        maxLength={120}
                      />
                      <textarea
                        value={editingDescription}
                        onChange={(event) => setEditingDescription(event.target.value)}
                        className="min-h-20 w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none ring-blue-600 focus:ring-2"
                        maxLength={600}
                      />
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => void submitEdit(todo.id)}
                          className="rounded-md bg-blue-600 px-3 py-2 text-xs font-medium text-white hover:bg-blue-700"
                        >
                          Save
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingId(null)}
                          className="rounded-md border border-slate-300 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h3
                            className={`text-base font-semibold ${
                              todo.completed ? "text-slate-500 line-through" : "text-slate-900"
                            }`}
                          >
                            {todo.title}
                          </h3>
                          {todo.description ? (
                            <p className="mt-1 text-sm text-slate-600">{todo.description}</p>
                          ) : null}
                          <p className="mt-2 text-xs text-slate-500">
                            Updated {new Date(todo.updated_at).toLocaleString()}
                          </p>
                        </div>
                        <span
                          className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                            todo.completed
                              ? "bg-emerald-100 text-emerald-700"
                              : "bg-amber-100 text-amber-700"
                          }`}
                        >
                          {todo.completed ? "Completed" : "Active"}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => void toggleCompleted(todo)}
                          className="rounded-md border border-slate-300 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100"
                        >
                          {todo.completed ? "Mark Active" : "Mark Complete"}
                        </button>
                        <button
                          type="button"
                          onClick={() => startEdit(todo)}
                          className="rounded-md border border-slate-300 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => void removeTodo(todo.id)}
                          className="rounded-md border border-red-300 px-3 py-2 text-xs font-medium text-red-600 hover:bg-red-50"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  )}
                </article>
              ))}
          </div>
        </section>
      </main>
    </div>
  );
}
