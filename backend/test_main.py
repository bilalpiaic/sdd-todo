import main
from fastapi.testclient import TestClient
from main import app, todos

client = TestClient(app)


def setup_function() -> None:
    with main.db_lock:
        todos.clear()
        main.todo_counter = 1


def test_create_todo() -> None:
    response = client.post("/todos/", json={"title": "Buy milk"})
    assert response.status_code == 201
    data = response.json()
    assert data["title"] == "Buy milk"
    assert data["completed"] is False
    assert "id" in data
    assert "created_at" in data
    assert "updated_at" in data


def test_list_todos_with_filters_search_and_sort() -> None:
    client.post("/todos/", json={"title": "Alpha", "description": "urgent item"})
    client.post("/todos/", json={"title": "Bravo", "completed": True})
    client.post("/todos/", json={"title": "Charlie"})

    completed_response = client.get("/todos/?status=completed")
    assert completed_response.status_code == 200
    completed = completed_response.json()
    assert len(completed) == 1
    assert completed[0]["title"] == "Bravo"

    search_response = client.get("/todos/?q=urgent")
    assert search_response.status_code == 200
    searched = search_response.json()
    assert len(searched) == 1
    assert searched[0]["title"] == "Alpha"

    sorted_response = client.get("/todos/?sort_by=title&order=asc")
    assert sorted_response.status_code == 200
    titles = [todo["title"] for todo in sorted_response.json()]
    assert titles == ["Alpha", "Bravo", "Charlie"]


def test_get_todo() -> None:
    create_response = client.post("/todos/", json={"title": "Specific Task"})
    todo_id = create_response.json()["id"]
    response = client.get(f"/todos/{todo_id}")
    assert response.status_code == 200
    assert response.json()["title"] == "Specific Task"


def test_get_todo_not_found() -> None:
    response = client.get("/todos/999")
    assert response.status_code == 404


def test_update_todo_put_replaces_content() -> None:
    create_response = client.post("/todos/", json={"title": "Old Task"})
    todo_id = create_response.json()["id"]
    original_created_at = create_response.json()["created_at"]

    response = client.put(
        f"/todos/{todo_id}",
        json={"title": "New Task", "description": "Updated", "completed": True},
    )
    assert response.status_code == 200
    data = response.json()
    assert data["title"] == "New Task"
    assert data["description"] == "Updated"
    assert data["completed"] is True
    assert data["id"] == todo_id
    assert data["created_at"] == original_created_at


def test_patch_todo_updates_single_field() -> None:
    create_response = client.post("/todos/", json={"title": "Patch Task"})
    todo_id = create_response.json()["id"]

    response = client.patch(f"/todos/{todo_id}", json={"completed": True})
    assert response.status_code == 200
    data = response.json()
    assert data["title"] == "Patch Task"
    assert data["completed"] is True


def test_patch_todo_requires_any_field() -> None:
    create_response = client.post("/todos/", json={"title": "Patch Task"})
    todo_id = create_response.json()["id"]

    response = client.patch(f"/todos/{todo_id}", json={})
    assert response.status_code == 400


def test_summary_counts() -> None:
    client.post("/todos/", json={"title": "Task 1"})
    client.post("/todos/", json={"title": "Task 2", "completed": True})

    response = client.get("/todos/summary")
    assert response.status_code == 200
    data = response.json()
    assert data == {"total": 2, "active": 1, "completed": 1}


def test_delete_todo() -> None:
    create_response = client.post("/todos/", json={"title": "Delete Me"})
    todo_id = create_response.json()["id"]
    response = client.delete(f"/todos/{todo_id}")
    assert response.status_code == 204

    get_response = client.get(f"/todos/{todo_id}")
    assert get_response.status_code == 404
