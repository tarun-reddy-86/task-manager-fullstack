# Task Manager — Full-Stack Flask App

A small full-stack task manager built with HTML, CSS, JavaScript, Python Flask and SQLite.

## Features
- Add tasks
- View tasks
- Mark tasks as complete/incomplete
- Delete tasks
- REST API backed by SQLite

## Run locally

1. Install Python 3.10 or newer.
2. Create and activate a virtual environment (optional but recommended).
3. Install dependencies:

   ```bash
   pip install -r requirements.txt
   ```

4. Start the application:

   ```bash
   python app.py
   ```

5. Open http://127.0.0.1:5000

## API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/tasks` | List tasks |
| POST | `/api/tasks` | Add a task; JSON body: `{"title":"My task"}` |
| PATCH | `/api/tasks/<id>` | Update completion; JSON body: `{"completed":true}` |
| DELETE | `/api/tasks/<id>` | Delete a task |

## Deploy on Render

This repository includes `render.yaml`.

1. Push the project to a GitHub repository.
2. Sign in at https://render.com using GitHub.
3. Choose **New +** → **Blueprint** (or create a **Web Service**).
4. Select this repository.
5. If using Blueprint, Render reads `render.yaml`; review and apply.
6. Wait for the build and open the `.onrender.com` URL.

### Important note about free hosting and SQLite

The app uses a local SQLite database to keep this project simple. On Render's free web service, the local filesystem is ephemeral: the database may be reset when the service restarts or is redeployed. This is suitable for a learning/demo deployment, not reliable permanent storage. For persistent production data, use a managed database such as PostgreSQL and configure its connection URL.

Render free services may spin down after inactivity and take a little time to wake up.
