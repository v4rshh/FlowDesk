const taskList = document.querySelector("#taskList");
const tabs = document.querySelectorAll(".tab");
const searchInput = document.querySelector("#searchInput");
const quickForm = document.querySelector("#quickForm");
const taskTitle = document.querySelector("#taskTitle");
const taskCategory = document.querySelector("#taskCategory");
const addTaskBtn = document.querySelector("#addTaskBtn");
const openTasks = document.querySelector("#openTasks");

let currentFilter = "all";

function updateOpenTaskCount() {
  openTasks.textContent = taskList.querySelectorAll(".task-item").length;
}

function applyFilters() {
  const query = searchInput.value.trim().toLowerCase();

  taskList.querySelectorAll(".task-item").forEach((task) => {
    const matchesTab = currentFilter === "all" || task.dataset.category === currentFilter;
    const matchesSearch = task.textContent.toLowerCase().includes(query);
    task.classList.toggle("hidden", !(matchesTab && matchesSearch));
  });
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
  const item = document.createElement("article");
  const status = document.createElement("div");
  const content = document.createElement("div");
  const heading = document.createElement("h3");
  const summary = document.createElement("p");
  const tag = document.createElement("span");

  item.className = "task-item";
  item.dataset.category = category;
  status.className = "task-status";
  status.setAttribute("aria-hidden", "true");
  heading.textContent = title;
  summary.textContent = "Newly created task ready for planning and assignment.";
  tag.className = "tag";
  tag.textContent = category === "dev" ? "Dev" : "Design";

  content.append(heading, summary);
  item.append(status, content, tag);

  taskList.prepend(item);
  quickForm.reset();
  updateOpenTaskCount();
  applyFilters();
});

addTaskBtn.addEventListener("click", () => {
  taskTitle.focus();
});

updateOpenTaskCount();
