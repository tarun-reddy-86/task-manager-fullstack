# 🚀 Task Manager – Full-Stack Web Application

A simple and responsive task management application built using **HTML, CSS, JavaScript, Python Flask, and SQLite**.

🌐 **Live Demo:** https://task-manager-8vvg.onrender.com

## ✨ Features

- ➕ Add new tasks
- 📋 View all tasks
- ✅ Mark tasks as completed
- 🗑️ Delete tasks
- 🔄 Filter active and completed tasks
- 📊 Track task completion progress
- 💾 Store tasks using SQLite

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| HTML | Frontend structure |
| CSS | Styling and responsive design |
| JavaScript | Frontend interactions |
| Python Flask | Backend and REST APIs |
| SQLite | Database |
| GitHub | Version control |
| Render | Cloud deployment |

## 📁 Project Structure

```text
task-manager-fullstack/
│
├── app.py
├── requirements.txt
├── render.yaml
├── README.md
│
├── templates/
│   └── index.html
│
└── static/
    ├── style.css
    └── app.js
```

## ⚙️ Run Locally

**1. Clone the repository**

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd task-manager-fullstack
```

**2. Install dependencies**

```bash
pip install -r requirements.txt
```

**3. Start the application**

```bash
python app.py
```

**4. Open in your browser**

http://127.0.0.1:5000

## 🔗 REST API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks` | Retrieve all tasks |
| POST | `/api/tasks` | Create a new task |
| PATCH | `/api/tasks/<id>` | Update task status |
| DELETE | `/api/tasks/<id>` | Delete a task |

## ☁️ Deployment

The application is deployed using **Render** and connected to GitHub for deployment.

- Source Code: GitHub
- Hosting Platform: Render
- Deployment Configuration: `render.yaml`

## ⚠️ Database Note

This project uses SQLite. Render's free service has an ephemeral filesystem, so database records may be lost after certain restarts or redeployments.

For permanent data storage, a persistent database such as PostgreSQL is recommended.

## 👨‍💻 Author

Developed as a beginner-friendly full-stack web development and cloud deployment project.

---

⭐ If you find this project useful, consider giving the repository a star!
