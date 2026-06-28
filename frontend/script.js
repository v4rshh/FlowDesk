const taskList = document.querySelector("#taskList");
const tabs = document.querySelectorAll(".tab");
const searchInput = document.querySelector("#searchInput");
const quickForm = document.querySelector("#quickForm");
const taskTitle = document.querySelector("#taskTitle");
const taskCategory = document.querySelector("#taskCategory");
const addTaskBtn = document.querySelector("#addTaskBtn");
const openTasks = document.querySelector("#openTasks");
const inProgressTasks = document.querySelector("#inProgressTasks");
const completionRate = document.querySelector("#completionRate");
const progressPercent = document.querySelector("#progressPercent");
const progressBar = document.querySelector("#progressBar");

let currentFilter = "all";
let tasks = [];

function updateMetrics() {
  const total = tasks.length;
  const doneTasks = tasks.filter((t) => t.status === "done").length;
  const inProgress = tasks.filter((t) => t.status !== "done").length;

  openTasks.textContent = inProgress;
  if (inProgressTasks) inProgressTasks.textContent = inProgress;

  const pct = total > 0 ? Math.round((doneTasks / total) * 100) : 0;
  if (completionRate) completionRate.textContent = `${pct}%`;
  if (progressPercent) progressPercent.textContent = `${pct}%`;
  if (progressBar) progressBar.style.width = `${pct}%`;
}

function applyFilters() {
  const query = searchInput.value.trim().toLowerCase();

  taskList.querySelectorAll(".task-item").forEach((task) => {
    const matchesTab = currentFilter === "all" || task.dataset.category === currentFilter;
    const matchesSearch = task.textContent.toLowerCase().includes(query);
    task.classList.toggle("hidden", !(matchesTab && matchesSearch));
  });
}

function createTaskElement(task) {
  const item = document.createElement("article");
  const status = document.createElement("div");
  const content = document.createElement("div");
  const heading = document.createElement("h3");
  const summary = document.createElement("p");
  const tag = document.createElement("span");
  const actions = document.createElement("div");
  const completeButton = document.createElement("button");
  const deleteButton = document.createElement("button");

  item.className = "task-item";
  item.dataset.id = task.id;
  item.dataset.category = task.category;
  status.className = `task-status ${task.status === "active" ? "" : task.status}`.trim();
  status.setAttribute("aria-hidden", "true");
  heading.textContent = task.title;
  summary.textContent = task.summary;
  tag.className = "tag";
  tag.textContent = task.category === "dev" ? "Dev" : "Design";
  actions.className = "task-actions";
  completeButton.className = "icon-button";
  completeButton.type = "button";
  completeButton.dataset.action = "complete";
  completeButton.disabled = task.status === "done";
  completeButton.title = "Mark task complete";
  completeButton.setAttribute("aria-label", `Mark ${task.title} complete`);
  completeButton.textContent = "✓";
  deleteButton.className = "icon-button danger";
  deleteButton.type = "button";
  deleteButton.dataset.action = "delete";
  deleteButton.title = "Delete task";
  deleteButton.setAttribute("aria-label", `Delete ${task.title}`);
  deleteButton.textContent = "×";

  content.append(heading, summary);
  actions.append(completeButton, deleteButton);
  item.append(status, content, tag, actions);

  return item;
}

function renderTasks() {
  taskList.replaceChildren(...tasks.map(createTaskElement));
  updateMetrics();
  applyFilters();
}

async function loadTasks() {
  try {
    const response = await fetch("/api/tasks");
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Unable to load tasks.");
    }

    tasks = data.tasks;
    renderTasks();
  } catch (error) {
    taskList.innerHTML = `<p class="form-message">${error.message}</p>`;
  }
}

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((item) => item.classList.remove("active"));
    tab.classList.add("active");
    currentFilter = tab.dataset.filter;
    applyFilters();
  });
});

searchInput.addEventListener("input", applyFilters);

quickForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const title = taskTitle.value.trim();
  if (!title) {
    taskTitle.focus();
    return;
  }

  const category = taskCategory.value;
  const submitButton = quickForm.querySelector("button[type='submit']");

  submitButton.disabled = true;

  fetch("/api/tasks", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, category }),
  })
    .then(async (response) => {
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to create task.");
      }

      tasks = [data.task, ...tasks];
      quickForm.reset();
      renderTasks();
    })
    .catch((error) => {
      taskTitle.setCustomValidity(error.message);
      taskTitle.reportValidity();
      taskTitle.setCustomValidity("");
    })
    .finally(() => {
      submitButton.disabled = false;
    });
});

taskList.addEventListener("click", async (event) => {
  const actionButton = event.target.closest("[data-action]");

  if (!actionButton) {
    return;
  }

  const taskItem = actionButton.closest(".task-item");
  const taskId = Number(taskItem.dataset.id);

  actionButton.disabled = true;

  try {
    if (actionButton.dataset.action === "complete") {
      const response = await fetch(`/api/tasks/${taskId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: "done" }),
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to update task.");
      }

      tasks = tasks.map((task) => (task.id === taskId ? data.task : task));
    }

    if (actionButton.dataset.action === "delete") {
      const response = await fetch(`/api/tasks/${taskId}`, { method: "DELETE" });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to delete task.");
      }

      tasks = tasks.filter((task) => task.id !== taskId);
    }

    renderTasks();
  } catch (error) {
    actionButton.disabled = false;
    alert(error.message);
  }
});

addTaskBtn.addEventListener("click", () => {
  taskTitle.focus();
});

loadTasks();
