const form = document.querySelector("#task-form");
const input = document.querySelector("#task-input");
const list = document.querySelector("#task-list");
const count = document.querySelector("#task-count");
const progressLabel = document.querySelector("#progress-label");
const progressBar = document.querySelector("#progress-bar");
const emptyState = document.querySelector("#empty-state");
const message = document.querySelector("#message");
const filterButton = document.querySelector("#filter-button");

let tasks = [];
let showAll = true;

function showMessage(text = "") {
  message.textContent = text;
}

function renderTasks() {
  list.replaceChildren();
  const visibleTasks = showAll ? tasks : tasks.filter(task => !task.completed);
  const completed = tasks.filter(task => task.completed).length;
  count.textContent = `${completed} of ${tasks.length} completed`;
  const percent = tasks.length ? Math.round(completed / tasks.length * 100) : 0;
  progressLabel.textContent = `${percent}%`;
  progressBar.style.width = `${percent}%`;
  emptyState.hidden = visibleTasks.length !== 0;
  filterButton.textContent = showAll ? "Show active" : "Show all";

  for (const task of visibleTasks) {
    const item = document.createElement("li");
    item.className = `task${task.completed ? " completed" : ""}`;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "check";
    checkbox.checked = Boolean(task.completed);
    checkbox.setAttribute("aria-label", `Mark ${task.title} complete`);
    checkbox.addEventListener("change", () => updateTask(task.id, checkbox.checked));

    const title = document.createElement("span");
    title.className = "task-title";
    title.textContent = task.title;

    const remove = document.createElement("button");
    remove.className = "delete-button";
    remove.type = "button";
    remove.textContent = "Delete";
    remove.addEventListener("click", () => deleteTask(task.id));

    item.append(checkbox, title, remove);
    list.append(item);
  }
}

async function loadTasks() {
  try {
    const response = await fetch("/api/tasks");
    if (!response.ok) throw new Error("Could not load tasks.");
    tasks = await response.json();
    renderTasks();
  } catch (error) {
    showMessage(error.message);
  }
}

form.addEventListener("submit", async event => {
  event.preventDefault();
  const title = input.value.trim();
  if (!title) return;
  try {
    const response = await fetch("/api/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title })
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Could not add task.");
    input.value = "";
    showMessage();
    await loadTasks();
    input.focus();
  } catch (error) {
    showMessage(error.message);
  }
});

async function updateTask(id, completed) {
  try {
    const response = await fetch(`/api/tasks/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completed })
    });
    if (!response.ok) throw new Error("Could not update task.");
    await loadTasks();
  } catch (error) {
    showMessage(error.message);
  }
}

async function deleteTask(id) {
  try {
    const response = await fetch(`/api/tasks/${id}`, { method: "DELETE" });
    if (!response.ok) throw new Error("Could not delete task.");
    await loadTasks();
  } catch (error) {
    showMessage(error.message);
  }
}

filterButton.addEventListener("click", () => {
  showAll = !showAll;
  renderTasks();
});

loadTasks();
