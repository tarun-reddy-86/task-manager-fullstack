from flask import Flask, jsonify, request, render_template
import sqlite3
from pathlib import Path

app = Flask(__name__)
DB_PATH = Path(__file__).with_name("tasks.db")

def get_db():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    with get_db() as conn:
        conn.execute("""
            CREATE TABLE IF NOT EXISTS tasks (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                title TEXT NOT NULL,
                completed INTEGER NOT NULL DEFAULT 0
            )
        """)

@app.route("/")
def home():
    return render_template("index.html")

@app.get("/api/tasks")
def get_tasks():
    with get_db() as conn:
        rows = conn.execute("SELECT id, title, completed FROM tasks ORDER BY id DESC").fetchall()
    return jsonify([dict(row) for row in rows])

@app.post("/api/tasks")
def add_task():
    data = request.get_json(silent=True) or {}
    title = str(data.get("title", "")).strip()
    if not title:
        return jsonify({"error": "Task title is required"}), 400
    with get_db() as conn:
        cursor = conn.execute("INSERT INTO tasks (title) VALUES (?)", (title,))
        task_id = cursor.lastrowid
        row = conn.execute("SELECT id, title, completed FROM tasks WHERE id = ?", (task_id,)).fetchone()
    return jsonify(dict(row)), 201

@app.patch("/api/tasks/<int:task_id>")
def update_task(task_id):
    data = request.get_json(silent=True) or {}
    if "completed" not in data:
        return jsonify({"error": "completed field is required"}), 400
    completed = 1 if data["completed"] else 0
    with get_db() as conn:
        cursor = conn.execute("UPDATE tasks SET completed = ? WHERE id = ?", (completed, task_id))
        if cursor.rowcount == 0:
            return jsonify({"error": "Task not found"}), 404
        row = conn.execute("SELECT id, title, completed FROM tasks WHERE id = ?", (task_id,)).fetchone()
    return jsonify(dict(row))

@app.delete("/api/tasks/<int:task_id>")
def delete_task(task_id):
    with get_db() as conn:
        cursor = conn.execute("DELETE FROM tasks WHERE id = ?", (task_id,))
    if cursor.rowcount == 0:
        return jsonify({"error": "Task not found"}), 404
    return jsonify({"message": "Task deleted"})

init_db()

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
